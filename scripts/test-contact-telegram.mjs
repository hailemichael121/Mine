#!/usr/bin/env node
/**
 * Sends a test message using TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID from the environment.
 * Usage: node --env-file=.env.local scripts/test-contact-telegram.mjs
 */

const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

if (!botToken || !chatId) {
  console.error(
    "Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID (e.g. in .env.local).",
  );
  process.exit(1);
}

const text =
  "🧪 Portfolio contact test\n\nIf you see this, Telegram delivery is configured.";

const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    chat_id: chatId,
    text,
    disable_web_page_preview: true,
  }),
});

const data = await res.json();
if (!res.ok || data.ok === false) {
  console.error("Telegram API error:", data);
  process.exit(1);
}

console.log("OK — message sent. message_id:", data.result?.message_id);