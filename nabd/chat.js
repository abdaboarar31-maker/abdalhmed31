// المحادثة: رسائل وصور، وسجل محفوظ، ومشاركة عبر واتساب
(() => {
  const panel = $("chatPanel"), log = $("chatLog"), input = $("chatInput"), badge = $("chatBadge");
  const seen = new Set();
  let room = "", unread = 0;
  const key = () => "nabd_chat_" + room;
  const load = () => { try { return JSON.parse(localStorage.getItem(key()) || "[]"); } catch (_) { return []; } };
  function store(m) {
    let l = load(); l.push(m); l = l.slice(-120);
    // الصور تأخذ مساحة: نبقي آخر 12 صورة فقط
    let imgs = 0;
    for (let i = l.length - 1; i >= 0; i--) if (l[i].img && ++imgs > 12) l[i] = { ...l[i], img: "", text: "[صورة]" };
    for (let n = 0; n < 6; n++) {
      try { localStorage.setItem(key(), JSON.stringify(l)); return; } catch (_) { l = l.slice(Math.floor(l.length / 3)); }
    }
  }
  const time = (t) => new Date(t || Date.now()).toLocaleTimeString("ar", { hour: "2-digit", minute: "2-digit" });
  function emptyNote() {
    if (!log.children.length) { const e = document.createElement("p"); e.className = "chat-empty"; e.textContent = "لا توجد رسائل بعد. ابدأ المحادثة."; log.appendChild(e); }
  }
  function add(m, save) {
    if (!m || !m.id || seen.has(m.id)) return;
    seen.add(m.id);
    const e = log.querySelector(".chat-empty"); if (e) e.remove();
    const d = document.createElement("div");
    d.className = "chat-msg" + (m.mine ? " mine" : "");
    const b = document.createElement("b"); b.textContent = m.mine ? "أنا" : m.name;
    d.appendChild(b);
    if (m.img) {
      const im = document.createElement("img"); im.src = m.img; im.alt = "صورة من " + (m.mine ? "أنا" : m.name);
      im.onclick = () => openModal('<img src="' + m.img + '" alt="" style="width:100%;border-radius:12px"><div class="row"><button class="btn btn-ghost" type="button" id="mOk">إغلاق</button></div>', (c) => { c.querySelector("#mOk").onclick = closeModal; });
      d.appendChild(im);
    }
    if (m.text) d.appendChild(document.createTextNode(m.text));
    const s = document.createElement("small"); s.textContent = time(m.t); d.appendChild(s);
    log.appendChild(d); log.scrollTop = log.scrollHeight;
    if (save) store(m);
    if (!m.mine && !panel.classList.contains("open") && save) {
      unread++; badge.textContent = unread > 9 ? "9+" : unread; badge.classList.remove("hidden");
      if (document.hidden) triggerSystemNotification("رسالة من " + m.name, m.text || "أرسل صورة");
      else showToast(m.name + ": " + (m.text || "أرسل صورة"));
    }
  }
  function openChat(v) {
    panel.classList.toggle("open", v); panel.setAttribute("aria-hidden", v ? "false" : "true");
    if (v) { unread = 0; badge.classList.add("hidden"); log.scrollTop = log.scrollHeight; }
  }
  $("chatToggleBtn").addEventListener("click", () => openChat(!panel.classList.contains("open")));
  $("chatCloseBtn").addEventListener("click", () => openChat(false));

  function send() {
    const text = input.value.trim().slice(0, 500);
    if (!text) return;
    const m = { type: "chat", id: crypto.randomUUID(), name: myName, text, t: Date.now() };
    add({ ...m, mine: true }, true);
    sendData(m);
    input.value = "";
  }
  $("chatSendBtn").addEventListener("click", send);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") send(); });

  // إرسال صورة مصغّرة
  $("chatImageInput").addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!f || !f.type.startsWith("image/")) return;
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = () => {
      const max = 900, k = Math.min(1, max / Math.max(im.width, im.height));
      const c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      const img = c.toDataURL("image/jpeg", 0.72);
      const m = { type: "chatimg", id: crypto.randomUUID(), name: myName, img, t: Date.now() };
      add({ ...m, mine: true }, true);
      sendData(m);
    };
    im.onerror = () => { URL.revokeObjectURL(url); showToast("تعذّر فتح الصورة"); };
    im.src = url;
  });

  // مشاركة نص المحادثة
  $("chatExportBtn").addEventListener("click", async () => {
    const l = load();
    if (!l.length) { showToast("لا توجد رسائل للمشاركة"); return; }
    const text = "محادثة نبض لايف - غرفة " + room + "\n\n" + l.map((m) => "[" + time(m.t) + "] " + (m.mine ? myName : m.name) + ": " + (m.text || "[صورة]")).join("\n");
    if (navigator.share) { try { await navigator.share({ title: "محادثة نبض لايف", text }); return; } catch (_) { return; } }
    open("https://wa.me/?text=" + encodeURIComponent(text.slice(0, 3500)), "_blank", "noopener");
  });

  const prev = handleIncomingData;
  handleIncomingData = function (d) {
    if (d && d.type === "chat" && typeof d.text === "string" && d.id) { add({ id: String(d.id), name: String(d.name || "صديق").slice(0, 20), text: d.text.slice(0, 500), t: d.t }, true); return; }
    if (d && d.type === "chatimg" && typeof d.img === "string" && d.img.startsWith("data:image/jpeg;base64,") && d.img.length < 1500000 && d.id) { add({ id: String(d.id), name: String(d.name || "صديق").slice(0, 20), img: d.img, t: d.t }, true); return; }
    prev(d);
  };
  const prevEnter = enterWorkspace;
  enterWorkspace = function (code) {
    prevEnter(code);
    room = code; log.innerHTML = ""; seen.clear(); unread = 0; badge.classList.add("hidden");
    load().forEach((m) => add(m, false));
    emptyNote();
  };
  const prevLeave = leaveWorkspace;
  leaveWorkspace = function () { openChat(false); prevLeave(); };
})();
