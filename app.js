// Demo UI for «استشاري الحالة» (Inside the Clinic clinical chat).
// Talks to Alibaba Model Studio straight from the browser with the key the
// owner pastes once; nothing is stored anywhere else.
import { DEMO_DIAGNOSES, buildClinicCatalog } from "./catalog.js";
import { runClinicChat, ClinicChatError, TEXT_MODEL, VISION_MODEL } from "./engine.js";

const KEY_STORAGE = "itc_clinic_demo_key_v1";
const MAX_ATTACHMENTS = 4;
const MAX_EDGE = 1600;

const $ = (id) => document.getElementById(id);

const els = {
  dx: $("dx"),
  age: $("age"),
  gender: $("gender"),
  pain: $("pain"),
  stage: $("stage"),
  irritability: $("irritability"),
  complaint: $("complaint"),
  notes: $("notes"),
  protocol: $("protocol"),
  goal: $("goal"),
  limitation: $("limitation"),
  meds: $("meds"),
  files: $("files"),
  attachList: $("attachList"),
  startBtn: $("startBtn"),
  resetBtn: $("resetBtn"),
  messages: $("messages"),
  statusLine: $("statusLine"),
  composer: $("composer"),
  sendBtn: $("sendBtn"),
  settingsBtn: $("settingsBtn"),
  settingsPanel: $("settingsPanel"),
  keyInput: $("keyInput"),
  saveKey: $("saveKey"),
  clearKey: $("clearKey"),
  keyBadge: $("keyBadge"),
  caseLine: $("caseLine"),
  libCounts: $("libCounts"),
};

const state = {
  apiKey: "",
  messages: [], // {role, content}
  attachments: [],
  busy: false,
};

/* ----------------------------- key handling ----------------------------- */

function loadKey() {
  try {
    state.apiKey = localStorage.getItem(KEY_STORAGE) || "";
  } catch {
    state.apiKey = "";
  }
  els.keyInput.value = state.apiKey;
  paintKeyBadge();
}

function paintKeyBadge() {
  const has = Boolean(state.apiKey);
  els.keyBadge.textContent = has ? "المفتاح متظبط" : "المفتاح مش متظبط";
  els.keyBadge.className = `badge ${has ? "ok" : "bad"}`;
}

function saveKey() {
  const value = els.keyInput.value.trim();
  state.apiKey = value;
  try {
    if (value) localStorage.setItem(KEY_STORAGE, value);
    else localStorage.removeItem(KEY_STORAGE);
  } catch {
    /* private mode: keep it in memory for this session only */
  }
  paintKeyBadge();
  if (value) {
    els.settingsPanel.classList.add("hidden");
    pushNote("المفتاح اتحفظ في المتصفح. ابدأ التحليل.");
  }
}

function clearKey() {
  els.keyInput.value = "";
  saveKey();
  pushNote("المفتاح اتمسح من المتصفح.");
}

/* ------------------------------ case model ------------------------------ */

function readCase() {
  const dxId = els.dx.value;
  const dx = DEMO_DIAGNOSES.find((d) => d.id === dxId);
  const num = (v) => {
    const n = Number(String(v).trim());
    return Number.isFinite(n) && String(v).trim() !== "" ? n : undefined;
  };
  return {
    diagnosisId: dxId,
    diagnosisName: dx?.label || dxId,
    regionName: "Shoulder",
    profile: {
      age: num(els.age.value),
      gender: els.gender.value || undefined,
      painScore: num(els.pain.value),
      stage: els.stage.value || undefined,
      irritability: els.irritability.value || undefined,
      mainComplaint: els.complaint.value.trim() || undefined,
      consultationNotes: els.notes.value.trim() || undefined,
      studentProtocol: els.protocol.value.trim() || undefined,
      goal: els.goal.value.trim() || undefined,
      limitation: els.limitation.value.trim() || undefined,
      medications: els.meds.value.trim() || undefined,
      reports: state.attachments
        .filter((a) => (a.reading || "").trim())
        .map((a) => ({ kind: a.kind, filename: a.filename, text: a.reading })),
    },
  };
}

function paintCaseLine() {
  const dx = DEMO_DIAGNOSES.find((d) => d.id === els.dx.value);
  if (!dx) {
    els.caseLine.textContent = "لسه مفيش تشخيص";
    els.libCounts.textContent = "";
    return;
  }
  els.caseLine.textContent = dx.label;
  const cat = buildClinicCatalog(dx.id, null);
  els.libCounts.textContent = cat.hasLibrary
    ? `المكتبة: ${cat.counts.exercises} تمرين · ${cat.counts.manual} مانيوال · ${cat.counts.electro} جهاز`
    : "مفيش بيانات مكتبة للتشخيص ده";
}

/* ------------------------------ attachments ----------------------------- */

function guessKind(filename) {
  const name = filename.toLowerCase();
  if (/prescri|rx|روشت|وصف/.test(name)) return "prescription";
  if (/lab|cbc|تحليل|تحاليل|result/.test(name)) return "lab";
  if (/mri|رنين/.test(name)) return "mri";
  if (/(^|[^a-z])ct([^a-z]|$)|tomograph|مقطعي/.test(name)) return "ct";
  if (/ultra|sonar|سونار|موجات/.test(name)) return "ultrasound";
  if (/x-?ray|radiography|أشعة|اشعة/.test(name)) return "xray";
  if (/report|تقرير/.test(name)) return "report";
  return "photo";
}

const KIND_LABEL = {
  xray: "أشعة",
  mri: "رنين",
  ct: "مقطعي",
  ultrasound: "سونار",
  lab: "تحاليل",
  prescription: "روشتة",
  report: "تقرير",
  photo: "صورة",
};

function newId() {
  return `a-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

async function imageToJpeg(file) {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => null);
  if (!bitmap) throw new Error("الصورة مش بتتفتح. استخدم JPEG أو PNG.");
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();
  return canvas.toDataURL("image/jpeg", 0.85);
}

async function addFiles(fileList) {
  for (const file of Array.from(fileList)) {
    if (state.attachments.length >= MAX_ATTACHMENTS) {
      pushNote(`أقصى ${MAX_ATTACHMENTS} مرفقات في الحالة.`);
      break;
    }
    if (!file.type.startsWith("image/")) {
      pushNote(`${file.name}: الصور بس في النسخة دي.`);
      continue;
    }
    try {
      const dataUrl = await imageToJpeg(file);
      state.attachments.push({
        id: newId(),
        kind: guessKind(file.name),
        filename: file.name,
        images: [dataUrl],
      });
    } catch (err) {
      pushNote(`${file.name}: ${err.message}`);
    }
  }
  els.files.value = "";
  paintAttachments();
}

function paintAttachments() {
  els.attachList.innerHTML = "";
  for (const a of state.attachments) {
    const row = document.createElement("div");
    row.className = "attach";

    const img = document.createElement("img");
    img.src = a.images?.[0] || "";
    img.alt = a.filename;

    const meta = document.createElement("div");
    meta.className = "meta";

    const name = document.createElement("span");
    name.className = "name";
    name.textContent = a.filename;
    meta.appendChild(name);

    const select = document.createElement("select");
    for (const [value, label] of Object.entries(KIND_LABEL)) {
      const opt = document.createElement("option");
      opt.value = value;
      opt.textContent = label;
      if (value === a.kind) opt.selected = true;
      select.appendChild(opt);
    }
    select.addEventListener("change", () => {
      a.kind = select.value;
      a.reading = "";
      paintAttachments();
    });
    meta.appendChild(select);

    if (a.reading) {
      const reading = document.createElement("div");
      reading.className = "reading";
      reading.textContent = `قراية الموديل: ${a.reading}`;
      meta.appendChild(reading);
    }

    const del = document.createElement("button");
    del.className = "del";
    del.type = "button";
    del.title = "شيل";
    del.textContent = "×";
    del.addEventListener("click", () => {
      state.attachments = state.attachments.filter((x) => x.id !== a.id);
      paintAttachments();
    });

    row.append(img, meta, del);
    els.attachList.appendChild(row);
  }
}

/* -------------------------------- chat UI ------------------------------- */

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Minimal formatting: bold, library codes, line breaks. No HTML from the model. */
function formatText(text) {
  let out = escapeHtml(text);
  out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\b(EX-\d{2,3}|MAN-\d{2,3})\b/g, '<span class="code-chip">$1</span>');
  out = out.replace(/\n/g, "<br>");
  return out;
}

function clearEmptyState() {
  const empty = els.messages.querySelector(".empty-state");
  if (empty) empty.remove();
}

function scrollChat() {
  els.messages.scrollTop = els.messages.scrollHeight;
}

function addMessage(role, content, extra = {}) {
  clearEmptyState();
  const div = document.createElement("div");
  div.className = `msg ${role}${extra.failed ? " failed" : ""}`;
  if (role === "assistant") {
    const who = document.createElement("span");
    who.className = "who";
    who.textContent = "استشاري الحالة";
    div.appendChild(who);
  }
  const body = document.createElement("div");
  body.className = "body";
  body.innerHTML = formatText(content);
  div.appendChild(body);
  if (extra.failed) {
    const note = document.createElement("span");
    note.className = "fail-note";
    note.textContent = extra.failed;
    div.appendChild(note);
  }
  els.messages.appendChild(div);
  scrollChat();
  return body;
}

function pushNote(text) {
  addMessage("assistant", text);
}

function setStatus(text) {
  if (!text) {
    els.statusLine.classList.add("hidden");
    els.statusLine.textContent = "";
    return;
  }
  els.statusLine.innerHTML = '<span class="dot"></span>';
  els.statusLine.appendChild(document.createTextNode(text));
  els.statusLine.classList.remove("hidden");
}

function setBusy(busy) {
  state.busy = busy;
  els.sendBtn.disabled = busy;
  els.startBtn.disabled = busy;
}

/* -------------------------------- sending ------------------------------- */

async function send(text, options = {}) {
  if (state.busy) return;
  const message = (text || "").trim();
  if (!message) return;
  if (!state.apiKey) {
    els.settingsPanel.classList.remove("hidden");
    pushNote("محتاج تحط مفتاح Alibaba الأول من زرار «المفتاح» فوق.");
    els.keyInput.focus();
    return;
  }
  if (!els.dx.value) {
    pushNote("اختار التشخيص الأول.");
    els.dx.focus();
    return;
  }

  const kase = readCase();
  const history = state.messages.slice(-10).map((m) => ({ role: m.role, content: m.content }));

  addMessage("user", message);
  state.messages.push({ role: "user", content: message });

  setBusy(true);
  setStatus("بقرا الحالة…");

  let liveBody = null;
  let liveText = "";
  let failed = "";

  try {
    await runClinicChat(
      {
        apiKey: state.apiKey,
        message,
        history,
        case: kase,
        attachments: state.attachments,
      },
      (event) => {
        if (event.type === "status") {
          if (event.stage === "reading")
            setStatus(`بقرا ${event.filename || "المرفق"}…`);
          else if (event.stage === "thinking") setStatus("بفكر في الحالة…");
          else if (event.stage === "writing") setStatus("بيكتب…");
        } else if (event.type === "reading") {
          const att = state.attachments.find((a) => a.id === event.id);
          if (att) {
            att.reading = event.text;
            paintAttachments();
          }
        } else if (event.type === "delta") {
          if (!liveBody) liveBody = addMessage("assistant", "");
          liveText += event.text;
          liveBody.innerHTML = formatText(liveText);
          scrollChat();
        } else if (event.type === "done") {
          setStatus("");
        }
      },
    );
    if (liveText.trim()) {
      state.messages.push({ role: "assistant", content: liveText.trim() });
    } else if (liveBody) {
      liveBody.innerHTML = formatText("مفيش رد وصل. جرب تاني.");
    }
  } catch (err) {
    failed = err instanceof ClinicChatError ? err.message : err?.message || "حصل خطأ.";
    if (liveBody && liveText.trim()) {
      state.messages.push({ role: "assistant", content: liveText.trim() });
      liveBody.parentElement.classList.add("failed");
      const note = document.createElement("span");
      note.className = "fail-note";
      note.textContent = failed;
      liveBody.parentElement.appendChild(note);
    } else {
      if (liveBody) liveBody.parentElement.remove();
      addMessage("assistant", "مقدرتش أكمل الرد.", { failed });
    }
  } finally {
    setStatus("");
    setBusy(false);
    paintCaseLine();
  }
}

function startAnalysis() {
  if (state.busy) return;
  if (!els.dx.value) {
    pushNote("اختار التشخيص الأول.");
    return;
  }
  if (!els.protocol.value.trim() && !els.complaint.value.trim() && !state.attachments.length) {
    pushNote("اكتب البروتوكول أو الشكوى، أو حط صورة الأشعة/الروشتة، وبعدين اضغط «ابدأ التحليل».");
    return;
  }
  send("راجع الحالة دي بالكامل: قول رأيك، اسأل اللي ناقص لو محتاج، وبعدين اختار من المكتبة بالأكواد مع السبب والبديل اللي رفضته.");
}

function resetCase() {
  if (state.busy) return;
  state.messages = [];
  state.attachments = [];
  els.messages.innerHTML = "";
  const empty = document.createElement("div");
  empty.className = "empty-state";
  empty.innerHTML =
    "<p>اختار التشخيص، اكتب البروتوكول، وحط صورة الأشعة أو الروشتة.</p><p>بعدين اضغط «ابدأ التحليل» — الاستشاري هيقرا الحالة، يسأل اللي ناقص، ويختار من مكتبة التطبيق بالأكواد.</p>";
  els.messages.appendChild(empty);
  for (const el of [els.age, els.pain, els.complaint, els.notes, els.protocol, els.goal, els.limitation, els.meds])
    el.value = "";
  els.gender.value = "";
  els.stage.value = "";
  els.irritability.value = "";
  els.files.value = "";
  paintAttachments();
  paintCaseLine();
  setStatus("");
}

/* --------------------------------- wiring ------------------------------- */

function init() {
  for (const dx of DEMO_DIAGNOSES) {
    const opt = document.createElement("option");
    opt.value = dx.id;
    opt.textContent = dx.label;
    els.dx.appendChild(opt);
  }
  els.dx.value = "frozen";
  paintCaseLine();

  loadKey();

  els.settingsBtn.addEventListener("click", () => {
    els.settingsPanel.classList.toggle("hidden");
    if (!els.settingsPanel.classList.contains("hidden")) els.keyInput.focus();
  });
  els.saveKey.addEventListener("click", saveKey);
  els.clearKey.addEventListener("click", clearKey);
  els.keyInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") saveKey();
  });

  els.dx.addEventListener("change", () => {
    paintCaseLine();
    if (state.messages.length) pushNote(`التشخيص اتغيّر لـ ${els.dx.selectedOptions[0].textContent}. ابدأ تحليل جديد لو عايز الحالة دي.`);
  });

  els.files.addEventListener("change", (e) => addFiles(e.target.files));
  els.startBtn.addEventListener("click", startAnalysis);
  els.resetBtn.addEventListener("click", resetCase);

  els.sendBtn.addEventListener("click", () => {
    const text = els.composer.value;
    if (!text.trim()) return;
    els.composer.value = "";
    send(text);
  });
  els.composer.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      els.sendBtn.click();
    }
  });

  if (!state.apiKey) els.settingsPanel.classList.remove("hidden");
  document.title = "استشاري الحالة — نسخة تجريبية";
  // Console breadcrumb so a quick load check can confirm the JS really ran.
  console.log("[clinic-chat-demo] ready", { text: TEXT_MODEL, vision: VISION_MODEL, diagnoses: DEMO_DIAGNOSES.length });
}

init();
