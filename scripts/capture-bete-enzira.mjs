import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '/home/yihun/Desktop/Kakeibo/node_modules/playwright/index.mjs';

const app = '/home/yihun/Desktop/mobile_apps/new_project_telegram/New_Bete_Enzira_Mezmur_App';
const outDir = '/home/yihun/Desktop/Mine/public/images/mobile/bete_enzira';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function run(cmd, args, cwd) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { cwd, stdio: 'inherit' });
    p.on('close', (c) => (c === 0 ? resolve() : reject(new Error(`${cmd} ${c}`))));
  });
}

if (!process.argv.includes('--skip-build')) {
  await run('npm', ['run', 'build'], app);
}

const server = spawn('python3', ['-m', 'http.server', '4523', '--bind', '127.0.0.1'], {
  cwd: path.join(app, 'dist'),
  stdio: 'ignore',
});
await wait(700);

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox'],
});
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
});

await page.goto('http://127.0.0.1:4523/', { waitUntil: 'load', timeout: 120000 });
await page.locator('.splash-screen').waitFor({ state: 'hidden', timeout: 20000 }).catch(() => {});
const update = page.getByRole('button', { name: /later|close|skip|not now|dismiss/i });
if (await update.first().isVisible({ timeout: 1500 }).catch(() => false)) {
  await update.first().click();
}

const shot = async (index, name) => {
  await wait(700);
  const png = path.join(outDir, `${name}.png`);
  const webp = path.join(outDir, `screen_${String(index).padStart(2, '0')}.webp`);
  await page.screenshot({ path: png, fullPage: false, animations: 'disabled' });
  await run('cwebp', ['-q', '86', '-m', '6', png, '-o', webp]);
  await run('rm', ['-f', png]);
  console.log(path.basename(webp));
};

await mkdir(outDir, { recursive: true });
await page.locator('.bottom-nav').waitFor({ timeout: 20000 });
await page.locator('.song-row').first().waitFor({ timeout: 20000 });
await shot(1, 'songs');

await page.locator('.song-row button').first().click();
await wait(900);
await shot(2, 'reader');

await page.locator('.bottom-nav').getByRole('button', { name: 'Search' }).click();
const search = page.locator('input').first();
await search.waitFor({ timeout: 10000 });
await search.fill('መዝ');
await wait(800);
await shot(3, 'search');

await page.locator('.bottom-nav').getByRole('button', { name: 'Settings' }).click();
await shot(4, 'settings');

await browser.close();
server.kill('SIGTERM');
console.log('done');
