/**
 * Capture Capacitor app UIs at phone viewport and write WebP screenshots + icons
 * into public/images/mobile/<app>/ for the portfolio Mobile showcase.
 */
import { spawn } from 'node:child_process';
import { copyFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '/home/yihun/Desktop/Kakeibo/node_modules/playwright/index.mjs';

const root = path.resolve(fileURLToPath(import.meta.url), '..', '..');
const mobileRoot = path.join(root, 'public', 'images', 'mobile');
const chromePath = '/usr/bin/google-chrome';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function run(cmd, args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { cwd, stdio: 'inherit', shell: false });
    child.on('error', reject);
    child.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}`))));
  });
}

function cwebp(inPath, outPath, quality = 82) {
  return run('cwebp', ['-q', String(quality), '-m', '6', inPath, '-o', outPath]);
}

async function serveDir(dir, port) {
  const child = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], {
    cwd: dir,
    stdio: 'ignore',
  });
  await wait(800);
  return () =>
    new Promise((resolve) => {
      child.on('close', resolve);
      child.kill('SIGTERM');
    });
}

async function clearKakeiboIndexedDb(page, baseUrl) {
  await page.goto(baseUrl, { waitUntil: 'load', timeout: 120_000 });
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        const req = indexedDB.deleteDatabase('kakeibo');
        req.onsuccess = () => resolve();
        req.onerror = () => resolve();
        req.onblocked = () => resolve();
      }),
  );
  await page.reload({ waitUntil: 'load', timeout: 120_000 });
}

/** After Dexie has created the DB (v40+), inject demo plan, expenses, and journal rows. */
async function seedKakeiboDemoData(page) {
  await page.evaluate(async () => {
    const now = new Date();
    const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const iso = (days) => {
      const d = new Date();
      d.setDate(d.getDate() - days);
      d.setHours(12, 0, 0, 0);
      return d.toISOString();
    };
    const db = await new Promise((resolve, reject) => {
      const req = indexedDB.open('kakeibo');
      req.onerror = () => reject(req.error);
      req.onsuccess = () => resolve(req.result);
    });
    const getSettings = () =>
      new Promise((resolve, reject) => {
        const tx = db.transaction('settings', 'readonly');
        const g = tx.objectStore('settings').get('app');
        g.onsuccess = () => resolve(g.result);
        g.onerror = () => reject(g.error);
      });
    const settings = (await getSettings()) ?? { id: 'app' };
    settings.onboarded = true;
    settings.demoEnabled = true;
    settings.lockEnabled = false;
    settings.amountsHidden = false;
    settings.updatedAt = now.toISOString();

    const expenses = [
      { id: crypto.randomUUID(), amount: 860, category: 'Survival', pause: 'Needed it', date: iso(1), note: 'Groceries', createdAt: iso(1), updatedAt: iso(1), deletedAt: null, demo: true },
      { id: crypto.randomUUID(), amount: 320, category: 'Culture', pause: 'Wanted it', date: iso(3), note: 'Books', createdAt: iso(3), updatedAt: iso(3), deletedAt: null, demo: true },
      { id: crypto.randomUUID(), amount: 145, category: 'Optional', pause: 'Wanted it', date: iso(5), note: 'Coffee', createdAt: iso(5), updatedAt: iso(5), deletedAt: null, demo: true },
      { id: crypto.randomUUID(), amount: 410, category: 'Survival', pause: 'Needed it', date: iso(7), note: 'Transport', createdAt: iso(7), updatedAt: iso(7), deletedAt: null, demo: true },
      { id: crypto.randomUUID(), amount: 190, category: 'Extra', pause: 'Regret', date: iso(9), note: 'Impulse buy', createdAt: iso(9), updatedAt: iso(9), deletedAt: null, demo: true },
    ];
    const plan = {
      id: monthKey,
      income: 42000,
      fixed: 12500,
      savingsTarget: 6000,
      updatedAt: now.toISOString(),
      demo: true,
    };
    const journal = {
      id: crypto.randomUUID(),
      title: 'A calmer week',
      body: 'Noticed more pauses before small purchases. The ritual helped me name what I actually needed.',
      date: iso(2),
      mood: 'Calm',
      tags: ['pause', 'gratitude'],
      createdAt: iso(2),
      updatedAt: iso(2),
      deletedAt: null,
    };

    await new Promise((resolve, reject) => {
      const tx = db.transaction(['settings', 'expenses', 'plans', 'journals'], 'readwrite');
      tx.objectStore('settings').put(settings);
      for (const row of expenses) tx.objectStore('expenses').put(row);
      tx.objectStore('plans').put(plan);
      tx.objectStore('journals').put(journal);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  });
}

async function completeKakeiboFirstRun(page, baseUrl) {
  await clearKakeiboIndexedDb(page, baseUrl);
  await page.getByLabel('New PIN').waitFor({ state: 'visible', timeout: 60_000 });
  await page.getByLabel('New PIN').fill('1234');
  await page.getByLabel('Confirm PIN').fill('1234');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.locator('.mobile-tabs').waitFor({ state: 'visible', timeout: 60_000 });

  const onboarding = page.locator('.onboarding-card');
  if (await onboarding.isVisible({ timeout: 4000 }).catch(() => false)) {
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.locator('input[inputmode="decimal"]').first().fill('42000');
    await page.locator('.onboard-plan-fields input').nth(1).fill('12500');
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Start my month' }).click();
    await onboarding.waitFor({ state: 'detached', timeout: 30_000 });
  }

  await seedKakeiboDemoData(page);
  await page.reload({ waitUntil: 'load', timeout: 120_000 });
  await page.locator('.mobile-tabs').waitFor({ state: 'visible', timeout: 60_000 });
}

async function captureKakeiboScreens(baseUrl, outDir) {
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch({
    executablePath: chromePath,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    colorScheme: 'light',
  });
  await context.addInitScript(() => {
    localStorage.setItem('kakeibo.widgetNudgeSeen', '1');
  });
  const page = await context.newPage();

  await completeKakeiboFirstRun(page, baseUrl);

  const settle = async () => {
    await page.locator('.loading-skeleton').waitFor({ state: 'detached', timeout: 45_000 });
    await page.locator('.mobile-tabs').waitFor({ state: 'visible', timeout: 30_000 });
    const nudgeClose = page.getByRole('button', { name: 'Not now' });
    if (await nudgeClose.isVisible({ timeout: 1500 }).catch(() => false)) {
      await nudgeClose.click();
    }
    await wait(1000);
  };

  const shot = async (index, name) => {
    const png = path.join(outDir, `${name}.png`);
    const webp = path.join(outDir, `screen_${String(index).padStart(2, '0')}.webp`);
    await page.screenshot({ path: png, fullPage: false, animations: 'disabled' });
    await cwebp(png, webp, 86);
    await run('rm', ['-f', png]);
    console.log(`  ${path.relative(mobileRoot, webp)}`);
  };

  const screens = ['Home', 'Insights', 'History', 'Journal', 'Settings'];
  for (let i = 0; i < screens.length; i++) {
    const name = screens[i].toLowerCase();
    await page.goto(`${baseUrl}?screen=${screens[i]}`, { waitUntil: 'load', timeout: 120_000 });
    await settle();
    await shot(i + 1, name);
  }

  await context.close();
  await browser.close();
}

/** Just In Case: skip onboarding / notification sheet for clean portfolio shots. */
async function captureJustInCaseScreens(baseUrl, outDir) {
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch({
    executablePath: chromePath,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    permissions: ['notifications'],
    colorScheme: 'light',
  });
  await context.addInitScript(() => {
    localStorage.setItem('CapacitorStorage.onboarded', 'true');
    localStorage.setItem('CapacitorStorage.homeSwipeHintSeen', 'true');
  });
  const page = await context.newPage();

  const settleUi = async () => {
    await page.waitForSelector('.shell', { state: 'visible', timeout: 90_000 });
    const skip = page.getByRole('button', { name: 'Skip' });
    if (await skip.isVisible({ timeout: 2500 }).catch(() => false)) {
      await skip.click();
    }
    const enable = page.getByRole('button', { name: 'Enable notifications' });
    if (await enable.isVisible({ timeout: 500 }).catch(() => false)) {
      await enable.click();
    }
    await page.locator('.sheet-layer').waitFor({ state: 'hidden', timeout: 8000 }).catch(() => {});
    await wait(1200);
  };

  const shot = async (index, name) => {
    const webp = path.join(outDir, `screen_${String(index).padStart(2, '0')}.webp`);
    const png = path.join(outDir, `${name}.png`);
    await page.screenshot({ path: png, fullPage: false, animations: 'disabled' });
    await cwebp(png, webp, 86);
    await run('rm', ['-f', png]);
    console.log(`  ${path.relative(mobileRoot, webp)}`);
  };

  const detailSlug = '38-how-to-make-fire-without-matches';

  await page.goto(`${baseUrl}/#/today`, { waitUntil: 'networkidle', timeout: 120_000 });
  await settleUi();
  await shot(1, 'today');

  await page.goto(`${baseUrl}/#/library`, { waitUntil: 'networkidle', timeout: 120_000 });
  await settleUi();
  await shot(2, 'library');

  await page.goto(`${baseUrl}/#/howto/${detailSlug}`, { waitUntil: 'networkidle', timeout: 120_000 });
  await settleUi();
  await page.waitForSelector('.howto, .reader, .screen', { timeout: 30_000 }).catch(() => {});
  await wait(800);
  await shot(3, 'reader');

  await page.goto(`${baseUrl}/#/today`, { waitUntil: 'networkidle', timeout: 120_000 });
  await settleUi();
  await page.getByRole('button', { name: 'Widgets' }).click();
  await page.locator('.sheet').waitFor({ state: 'visible', timeout: 15_000 });
  await wait(1000);
  await shot(4, 'widgets');

  await context.close();
  await browser.close();
}

async function capturePages({ baseUrl, outDir, shots }) {
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch({
    executablePath: chromePath,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  for (let i = 0; i < shots.length; i++) {
    const { url, setup, name } = shots[i];
    const png = path.join(outDir, `${name}.png`);
    const webp = path.join(outDir, `screen_${String(i + 1).padStart(2, '0')}.webp`);
    await page.goto(url.startsWith('http') ? url : `${baseUrl}${url}`, { waitUntil: 'networkidle', timeout: 120_000 });
    if (setup) await setup(page);
    await wait(600);
    await page.screenshot({ path: png, fullPage: false });
    await cwebp(png, webp);
    console.log(`  ${path.relative(mobileRoot, webp)}`);
  }
  await browser.close();
  const files = (await readdir(outDir)).filter((f) => f.endsWith('.png'));
  await Promise.all(files.map((f) => run('rm', ['-f', path.join(outDir, f)])));
}

async function velumFromPortfolio() {
  const outDir = path.join(mobileRoot, 'velum');
  await mkdir(outDir, { recursive: true });
  const sources = [
    '/home/yihun/Desktop/Velum/portfolio/screen-home.png',
    '/home/yihun/Desktop/Velum/portfolio/screen-done.png',
    '/home/yihun/Desktop/Velum/portfolio/screen-assistant.png',
    '/home/yihun/Desktop/Velum/portfolio/screen-widgets.png',
  ];
  for (let i = 0; i < sources.length; i++) {
    const webp = path.join(outDir, `screen_${String(i + 1).padStart(2, '0')}.webp`);
    await cwebp(sources[i], webp);
    console.log(`  velum/screen_${String(i + 1).padStart(2, '0')}.webp`);
  }
  await copyFile('/home/yihun/Desktop/Velum/resources/icon.png', path.join(mobileRoot, 'velum.png'));
}

async function main() {
  const skipBuild = process.argv.includes('--skip-build');
  const only = process.argv.find((a) => a.startsWith('--only='))?.split('=')[1];

  if (!skipBuild) {
    if (!only || only === 'kakeibo') {
      console.log('Building Kakeibo…');
      await run('npm', ['run', 'build'], '/home/yihun/Desktop/Kakeibo');
    }
    if (!only || only === 'jic') {
      console.log('Building Just In Case…');
      await run('npm', ['run', 'build'], '/home/yihun/Desktop/worst-case-widget');
    }
  }

  const kakeiboDist = '/home/yihun/Desktop/Kakeibo/dist';
  const jicDist = '/home/yihun/Desktop/worst-case-widget/dist';

  if ((!only || only === 'velum') && !skipBuild) {
    console.log('Velum screens (from portfolio exports)…');
    await velumFromPortfolio();
  }

  if (!only || only === 'kakeibo') {
    console.log('Kakeibo screens…');
    const stopK = await serveDir(kakeiboDist, 4517);
    try {
      await captureKakeiboScreens('http://127.0.0.1:4517/', path.join(mobileRoot, 'kakeibo'));
    } finally {
      await stopK();
    }
    await copyFile(
      '/home/yihun/Desktop/Kakeibo/public/kakeibo-app-icon.png',
      path.join(mobileRoot, 'kakeibo.png'),
    );
  }

  if (!only || only === 'jic') {
    console.log('Just In Case screens…');
    const stopJ = await serveDir(jicDist, 4518);
    try {
      await captureJustInCaseScreens('http://127.0.0.1:4518/', path.join(mobileRoot, 'just_in_case'));
    } finally {
      await stopJ();
    }
    await copyFile(
      '/home/yihun/Desktop/worst-case-widget/public/img/app-icon.png',
      path.join(mobileRoot, 'just_in_case.png'),
    );
  }

  console.log('Done.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});