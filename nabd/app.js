// نبض لايف - لوحة رسم وكتابة ومحادثة وصوت مباشر
// تطوير: abdcd (https://abdcd.com/)
const APP_VERSION = "2.0";
const PREFIX = "abdcode-nabd-live-";
const ICE = {
  iceServers: [
    { urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] },
    { urls: ["turn:openrelay.metered.ca:80", "turn:openrelay.metered.ca:443", "turn:openrelay.metered.ca:443?transport=tcp"], username: "openrelayproject", credential: "openrelayproject" }
  ]
};

const $ = (id) => document.getElementById(id);
const lobbyScreen = $("lobbyScreen"), workspaceScreen = $("workspaceScreen");
const userNameInput = $("userNameInput"), roomCodeInput = $("roomCodeInput");
const createRoomBtn = $("createRoomBtn"), typeGroupBtn = $("typeGroupBtn"), typePrivateBtn = $("typePrivateBtn");
const leaveRoomBtn = $("leaveRoomBtn"), displayRoomCode = $("displayRoomCode");
const connectionStatusDot = $("connectionStatusDot"), partnerStatusPill = $("partnerStatusPill"), partnerStatusText = $("partnerStatusText");
const liveTextInput = $("liveTextInput"), partnerLiveBanner = $("partnerLiveBanner");
const partnerTypingLabel = $("partnerTypingLabel"), partnerLiveTextDisplay = $("partnerLiveTextDisplay");
const canvas = $("drawingCanvas"), ctx = canvas.getContext("2d");
const pcanvas = $("previewCanvas"), pctx = pcanvas.getContext("2d");
const wrapper = $("canvasWrapper"), toastMessage = $("toastMessage"), netBanner = $("netBanner");
const voiceLiveBtn = $("voiceLiveBtn"), voiceLabel = $("voiceLabel");
const brushSizeInput = $("brushSizeInput"), undoBtn = $("undoBtn"), clearBoardBtn = $("clearBoardBtn"), saveImageBtn = $("saveImageBtn");

// ---------- الحالة ----------
let myName = localStorage.getItem("nabd_username") || "ضيف";
const myUid = localStorage.getItem("nabd_uid") || (() => { const u = Math.random().toString(36).slice(2, 10); localStorage.setItem("nabd_uid", u); return u; })();
let currentRoomCode = "", roomType = "group", inRoom = false;
let peer = null, isHost = false, hostConn = null, retryTimer = null, tries = 0;
const conns = new Map();      // للمضيف: peerId -> اتصال
const people = new Map();     // uid -> {name, peer}
let localStream = null, mediaCall = null, isVoiceActive = false;
const remoteAudio = new Audio(); remoteAudio.autoplay = true;

let currentColor = "#E5C158", currentTool = "pen", brushSize = 5;
let cw = 0, ch = 0, dpr = 1;
let deferredPrompt = null;

userNameInput.value = localStorage.getItem("nabd_username") || "";
const urlRoom = new URLSearchParams(location.search).get("room");
if (urlRoom) roomCodeInput.value = urlRoom.replace(/\D/g, "").slice(0, 4);

if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredPrompt = e; $("installBanner").classList.remove("hidden"); });
$("installAppBtn").addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null;
  $("installBanner").classList.add("hidden");
});

function showToast(msg, duration = 2600) {
  toastMessage.textContent = msg;
  toastMessage.classList.remove("hidden");
  clearTimeout(toastMessage._t);
  toastMessage._t = setTimeout(() => toastMessage.classList.add("hidden"), duration);
}
function setNet(msg) { if (msg) { netBanner.textContent = msg; netBanner.classList.remove("hidden"); } else netBanner.classList.add("hidden"); }

function openModal(html, onReady) {
  $("modalCard").innerHTML = html;
  $("modal").classList.remove("hidden");
  if (onReady) onReady($("modalCard"));
}
function closeModal() { $("modal").classList.add("hidden"); $("modalCard").innerHTML = ""; }
$("modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });

$("aboutBtn").addEventListener("click", () => openModal(
  '<h3>عن نبض لايف</h3><p>لوحة مباشرة للرسم والكتابة والمحادثة والصوت بين الأصدقاء. أنشئ غرفة، وشارك رقمها، وارسموا معاً في اللحظة نفسها.</p>' +
  '<p class="ver">الإصدار ' + APP_VERSION + '</p><p class="ver">© 2026 abdcd · جميع الحقوق محفوظة · <a href="https://abdcd.com/" target="_blank" rel="noopener" style="color:#E5C158">abdcd.com</a></p>' +
  '<div class="row"><button class="btn btn-primary" type="button" id="mOk">حسناً</button></div>',
  (c) => { c.querySelector("#mOk").onclick = closeModal; }
));

// ---------- الإشعارات ----------
async function requestNotificationPermission() {
  if ("Notification" in window && Notification.permission === "default") { try { await Notification.requestPermission(); } catch (_) {} }
}
function triggerSystemNotification(title, body) {
  if ("vibrate" in navigator) navigator.vibrate([120, 60, 180]);
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  if (navigator.serviceWorker && navigator.serviceWorker.controller) {
    navigator.serviceWorker.ready.then((reg) => reg.showNotification(title, { body, icon: "./icon-192.png", badge: "./icon-192.png", tag: "nabd-live", renotify: true }));
  } else { try { new Notification(title, { body, icon: "./icon-192.png" }); } catch (_) {} }
}

// ---------- اللوحة بدقة الشاشة ----------
function resizeCanvas() {
  const r = wrapper.getBoundingClientRect();
  const nw = Math.max(1, Math.round(r.width)), nh = Math.max(1, Math.round(r.height));
  const nd = Math.min(window.devicePixelRatio || 1, 2.5);
  if (nw === cw && nh === ch && nd === dpr) return;
  let old = null;
  if (canvas.width > 1 && canvas.height > 1) { old = document.createElement("canvas"); old.width = canvas.width; old.height = canvas.height; old.getContext("2d").drawImage(canvas, 0, 0); }
  cw = nw; ch = nh; dpr = nd;
  for (const c of [canvas, pcanvas]) { c.width = Math.round(cw * dpr); c.height = Math.round(ch * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (old) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(old, 0, 0, canvas.width, canvas.height); ctx.restore(); }
  undoStack.length = 0; undoBtn.disabled = true;
}
addEventListener("resize", () => { if (inRoom) resizeCanvas(); });

function drawStroke(x1, y1, x2, y2, color, size, tool) {
  ctx.save();
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = size;
  if (tool === "eraser") { ctx.globalCompositeOperation = "destination-out"; ctx.strokeStyle = "#000"; ctx.lineWidth = size * 2.4; }
  else { ctx.strokeStyle = color; if (tool === "neon") { ctx.shadowBlur = 16; ctx.shadowColor = color; } }
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.restore();
}
// الأشكال تتحول إلى قطع خطوط حتى تصل لكل الأجهزة بالطريقة نفسها
function shapeSegments(shape, x1, y1, x2, y2) {
  const s = [];
  if (shape === "line" || shape === "arrow") {
    s.push([x1, y1, x2, y2]);
    if (shape === "arrow") {
      const a = Math.atan2(y2 - y1, x2 - x1), L = Math.max(14, Math.hypot(x2 - x1, y2 - y1) * 0.18);
      s.push([x2, y2, x2 - L * Math.cos(a - 0.45), y2 - L * Math.sin(a - 0.45)]);
      s.push([x2, y2, x2 - L * Math.cos(a + 0.45), y2 - L * Math.sin(a + 0.45)]);
    }
  } else if (shape === "rect") {
    s.push([x1, y1, x2, y1], [x2, y1, x2, y2], [x2, y2, x1, y2], [x1, y2, x1, y1]);
  } else if (shape === "circle") {
    const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, rx = Math.abs(x2 - x1) / 2, ry = Math.abs(y2 - y1) / 2, n = 48;
    for (let i = 0; i < n; i++) {
      const t1 = (i / n) * Math.PI * 2, t2 = ((i + 1) / n) * Math.PI * 2;
      s.push([cx + rx * Math.cos(t1), cy + ry * Math.sin(t1), cx + rx * Math.cos(t2), cy + ry * Math.sin(t2)]);
    }
  }
  return s;
}
function drawText(x, y, text, color, size) {
  ctx.save();
  ctx.fillStyle = color; ctx.textBaseline = "middle"; ctx.direction = "rtl"; ctx.textAlign = "center";
  ctx.font = "700 " + Math.round(14 + size * 1.6) + "px Cairo, system-ui, sans-serif";
  ctx.fillText(text, x, y);
  ctx.restore();
}
function clearBoard() { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.restore(); }

// ---------- التراجع ----------
const undoStack = [];
function pushUndo() {
  if (!canvas.width) return;
  try { undoStack.push(ctx.getImageData(0, 0, canvas.width, canvas.height)); } catch (_) { return; }
  if (undoStack.length > 15) undoStack.shift();
  undoBtn.disabled = false;
}
function undo() {
  const s = undoStack.pop();
  if (!s) { showToast("لا يوجد ما يمكن التراجع عنه"); return; }
  if (s.width !== canvas.width || s.height !== canvas.height) { undoStack.length = 0; undoBtn.disabled = true; return; }
  ctx.putImageData(s, 0, 0);
  undoBtn.disabled = undoStack.length === 0;
  sendSync();
}
undoBtn.addEventListener("click", undo);
addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); undo(); }
});
function boardImage() { try { return canvas.toDataURL("image/png"); } catch (_) { return ""; } }
function sendSync(to) {
  const img = boardImage();
  if (!img) return;
  const m = { type: "sync", img };
  if (to) { try { to.send(m); } catch (_) {} } else sendData(m);
}
function applySync(img) {
  if (typeof img !== "string" || !img.startsWith("data:image/png;base64,")) return;
  const im = new Image();
  im.onload = () => { clearBoard(); ctx.drawImage(im, 0, 0, cw, ch); undoStack.length = 0; undoBtn.disabled = true; };
  im.src = img;
}

// ---------- الإدخال بالإصبع أو الفأرة ----------
const N = (x, y) => [x / cw, y / ch];
let drawing = false, lastX = 0, lastY = 0, startX = 0, startY = 0, pointerId = null;
function pos(e) { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }

canvas.addEventListener("pointerdown", (e) => {
  if (pointerId !== null) return;
  e.preventDefault();
  closeTextEntry();
  const [x, y] = pos(e);
  if (currentTool === "text") { openTextEntry(x, y); return; }
  pointerId = e.pointerId;
  try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
  drawing = true; pushUndo();
  lastX = startX = x; lastY = startY = y;
  if (["pen", "neon", "eraser"].includes(currentTool)) {
    drawStroke(x, y, x + 0.01, y + 0.01, currentColor, brushSize, currentTool);
    const [a, b] = N(x, y);
    sendData({ type: "draw", x1: a, y1: b, x2: a + 0.00001, y2: b + 0.00001, color: currentColor, size: brushSize, tool: currentTool, u: myUid });
  }
});
canvas.addEventListener("pointermove", (e) => {
  if (!drawing || e.pointerId !== pointerId) return;
  e.preventDefault();
  const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
  for (const ev of (evs.length ? evs : [e])) {
    const [x, y] = pos(ev);
    if (["pen", "neon", "eraser"].includes(currentTool)) {
      if (Math.hypot(x - lastX, y - lastY) < 0.8) continue;
      drawStroke(lastX, lastY, x, y, currentColor, brushSize, currentTool);
      const [a, b] = N(lastX, lastY), [c, d] = N(x, y);
      sendData({ type: "draw", x1: a, y1: b, x2: c, y2: d, color: currentColor, size: brushSize, tool: currentTool, u: myUid });
      lastX = x; lastY = y;
    } else {
      lastX = x; lastY = y;
    }
  }
  if (!["pen", "neon", "eraser"].includes(currentTool)) {
    pctx.clearRect(0, 0, cw, ch);
    pctx.save(); pctx.lineCap = "round"; pctx.lineJoin = "round"; pctx.lineWidth = brushSize; pctx.strokeStyle = currentColor; pctx.setLineDash([8, 6]);
    pctx.beginPath();
    for (const [a, b, c, d] of shapeSegments(currentTool, startX, startY, lastX, lastY)) { pctx.moveTo(a, b); pctx.lineTo(c, d); }
    pctx.stroke(); pctx.restore();
  }
});
function endPointer(e) {
  if (!drawing || (e && e.pointerId !== pointerId)) return;
  drawing = false; pointerId = null;
  if (!["pen", "neon", "eraser"].includes(currentTool)) {
    pctx.clearRect(0, 0, cw, ch);
    if (Math.hypot(lastX - startX, lastY - startY) < 4) { undoStack.pop(); undoBtn.disabled = !undoStack.length; return; }
    const segs = shapeSegments(currentTool, startX, startY, lastX, lastY);
    segs.forEach(([a, b, c, d]) => drawStroke(a, b, c, d, currentColor, brushSize, "pen"));
    sendData({ type: "segs", list: segs.map(([a, b, c, d]) => [a / cw, b / ch, c / cw, d / ch]), color: currentColor, size: brushSize, u: myUid });
  }
}
canvas.addEventListener("pointerup", endPointer);
canvas.addEventListener("pointercancel", endPointer);
canvas.addEventListener("lostpointercapture", endPointer);

// إدخال النص على اللوحة
let textEntry = null;
function openTextEntry(x, y) {
  textEntry = document.createElement("div");
  textEntry.className = "text-entry";
  textEntry.innerHTML = '<input type="text" maxlength="80" placeholder="اكتب النص..." aria-label="نص على اللوحة" /><button type="button">إضافة</button>';
  const left = Math.min(Math.max(8, x - 110), Math.max(8, cw - 240));
  const top = Math.min(Math.max(8, y - 26), ch - 60);
  textEntry.style.left = left + "px"; textEntry.style.top = top + "px";
  wrapper.appendChild(textEntry);
  const inp = textEntry.querySelector("input");
  const done = () => {
    const t = inp.value.trim();
    closeTextEntry();
    if (!t) return;
    pushUndo();
    drawText(x, y, t, currentColor, brushSize);
    sendData({ type: "stamp", x: x / cw, y: y / ch, text: t, color: currentColor, size: brushSize, u: myUid });
  };
  textEntry.querySelector("button").onclick = done;
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") done(); if (e.key === "Escape") closeTextEntry(); });
  setTimeout(() => inp.focus(), 30);
}
function closeTextEntry() { if (textEntry) { textEntry.remove(); textEntry = null; } }

// ---------- الأدوات والألوان والخلفية ----------
const tools = document.querySelectorAll(".tool[data-tool]");
function setTool(t) {
  currentTool = t;
  tools.forEach((b) => { b.classList.toggle("active", b.dataset.tool === t); b.setAttribute("aria-pressed", b.dataset.tool === t ? "true" : "false"); });
  canvas.style.cursor = t === "text" ? "text" : "crosshair";
  if (t === "text") showToast("اضغط في أي مكان على اللوحة لكتابة نص");
}
tools.forEach((b) => b.addEventListener("click", () => setTool(b.dataset.tool)));
setTool("pen");

const COLORS = [["#E5C158", "ذهبي"], ["#A855F7", "بنفسجي"], ["#FF4D6D", "وردي"], ["#EF4444", "أحمر"], ["#F97316", "برتقالي"], ["#FACC15", "أصفر"], ["#4ADE80", "أخضر"], ["#38BDF8", "سماوي"], ["#2563EB", "أزرق"], ["#FFFFFF", "أبيض"], ["#94A3B8", "رمادي"], ["#111111", "أسود"]];
const colorsRow = $("colorsRow");
COLORS.forEach(([c, n], i) => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "color-swatch" + (i === 0 ? " active" : ""); b.style.setProperty("--c", c);
  b.setAttribute("aria-label", n);
  b.onclick = () => {
    colorsRow.querySelectorAll(".color-swatch").forEach((s) => s.classList.remove("active"));
    b.classList.add("active"); currentColor = c; updateSizeDot();
    if (currentTool === "eraser") setTool("pen");
  };
  colorsRow.appendChild(b);
});
function updateSizeDot() { const d = $("sizeDot"); d.style.setProperty("--s", Math.min(22, brushSize) + "px"); d.style.setProperty("--sc", currentColor); }
brushSizeInput.addEventListener("input", () => { brushSize = Number(brushSizeInput.value); updateSizeDot(); });
updateSizeDot();

const BGS = [["bg-dots", "نقاط داكنة", "#0B0B14"], ["bg-dark", "داكنة", "#0B0B14"], ["bg-white", "بيضاء", "#FFFFFF"], ["bg-grid", "مربعات", "#FFFFFF"]];
let boardBg = localStorage.getItem("nabd_bg") || "bg-dots";
function setBg(b) {
  BGS.forEach(([c]) => wrapper.classList.remove(c));
  wrapper.classList.add(b); boardBg = b; localStorage.setItem("nabd_bg", b);
}
setBg(BGS.some(([c]) => c === boardBg) ? boardBg : "bg-dots");
$("bgBtn").addEventListener("click", () => openModal(
  '<h3>خلفية اللوحة</h3><p>تتغير الخلفية على جهازك فقط.</p><div class="bg-choices">' +
  BGS.map(([c, n]) => '<button type="button" class="bg-choice ' + c + (c === boardBg ? " on" : "") + '" data-bg="' + c + '"><span>' + n + "</span></button>").join("") +
  '</div><div class="row"><button class="btn btn-ghost" type="button" id="mOk">إغلاق</button></div>',
  (m) => {
    m.querySelectorAll("[data-bg]").forEach((b) => b.onclick = () => { setBg(b.dataset.bg); closeModal(); });
    m.querySelector("#mOk").onclick = closeModal;
  }
));

saveImageBtn.addEventListener("click", () => {
  const out = document.createElement("canvas"); out.width = canvas.width; out.height = canvas.height;
  const o = out.getContext("2d");
  const bg = BGS.find(([c]) => c === boardBg) || BGS[0];
  o.fillStyle = bg[2]; o.fillRect(0, 0, out.width, out.height);
  if (boardBg === "bg-grid") { o.strokeStyle = "#E3E7EF"; o.lineWidth = dpr; const g = 28 * dpr; for (let x = 0; x < out.width; x += g) { o.beginPath(); o.moveTo(x, 0); o.lineTo(x, out.height); o.stroke(); } for (let y = 0; y < out.height; y += g) { o.beginPath(); o.moveTo(0, y); o.lineTo(out.width, y); o.stroke(); } }
  o.drawImage(canvas, 0, 0);
  out.toBlob(async (blob) => {
    if (!blob) return;
    const file = new File([blob], "nabd-live-" + Date.now() + ".png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && /iPhone|iPad|Android/i.test(navigator.userAgent)) {
      try { await navigator.share({ files: [file], title: "رسمة من نبض لايف" }); return; } catch (_) { return; }
    }
    const a = document.createElement("a"); a.download = file.name; a.href = URL.createObjectURL(blob); a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    showToast("حُفظت الرسمة على جهازك");
  }, "image/png");
});

clearBoardBtn.addEventListener("click", () => openModal(
  '<h3>مسح اللوحة</h3><p>سيُمسح الرسم عند الجميع. يمكنك التراجع بعد المسح.</p><div class="row"><button class="btn btn-primary" type="button" id="mYes">مسح</button><button class="btn btn-ghost" type="button" id="mNo">إلغاء</button></div>',
  (m) => {
    m.querySelector("#mYes").onclick = () => { closeModal(); pushUndo(); clearBoard(); sendData({ type: "clear" }); };
    m.querySelector("#mNo").onclick = closeModal;
  }
));

// التفاعلات العائمة
const EMOJIS = ["❤️", "👏", "😂", "🔥", "🎉"];
EMOJIS.forEach((em) => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = em; b.setAttribute("aria-label", "تفاعل " + em);
  b.onclick = () => { floatEmoji(em); sendData({ type: "react", emoji: em }); };
  $("reactionBar").appendChild(b);
});
function floatEmoji(em) {
  const s = document.createElement("span");
  s.className = "float-emoji"; s.textContent = em; s.style.left = 15 + Math.random() * 65 + "%";
  wrapper.appendChild(s); setTimeout(() => s.remove(), 2200);
}

// مؤشرات الآخرين
const cursors = new Map();
function updateRemoteCursor(uid, x, y) {
  if (!uid || uid === myUid) return;
  let c = cursors.get(uid);
  if (!c) {
    c = document.createElement("div"); c.className = "remote-cursor";
    c.innerHTML = '<span class="cursor-ring"></span><span class="cursor-name"></span>';
    $("remoteCursors").appendChild(c); cursors.set(uid, c);
  }
  c.querySelector(".cursor-name").textContent = (people.get(uid) || {}).name || "صديق";
  c.style.left = x + "px"; c.style.top = y + "px"; c.classList.remove("hidden");
  clearTimeout(c._t); c._t = setTimeout(() => c.classList.add("hidden"), 1500);
}

// ---------- استقبال البيانات ----------
function handleIncomingData(data) {
  if (!data || !data.type) return;
  switch (data.type) {
    case "draw": {
      const x2 = data.x2 * cw, y2 = data.y2 * ch;
      drawStroke(data.x1 * cw, data.y1 * ch, x2, y2, data.color, data.size, data.tool);
      updateRemoteCursor(data.u, x2, y2);
      break;
    }
    case "segs":
      if (Array.isArray(data.list)) data.list.slice(0, 200).forEach(([a, b, c, d]) => drawStroke(a * cw, b * ch, c * cw, d * ch, data.color, data.size, "pen"));
      break;
    case "stamp":
      drawText(data.x * cw, data.y * ch, String(data.text || "").slice(0, 80), data.color, data.size);
      break;
    case "sync": applySync(data.img); break;
    case "clear": clearBoard(); showToast("مُسحت اللوحة"); break;
    case "presence": renderPresence(data.list || []); break;
    case "live_text": {
      const who = data.name || "صديق";
      if (data.text && data.text.trim()) {
        partnerLiveBanner.classList.remove("hidden");
        partnerTypingLabel.textContent = who + " يكتب:";
        partnerLiveTextDisplay.textContent = String(data.text).slice(0, 200);
        if (document.hidden) triggerSystemNotification(who + " يكتب لك الآن", data.text);
      } else partnerLiveBanner.classList.add("hidden");
      break;
    }
    case "react": if (EMOJIS.includes(data.emoji)) floatEmoji(data.emoji); break;
    case "nudge":
      showToast("وصلتك نبضة من " + (data.name || "صديق"));
      triggerSystemNotification("نبضة من " + (data.name || "صديق"), data.preview || "ينتظرك الآن على اللوحة");
      break;
    case "full":
      leaveWorkspace(); showToast("الغرفة الخاصة ممتلئة (شخصان فقط)", 3500);
      break;
  }
}

// ---------- الاتصال بين الأجهزة ----------
const RELAY = ["draw", "segs", "stamp", "clear", "live_text", "react", "nudge", "chat", "chatimg", "sync"];
function hostId() { return PREFIX + (roomType === "private" ? "" : "g") + currentRoomCode; }

function sendData(p) {
  if (!p) return;
  if (isHost) { conns.forEach((c) => { if (c.open) try { c.send(p); } catch (_) {} }); }
  else if (hostConn && hostConn.open) { try { hostConn.send(p); } catch (_) {} }
}

function presenceList() { return [...people.values()].map((p) => p.name); }
function broadcastPresence() {
  people.set(myUid, { name: myName, peer: peer && peer.id });
  const list = presenceList();
  renderPresence(list);
  sendData({ type: "presence", list });
}
function renderPresence(list) {
  const others = list.filter((n, i) => !(n === myName && i === list.indexOf(myName)));
  partnerStatusPill.classList.toggle("online", others.length > 0);
  partnerStatusText.textContent = others.length ? (others.length === 1 ? others[0] + " معك" : others.length + " معك: " + others.join("، ")) : (roomType === "private" ? "بانتظار صديقك..." : "بانتظار الآخرين...");
}

function setupGuestConn(conn) {
  hostConn = conn;
  setNet("جارٍ الاتصال بالغرفة...");
  const guard = setTimeout(() => { if (hostConn === conn && !conn.open && inRoom) { try { conn.close(); } catch (_) {} setNet("الاتصال بطيء، نعيد المحاولة..."); scheduleRejoin(); } }, 15000);
  conn.on("open", () => {
    clearTimeout(guard);
    tries = 0; setNet("");
    connectionStatusDot.className = "status-indicator connected";
    conn.send({ type: "hello", name: myName, u: myUid });
  });
  conn.on("data", (d) => handleIncomingData(d));
  conn.on("close", () => { if (inRoom) scheduleRejoin(); });
  conn.on("error", () => { if (inRoom) scheduleRejoin(); });
}

function setupHostConn(conn) {
  conn.on("open", () => {
    if (roomType === "private" && [...conns.values()].filter((c) => c.open).length >= 1) {
      try { conn.send({ type: "full" }); } catch (_) {}
      setTimeout(() => conn.close(), 400); return;
    }
    conns.set(conn.peer, conn);
  });
  conn.on("data", (d) => {
    if (!d || !d.type) return;
    if (d.type === "hello") {
      people.set(String(d.u || conn.peer), { name: String(d.name || "صديق").slice(0, 20), peer: conn.peer });
      conn._uid = String(d.u || conn.peer);
      broadcastPresence();
      sendSync(conn);
      showToast((d.name || "صديق") + " دخل الغرفة");
      return;
    }
    if (!RELAY.includes(d.type)) return;
    if (d.type === "live_text" || d.type === "nudge") d.name = (people.get(conn._uid) || {}).name || d.name;
    handleIncomingData(d);
    conns.forEach((c) => { if (c !== conn && c.open) try { c.send(d); } catch (_) {} });
  });
  conn.on("close", () => {
    conns.delete(conn.peer);
    const p = people.get(conn._uid);
    if (p) { people.delete(conn._uid); showToast(p.name + " خرج من الغرفة"); }
    broadcastPresence();
  });
}

function scheduleRejoin() {
  if (!inRoom || retryTimer) return;
  connectionStatusDot.className = "status-indicator retry";
  setNet("انقطع الاتصال، جارٍ إعادة الاتصال...");
  const wait = Math.min(1000 * Math.pow(1.6, tries++), 8000) + Math.random() * 700;
  retryTimer = setTimeout(() => { retryTimer = null; if (inRoom) connectRoom(); }, wait);
}

function destroyPeer() {
  try { hostConn && hostConn.close(); } catch (_) {}
  conns.forEach((c) => { try { c.close(); } catch (_) {} });
  conns.clear(); hostConn = null;
  if (peer) { try { peer.destroy(); } catch (_) {} }
  peer = null; isHost = false;
}

function connectRoom() {
  destroyPeer();
  people.clear(); people.set(myUid, { name: myName });
  // نحاول أن نصبح المضيف، وإن كان الرقم مستخدماً ندخل ضيفاً
  const p = new Peer(hostId(), { config: ICE });
  peer = p;
  p.on("open", () => {
    if (peer !== p) return;
    isHost = true; tries = 0; setNet("");
    connectionStatusDot.className = "status-indicator connected";
    broadcastPresence();
  });
  p.on("connection", (conn) => { if (peer === p) setupHostConn(conn); });
  p.on("call", (call) => answerCall(call));
  p.on("disconnected", () => { if (peer === p && inRoom && !p.destroyed) setTimeout(() => { try { p.reconnect(); } catch (_) {} }, 1200); });
  p.on("error", (err) => {
    if (peer !== p) return;
    if (err && err.type === "unavailable-id") { try { p.destroy(); } catch (_) {} joinAsGuest(); }
    else if (err && err.type === "browser-incompatible") showToast("المتصفح لا يدعم الاتصال المباشر", 4000);
    else scheduleRejoin();
  });
}

function joinAsGuest() {
  const p = new Peer({ config: ICE });
  peer = p; isHost = false;
  p.on("open", () => {
    if (peer !== p) return;
    setupGuestConn(p.connect(hostId(), { reliable: true }));
  });
  p.on("call", (call) => answerCall(call));
  p.on("disconnected", () => { if (peer === p && inRoom && !p.destroyed) setTimeout(() => { try { p.reconnect(); } catch (_) {} }, 1200); });
  p.on("error", (err) => {
    if (peer !== p) return;
    // المضيف خرج: أعد المحاولة (قد تصبح أنت المضيف)
    scheduleRejoin();
  });
}

// ---------- الدخول والخروج ----------
function enterWorkspace(code) {
  currentRoomCode = code; inRoom = true;
  displayRoomCode.textContent = code;
  lobbyScreen.classList.remove("active");
  workspaceScreen.classList.add("active");
  cw = ch = 0;
  requestAnimationFrame(() => { resizeCanvas(); });
  renderPresence([myName]);
  requestNotificationPermission();
}
function leaveWorkspace() {
  inRoom = false;
  clearTimeout(retryTimer); retryTimer = null;
  stopVoice(true);
  destroyPeer();
  closeTextEntry(); setNet("");
  workspaceScreen.classList.remove("active");
  lobbyScreen.classList.add("active");
  clearBoard(); undoStack.length = 0; undoBtn.disabled = true;
  partnerLiveBanner.classList.add("hidden");
  liveTextInput.value = "";
  connectionStatusDot.className = "status-indicator";
}
leaveRoomBtn.addEventListener("click", () => leaveWorkspace());

const isPrivateSel = () => typePrivateBtn.classList.contains("active");
function pickType(t) {
  typeGroupBtn.classList.toggle("active", t === "group");
  typePrivateBtn.classList.toggle("active", t === "private");
}
typeGroupBtn.addEventListener("click", () => pickType("group"));
typePrivateBtn.addEventListener("click", () => pickType("private"));
roomCodeInput.addEventListener("input", () => { roomCodeInput.value = roomCodeInput.value.replace(/\D/g, "").slice(0, 4); });

function savedRooms() { try { return JSON.parse(localStorage.getItem("nabd_rooms") || "[]"); } catch (_) { return []; } }
function renderRooms() {
  const box = $("myRooms"); box.innerHTML = "";
  savedRooms().forEach((r) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn btn-ghost";
    b.textContent = (r.type === "private" ? "🔒 " : "👥 ") + r.code;
    b.addEventListener("click", () => { pickType(r.type); roomCodeInput.value = r.code; });
    box.appendChild(b);
  });
}
renderRooms();

createRoomBtn.addEventListener("click", () => {
  if (typeof Peer === "undefined") { alert("تعذّر تحميل أداة الاتصال. تأكد من الإنترنت ثم أعد فتح التطبيق."); return; }
  myName = (userNameInput.value.trim() || "ضيف").slice(0, 20);
  localStorage.setItem("nabd_username", myName);
  roomType = isPrivateSel() ? "private" : "group";
  const code = roomCodeInput.value.trim() || String(Math.floor(1000 + Math.random() * 9000));
  roomCodeInput.value = code;
  const list = savedRooms().filter((r) => !(r.code === code && r.type === roomType));
  list.unshift({ code, type: roomType });
  localStorage.setItem("nabd_rooms", JSON.stringify(list.slice(0, 8)));
  renderRooms();
  tries = 0;
  enterWorkspace(code);
  connectRoom();
});

// ---------- الكتابة المباشرة والنبضة والمشاركة ----------
liveTextInput.addEventListener("input", () => sendData({ type: "live_text", text: liveTextInput.value.slice(0, 200), name: myName }));
$("clearLiveTextBtn").addEventListener("click", () => { liveTextInput.value = ""; sendData({ type: "live_text", text: "", name: myName }); });
$("nudgeBtn").addEventListener("click", () => {
  sendData({ type: "nudge", name: myName, preview: liveTextInput.value.trim() || "ينتظرك على اللوحة الآن" });
  showToast("أُرسلت نبضة تنبيه");
});
$("copyCodeBtn").addEventListener("click", () => { navigator.clipboard && navigator.clipboard.writeText(currentRoomCode).catch(() => {}); showToast("نُسخ رقم الغرفة: " + currentRoomCode); });
$("shareRoomBtn").addEventListener("click", async () => {
  const url = location.origin + location.pathname + "?room=" + currentRoomCode;
  const text = "تعال ارسم معي على نبض لايف، رقم الغرفة: " + currentRoomCode + (roomType === "private" ? " (خاص)" : "");
  if (navigator.share) { try { await navigator.share({ title: "نبض لايف", text, url }); } catch (_) {} }
  else { navigator.clipboard && navigator.clipboard.writeText(text + "\n" + url).catch(() => {}); showToast("نُسخ رابط الغرفة"); }
});

// ---------- الصوت المباشر (في الغرف الخاصة) ----------
function otherPeerId() {
  if (isHost) { const c = [...conns.values()].find((x) => x.open); return c && c.peer; }
  return hostConn && hostConn.open ? hostConn.peer : null;
}
function setVoiceUi(on) { isVoiceActive = on; voiceLiveBtn.classList.toggle("live", on); voiceLabel.textContent = on ? "الصوت مفتوح" : "صوت"; }
async function answerCall(call) {
  if (roomType !== "private") { try { call.close(); } catch (_) {} return; }
  mediaCall = call;
  try { if (!localStream) localStream = await navigator.mediaDevices.getUserMedia({ audio: true }); call.answer(localStream); setVoiceUi(true); }
  catch (_) { call.answer(); }
  call.on("stream", (s) => { remoteAudio.srcObject = s; remoteAudio.play().catch(() => {}); showToast("الصوت المباشر مفتوح بينكما"); });
  call.on("close", () => stopVoice(true));
}
function stopVoice(silent) {
  if (localStream) { localStream.getTracks().forEach((t) => t.stop()); localStream = null; }
  if (mediaCall) { try { mediaCall.close(); } catch (_) {} mediaCall = null; }
  if (isVoiceActive && !silent) showToast("أُغلق المايك");
  setVoiceUi(false);
}
voiceLiveBtn.addEventListener("click", async () => {
  if (isVoiceActive) { stopVoice(); return; }
  if (roomType !== "private") { showToast("الصوت متاح في الغرف الخاصة (شخصان)", 3200); return; }
  const other = otherPeerId();
  if (!other) { showToast("انتظر دخول صديقك أولاً"); return; }
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    setVoiceUi(true);
    mediaCall = peer.call(other, localStream);
    mediaCall.on("stream", (s) => { remoteAudio.srcObject = s; remoteAudio.play().catch(() => {}); });
    mediaCall.on("close", () => stopVoice(true));
    showToast("المايك مفتوح، صديقك يسمعك الآن");
  } catch (_) { showToast("اسمح للتطبيق باستخدام المايكروفون"); }
});

// تلميح بأن شريط الأدوات فيه المزيد عند السحب
(() => {
  const st = $("toolStrip");
  const upd = () => st.classList.toggle("more-left", st.scrollWidth - st.clientWidth - Math.abs(st.scrollLeft) > 6);
  st.addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd);
  new ResizeObserver(upd).observe(st);
})();
