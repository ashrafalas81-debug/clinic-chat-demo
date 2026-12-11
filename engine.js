// Browser port of src/lib/clinic-chat/providers.ts + engine.server.ts (PR #45).
// The only real change: the key comes from the page (localStorage) instead of the
// server environment, and there is no Supabase auth. Everything else - one vision
// pass per attachment, then a streamed answer from the reasoning model - is the
// same flow the app runs.
import { buildClinicContext, caseBlock, systemPrompt, visionPrompt } from "./prompts.js";

const BASE = "https://dashscope-intl.aliyuncs.com/compatible-mode/v1";
export const TEXT_MODEL = "qwen3.8-max";
export const VISION_MODEL = "qwen3-vl-plus";

const MAX_MESSAGE_CHARS = 6000;
const MAX_HISTORY_TURNS = 10;
const MAX_IMAGES_PER_ATTACHMENT = 3;

export class ClinicChatError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

function headers(apiKey) {
  return {
    "content-type": "application/json",
    authorization: `Bearer ${apiKey}`,
  };
}

function body(model, messages, options, stream) {
  return JSON.stringify({
    model,
    messages,
    max_tokens: options.maxTokens ?? 1600,
    temperature: options.temperature ?? 0.4,
    stream,
    // Qwen models spend the budget on hidden reasoning unless told not to.
    enable_thinking: false,
  });
}

function errorFromResponse(status, detail) {
  if (status === 401 || status === 403)
    return new ClinicChatError("auth", `المفتاح مرفوض (${status}). اتأكد إنه من Alibaba Model Studio. ${detail.slice(0, 160)}`);
  if (status === 429) return new ClinicChatError("rate_limited", `الطلبات كتير على المفتاح (429). استنى شوية. ${detail.slice(0, 160)}`);
  return new ClinicChatError("provider", `خطأ من الموديل ${status}. ${detail.slice(0, 200)}`);
}

async function completeOnce(apiKey, model, messages, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.firstTokenTimeoutMs ?? 90000);
  try {
    const res = await fetch(`${BASE}/chat/completions`, {
      method: "POST",
      headers: headers(apiKey),
      body: body(model, messages, options, false),
      signal: controller.signal,
    });
    if (!res.ok) throw errorFromResponse(res.status, await res.text().catch(() => ""));
    const json = await res.json();
    const text = (json.choices?.[0]?.message?.content ?? "").trim();
    if (!text) throw new ClinicChatError("empty", "الموديل رجع رد فاضي.");
    return text;
  } catch (err) {
    if (err instanceof ClinicChatError) throw err;
    if (err?.name === "AbortError") throw new ClinicChatError("timeout", "الموديل اتأخر في الرد.");
    throw new ClinicChatError("provider", err?.message || "الطلب فشل.");
  } finally {
    clearTimeout(timer);
  }
}

async function streamCompletion(apiKey, model, messages, onDelta, options = {}) {
  const controller = new AbortController();
  let timedOut = false;
  let firstTimer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, options.firstTokenTimeoutMs ?? 25000);
  const hardTimer = setTimeout(() => controller.abort(), 180000);

  let text = "";
  try {
    const res = await fetch(`${BASE}/chat/completions`, {
      method: "POST",
      headers: { ...headers(apiKey), accept: "text/event-stream" },
      body: body(model, messages, options, true),
      signal: controller.signal,
    });
    if (!res.ok || !res.body) throw errorFromResponse(res.status, await res.text().catch(() => ""));

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const payload = trimmed.slice(5).trim();
        if (!payload || payload === "[DONE]") continue;
        let parsed;
        try {
          parsed = JSON.parse(payload);
        } catch {
          continue;
        }
        if (parsed.error) throw new ClinicChatError("provider", JSON.stringify(parsed.error).slice(0, 200));
        const delta = parsed.choices?.[0]?.delta?.content;
        if (delta) {
          if (firstTimer) {
            clearTimeout(firstTimer);
            firstTimer = undefined;
          }
          text += delta;
          onDelta(delta);
        }
      }
    }
    if (!text.trim()) throw new ClinicChatError("empty", "الموديل رجع رد فاضي.");
    return text;
  } catch (err) {
    if (err instanceof ClinicChatError) throw err;
    if (err?.name === "AbortError")
      throw new ClinicChatError(
        "timeout",
        timedOut ? "الموديل مبداش يرد في الوقت المتوقع." : "الطلب اتأخر أوي واتقفل.",
      );
    throw new ClinicChatError("provider", err?.message || "الطلب فشل.");
  } finally {
    if (firstTimer) clearTimeout(firstTimer);
    clearTimeout(hardTimer);
  }
}

function attachmentBlock(attachments) {
  if (!attachments.length) return "";
  const lines = ["\n\n### ملفات الطالب المرفوعة في الرسالة دي"];
  for (const file of attachments) {
    const text = (file.reading || file.text || "").trim();
    if (!text) continue;
    lines.push(`\n[${file.kind}] ${file.filename}:\n${text.slice(0, 3000)}`);
  }
  return lines.length > 1 ? lines.join("\n") : "";
}

async function readImages(apiKey, attachments, send) {
  const out = [];
  for (const file of attachments) {
    const images = (file.images ?? []).slice(0, MAX_IMAGES_PER_ATTACHMENT);
    if (file.reading || !images.length) {
      out.push(file);
      continue;
    }
    send({ type: "status", stage: "reading", filename: file.filename });
    const messages = [
      { role: "system", content: visionPrompt() },
      {
        role: "user",
        content: [
          { type: "text", text: `نوع المستند: ${file.kind} · ${file.filename}` },
          ...images.map((url) => ({ type: "image_url", image_url: { url } })),
        ],
      },
    ];
    let reading = "";
    try {
      reading = await completeOnce(apiKey, VISION_MODEL, messages, { maxTokens: 1200, temperature: 0.1 });
    } catch (err) {
      reading = `مقدرتش أقرا الصورة دي أوتوماتيك (${err?.message || "خطأ"}). اطلب من الطالب يكتب أهم الأرقام اللي فيها.`;
    }
    if (reading) send({ type: "reading", id: file.id, text: reading });
    out.push({ ...file, reading });
  }
  return out;
}

/** One turn: read any unread images once, then stream the answer. */
export async function runClinicChat(request, send) {
  const { apiKey, message, history, case: kase, attachments = [] } = request;
  const text = (message ?? "").trim();
  if (!apiKey) throw new ClinicChatError("config", "محتاج تحط مفتاح Alibaba من زرار «المفتاح» فوق.");
  if (!text) throw new ClinicChatError("invalid_input", "اكتب سؤالك الأول.");
  if (text.length > MAX_MESSAGE_CHARS) throw new ClinicChatError("invalid_input", "الرسالة طويلة أوي. اختصرها.");
  if (!kase?.diagnosisId) throw new ClinicChatError("invalid_input", "اختار التشخيص الأول.");

  const context = buildClinicContext(kase);
  const readAttachments = await readImages(apiKey, attachments, send);

  const messages = [
    { role: "system", content: systemPrompt() },
    { role: "system", content: caseBlock(context) },
  ];
  const turns = (history ?? []).slice(-MAX_HISTORY_TURNS);
  for (const turn of turns) {
    const content = (turn.content ?? "").trim();
    if (!content) continue;
    messages.push({ role: turn.role, content: content.slice(0, 2500) });
  }
  messages.push({ role: "user", content: `${text}${attachmentBlock(readAttachments)}` });

  send({ type: "status", stage: "thinking" });
  let started = false;
  const answer = await streamCompletion(
    apiKey,
    TEXT_MODEL,
    messages,
    (delta) => {
      if (!started) {
        started = true;
        send({ type: "status", stage: "writing" });
      }
      send({ type: "delta", text: delta });
    },
    { maxTokens: turns.length >= 2 ? 1200 : 2000, temperature: 0.45 },
  );
  send({ type: "done", model: TEXT_MODEL, text: answer, attachments: readAttachments });
}
