import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '/home/yihun/Desktop/Kakeibo/node_modules/playwright/index.mjs';

const app = '/home/yihun/Desktop/mobile_apps/new_project_telegram/New_Mahlete_Tsige_Project_APP_and_API';
const outDir = '/home/yihun/Desktop/Mine/public/images/mobile/mahlete_tsige';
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

const server = spawn('python3', ['-m', 'http.server', '4525', '--bind', '127.0.0.1'], {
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

await page.goto('http://127.0.0.1:4525/', { waitUntil: 'load', timeout: 120000 });
await page.getByText('ማኅሌተ ጽጌ').first().waitFor({ timeout: 20000 });

const skip = page.getByRole('button', { name: 'ዝለል' });
if (await skip.isVisible({ timeout: 4000 }).catch(() => false)) {
  await skip.click();
} else {
  const enter = page.getByRole('button', { name: 'ወደ መተግበሪያው ግባ' });
  if (await enter.isVisible({ timeout: 2000 }).catch(() => false)) await enter.click();
}

await page.locator('nav, [aria-label="Main"], button').first().waitFor({ timeout: 20000 });
await wait(2500);

await mkdir(outDir, { recursive: true });
const shot = async (index, name) => {
  await wait(600);
  const png = path.join(outDir, `${name}.png`);
  const webp = path.join(outDir, `screen_${String(index).padStart(2, '0')}.webp`);
  await page.screenshot({ path: png, fullPage: false, animations: 'disabled' });
  await run('cwebp', ['-q', '86', '-m', '6', png, '-o', webp]);
  await run('rm', ['-f', png]);
  console.log(path.basename(webp));
};

await shot(1, 'library');

const collection = page.locator('.glass-card button').first();
await collection.waitFor({ timeout: 15000 });
await collection.click();
await wait(1200);
await shot(2, 'collection');

await page.getByRole('button', { name: 'ማስተካከያ' }).click();
await wait(800);
await shot(3, 'settings');

await browser.close();
server.kill('SIGTERM');
console.log('done');
