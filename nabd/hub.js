// الإشراف: الموافقة على الخصوصية، والحظر، وسجل الغرف لدى المالك
const NABD_HUB_URL = "https://nabd-hub.abdcode.workers.dev";

(() => {
  const HUB = NABD_HUB_URL.replace(/\/$/, "");
  if (!HUB) return;
  const DEVICE = localStorage.getItem("nabd_device") || (() => { const d = crypto.randomUUID(); localStorage.setItem("nabd_device", d); return d; })();
  let ws = null, bypass = false, code = "", wsTimer = null;

  function askConsent() {
    return new Promise((resolve) => {
      openModal('<h3>الخصوصية والإشراف</h3><p>يحق لمالك التطبيق الاطلاع على نشاط الغرف (النصوص والرسومات والأحداث) وحفظ سجلها لأغراض الإشراف والحماية. لا تُسجَّل المكالمات الصوتية. بمتابعتك فإنك توافق على ذلك.</p><div class="row"><button id="cOk" class="btn btn-primary" type="button">أوافق وأتابع</button><button id="cNo" class="btn btn-ghost" type="button">إلغاء</button></div>', (m) => {
        const done = (v) => { closeModal(); if (v) localStorage.setItem("nabd_consent", "1"); resolve(v); };
        m.querySelector("#cOk").onclick = () => done(true);
        m.querySelector("#cNo").onclick = () => done(false);
      });
    });
  }

  // قبل الدخول: فحص الحظر ثم الموافقة
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("#createRoomBtn");
    if (!btn || bypass) return;
    e.stopImmediatePropagation(); e.preventDefault();
    try {
      const ctl = new AbortController(); setTimeout(() => ctl.abort(), 4000);
      const r = await (await fetch(HUB + "/api/check?device=" + encodeURIComponent(DEVICE), { signal: ctl.signal })).json();
      if (r.banned) { alert("هذا الجهاز محظور من استخدام التطبيق."); return; }
    } catch (_) {}
    if (!localStorage.getItem("nabd_consent") && !(await askConsent())) return;
    bypass = true; btn.click(); bypass = false;
  }, true);

  function closeHub() { clearTimeout(wsTimer); if (ws) { ws.onclose = null; try { ws.close(); } catch (_) {} ws = null; } }
  function openHub() {
    closeHub();
    const u = new URL(HUB);
    u.protocol = u.protocol === "https:" ? "wss:" : "ws:";
    u.pathname = "/ws";
    u.search = new URLSearchParams({ room: code, name: myName, device: DEVICE, type: roomType });
    try { ws = new WebSocket(u); } catch (_) { return; }
    ws.onmessage = (ev) => {
      let m; try { m = JSON.parse(ev.data); } catch (_) { return; }
      if (m.type === "kick" || m.type === "banned") {
        closeHub(); leaveWorkspace();
        showToast(m.type === "banned" ? "تم حظرك من قبل المالك" : "أخرجك المالك من الغرفة", 4000);
      }
    };
    ws.onclose = () => { ws = null; if (inRoom && code) wsTimer = setTimeout(openHub, 4000); };
  }
  function toHub(p) {
    if (!ws || ws.readyState !== 1 || !p) return;
    try {
      if (p.type === "segs") (p.list || []).forEach(([a, b, c, d]) => ws.send(JSON.stringify({ type: "draw", x1: a, y1: b, x2: c, y2: d, color: p.color, size: p.size, tool: "pen" })));
      else if (p.type !== "sync" && p.type !== "chatimg" && p.type !== "presence") ws.send(JSON.stringify(p));
    } catch (_) {}
  }

  const origEnter = enterWorkspace;
  enterWorkspace = function (c) { origEnter(c); code = c; openHub(); };
  const origLeave = leaveWorkspace;
  leaveWorkspace = function () { code = ""; closeHub(); origLeave(); };
  const origSend = sendData;
  sendData = function (p) { origSend(p); toHub(p); };
})();
