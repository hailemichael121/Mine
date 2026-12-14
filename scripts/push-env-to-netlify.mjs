#!/usr/bin/env node
/**
 * Push contact-form env vars from a local file to your Netlify site (no UI).
 *
 *   NETLIFY_AUTH_TOKEN=nfp_... NETLIFY_SITE_ID=xxxxxxxx pnpm run netlify:env:push
 *
 * Optional:
 *   --env-file=.env.local   (default)
 *   --deploy                trigger a production deploy after upload
 *
 * Netlify token: https://app.netlify.com/user/applications#personal-access-tokens
 * Site ID: Site configuration → General → Site details → Site ID
 */

import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const ALLOWED_KEYS = [
  "TELEGRAM_BOT_TOKEN",
  "TELEGRAM_CHAT_ID",
  "TELEGRAM_TOPIC_ID",
  "PORTFOLIO_URL",
];
const REQUIRED_KEYS = ["TELEGRAM_BOT_TOKEN", "TELEGRAM_CHAT_ID"];
const SECRET_KEY_RE = /(TOKEN|SECRET|PASSWORD|PRIVATE|KEY)/i;
function parseArgs(argv) {
  let envFile = resolve(ROOT, ".env.local");
  let deploy = false;
  for (const arg of argv) {
    if (arg === "--" || arg === "") continue;
    if (arg === "--deploy") deploy = true;
    else if (arg.startsWith("--env-file=")) {
      envFile = resolve(ROOT, arg.slice("--env-file=".length));
    }
  }
  return { envFile, deploy };
}

function parseEnvFile(filePath) {
  if (!existsSync(filePath)) {
    throw new Error(`Env file not found: ${filePath}`);
  }
  const vars = {};
  for (const line of readFileSync(filePath, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq < 1) continue;
    const key = t.slice(0, eq).trim();
    let value = t.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (ALLOWED_KEYS.includes(key) && value) vars[key] = value;
  }
  return vars;
}

function siteQuery(siteId) {
  return `site_id=${encodeURIComponent(siteId)}`;
}

async function netlifyRequest(token, path, options = {}) {
  const res = await fetch(`https://api.netlify.com/api/v1${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(options.headers || {}),
    },
  });
  const raw = await res.text();
  let data = null;
  try {
    data = raw ? JSON.parse(raw) : null;
  } catch {
    data = raw;
  }
  if (!res.ok) {
    const detail =
      data && typeof data === "object" && (data.message || data.error)
        ? data.message || data.error
        : raw || res.statusText;
    throw new Error(`Netlify API ${res.status} ${path}: ${detail}`);
  }
  return data;
}

async function listSiteEnvVars(token, accountId, siteId) {
  const data = await netlifyRequest(
    token,
    `/accounts/${accountId}/env?${siteQuery(siteId)}`,
  );
  return Array.isArray(data) ? data : [];
}

const DEPLOY_CONTEXTS = [
  "production",
  "deploy-preview",
  "branch-deploy",
  "dev",
];

/** PATCH cannot use `context: all`; secrets cannot use it on create either. */
function buildEnvValues(value) {
  return DEPLOY_CONTEXTS.map((context) => ({ context, value }));
}

function buildEnvVarPayload(key, value) {
  const isSecret = SECRET_KEY_RE.test(key);
  // Omit `scopes` — granular scopes (functions/runtime) require a Pro plan.
  return {
    key,
    is_secret: isSecret,
    values: buildEnvValues(value),
  };
}

async function createEnvVar(token, accountId, siteId, key, value) {
  const entry = buildEnvVarPayload(key, value);
  // API expects a JSON **array** as the body (Swagger param name: env_vars).
  await netlifyRequest(
    token,
    `/accounts/${accountId}/env?${siteQuery(siteId)}`,
    {
      method: "POST",
      body: JSON.stringify([entry]),
    },
  );
  console.log(`✓ Created ${key}${entry.is_secret ? " (secret)" : ""}`);
}

/** PATCH value per context — PUT resets scopes and breaks secrets on free plans. */
async function updateEnvVar(token, accountId, siteId, key, value) {
  const entry = buildEnvVarPayload(key, value);
  const encodedKey = encodeURIComponent(key);

  for (const { context, value: ctxValue } of entry.values) {
    await netlifyRequest(
      token,
      `/accounts/${accountId}/env/${encodedKey}?${siteQuery(siteId)}`,
      {
        method: "PATCH",
        body: JSON.stringify({ context, value: ctxValue }),
      },
    );
  }

  console.log(`✓ Updated ${key}${entry.is_secret ? " (secret)" : ""}`);
}

async function upsertEnvVar(token, accountId, siteId, existing, key, value) {
  const hasKey = existing.some((row) => row.key === key);
  if (hasKey) {
    await updateEnvVar(token, accountId, siteId, key, value);
  } else {
    try {
      await createEnvVar(token, accountId, siteId, key, value);
    } catch (err) {
      const msg = String(err.message || err);
      if (
        msg.includes("409") ||
        msg.toLowerCase().includes("already") ||
        msg.includes("422")
      ) {
        await updateEnvVar(token, accountId, siteId, key, value);
        return;
      }
      throw err;
    }
  }
}

async function triggerProductionDeploy(token, siteId) {
  const site = await netlifyRequest(token, `/sites/${siteId}`);
  const deploy = await netlifyRequest(token, `/sites/${siteId}/deploys`, {
    method: "POST",
    body: JSON.stringify({
      clear_cache: true,
    }),
  });
  console.log(
    `\nDeploy started: ${deploy.deploy_ssl_url || deploy.ssl_url || site.ssl_url || "(check Netlify)"}`,
  );
  if (deploy.id) console.log(`Deploy id: ${deploy.id}`);
}

async function main() {
  const { envFile, deploy } = parseArgs(process.argv.slice(2));

  const token =
    process.env.NETLIFY_AUTH_TOKEN?.trim() ||
    process.env.NETLIFY_TOKEN?.trim();
  const siteId = process.env.NETLIFY_SITE_ID?.trim();

  if (!token) {
    console.error(
      "Missing NETLIFY_AUTH_TOKEN.\nCreate one: https://app.netlify.com/user/applications#personal-access-tokens",
    );
    process.exit(1);
  }
  if (!siteId) {
    console.error(
      "Missing NETLIFY_SITE_ID.\nNetlify → your site → Site configuration → General → Site details → Site ID",
    );
    process.exit(1);
  }

  const vars = parseEnvFile(envFile);
  for (const required of REQUIRED_KEYS) {
    if (!vars[required]) {
      console.error(
        `Missing ${required} in ${envFile} (allowed keys: ${ALLOWED_KEYS.join(", ")})`,
      );
      process.exit(1);
    }
  }

  const site = await netlifyRequest(token, `/sites/${siteId}`);
  const accountId = site.account_id;
  if (!accountId) {
    throw new Error("Could not read account_id from site — check NETLIFY_SITE_ID");
  }

  console.log(
    `Site: ${site.name || siteId} → pushing ${Object.keys(vars).length} variable(s) from ${envFile}\n`,
  );

  let existing = await listSiteEnvVars(token, accountId, siteId);
  for (const key of ALLOWED_KEYS) {
    if (vars[key]) {
      await upsertEnvVar(token, accountId, siteId, existing, key, vars[key]);
      existing = await listSiteEnvVars(token, accountId, siteId);
    }
  }

  console.log("\nDone. Functions use these on the next production deploy.");

  if (deploy) {
    await triggerProductionDeploy(token, siteId);
  } else {
    console.log(
      "Tip: redeploy with  pnpm run netlify:env:push -- --deploy  (or push to Git if auto-deploy is on).",
    );
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});