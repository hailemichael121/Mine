import { buildTelegramContactPayload } from "./telegramFormat.mjs";
import { parseReach } from "./parseReach.mjs";

const NAME_RE = /^[a-zA-Z\s]{3,}$/;

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
    body: JSON.stringify(body),
  };
}

function validatePayload(body) {
  const name = String(body?.name ?? "").trim();
  const reach = String(
    body?.reach ?? body?.email ?? "",
  ).trim();
  const subject = String(body?.subject ?? "").trim();
  const message = String(body?.message ?? "").trim();
  const hp = String(body?._hp ?? "").trim();

  if (hp) {
    return { ok: true, spam: true };
  }

  const errors = {};
  if (!NAME_RE.test(name)) {
    errors.name = "Invalid name.";
  }
  const reachParsed = parseReach(reach);
  if (!reachParsed.ok) {
    errors.reach = "Invalid reach.";
  }
  if (subject.length < 8) {
    errors.subject = "Subject too short.";
  }
  if (message.length < 15) {
    errors.message = "Message too short.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const meta = body?.meta && typeof body.meta === "object" ? body.meta : {};

  return { ok: true, data: { name, reach, subject, message, meta } };
}

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
      body: "",
    };
  }

  if (event.httpMethod !== "POST") {
    return json(405, { error: "Method not allowed" });
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { error: "Invalid JSON" });
  }

  const validated = validatePayload(body);
  if (validated.spam) {
    return json(200, { ok: true });
  }
  if (!validated.ok) {
    return json(400, { error: "Validation failed", fields: validated.errors });
  }

  const { name, reach, subject, message, meta } = validated.data;
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  const topicId = process.env.TELEGRAM_TOPIC_ID?.trim();

  if (!botToken || !chatId) {
    console.error("contact: missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID");
    return json(503, { error: "Contact delivery is not configured" });
  }

  const telegramBody = buildTelegramContactPayload({
    name,
    reach,
    subject,
    message,
    meta,
  });

  const messagePayload = {
    chat_id: chatId,
    ...telegramBody,
    ...(topicId ? { message_thread_id: Number(topicId) } : {}),
  };

  try {
    const tgRes = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(messagePayload),
      },
    );

    const tgBody = await tgRes.json().catch(() => ({}));
    if (!tgRes.ok || tgBody.ok === false) {
      console.error("contact: telegram error", tgRes.status, tgBody);
      return json(502, { error: "Could not deliver message" });
    }

    return json(200, { ok: true });
  } catch (err) {
    console.error("contact: fetch failed", err);
    return json(502, { error: "Could not deliver message" });
  }
}