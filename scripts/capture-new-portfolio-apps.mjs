import { spawn } from 'node:child_process';
import { copyFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '/home/yihun/Desktop/Kakeibo/node_modules/playwright/index.mjs';

const root = '/home/yihun/Desktop/Mine/public/images/mobile';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function run(cmd, args, cwd) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { cwd, stdio: 'inherit' });
    p.on('close', (c) => (c === 0 ? resolve() : reject(new Error(String(c)))));
  });
}

function cwebp(inPath, outPath) {
  return run('cwebp', ['-q', '84', '-m', '6', inPath, '-o', outPath]);
}

async function serveDir(dir, port) {
  const child = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], {
    cwd: dir,
    stdio: 'ignore',
  });
  await wait(700);
  return () => new Promise((r) => { child.on('close', r); child.kill('SIGTERM'); });
}

async function captureSet({ baseUrl, outDir, shots }) {
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch({
    executablePath: '/usr/bin/google-chrome',
    args: ['--no-sandbox'],
  });
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  let i = 0;
  for (const { url, setup, waitMs = 4000 } of shots) {
    await page.goto(`${baseUrl}${url}`, { waitUntil: 'networkidle', timeout: 120000 });
    if (setup) await setup(page);
    else await wait(waitMs);
    const png = path.join(outDir, `raw-${++i}.png`);
    await page.screenshot({ path: png, fullPage: false });
    await cwebp(png, path.join(outDir, `screen_${String(i).padStart(2, '0')}.webp`));
    console.log(path.basename(outDir), `screen_${String(i).padStart(2, '0')}.webp`);
  }
  await browser.close();
}

const skipBuild = process.argv.includes('--skip-build');

if (!skipBuild) {
  console.log('Building Replyline…');
  await run('npm', ['run', 'build'], '/home/yihun/Desktop/Replyline');
  console.log('Building Bete Enzira…');
  await run('npm', ['run', 'build'], '/home/yihun/Desktop/mobile_apps/new_project_telegram/New_Bete_Enzira_Mezmur_App');
  console.log('Building Mahlete Tsige…');
  await run('npm', ['run', 'build'], '/home/yihun/Desktop/mobile_apps/new_project_telegram/New_Mahlete_Tsige_Project_APP_and_API');
}

await copyFile('/home/yihun/Desktop/Replyline/public/favicon.png', `${root}/replyline.png`);
await copyFile('/home/yihun/Desktop/mobile_apps/blasttext/app_icon.png', `${root}/blasttext.png`);
await copyFile(
  '/home/yihun/Desktop/mobile_apps/new_project_telegram/New_Bete_Enzira_Mezmur_App/public/brand/logo.png',
  `${root}/bete_enzira.png`,
);
await copyFile(
  '/home/yihun/Desktop/mobile_apps/new_project_telegram/New_Mahlete_Tsige_Project_APP_and_API/public/icon.png',
  `${root}/mahlete_tsige.png`,
);

const stopR = await serveDir('/home/yihun/Desktop/Replyline/dist', 4520);
try {
  await captureSet({
    baseUrl: 'http://127.0.0.1:4520/',
    outDir: `${root}/replyline`,
    shots: [{ url: '/', waitMs: 5000 }, { url: '/', waitMs: 3000 }],
  });
} finally {
  await stopR();
}

const stopB = await serveDir(
  '/home/yihun/Desktop/mobile_apps/new_project_telegram/New_Bete_Enzira_Mezmur_App/dist',
  4521,
);
try {
  await captureSet({
    baseUrl: 'http://127.0.0.1:4521/',
    outDir: `${root}/bete_enzira`,
    shots: [
      { url: '/', waitMs: 4500 },
      { url: '/#/search', waitMs: 3000 },
      { url: '/#/saved', waitMs: 3000 },
      { url: '/#/settings', waitMs: 3000 },
    ],
  });
} finally {
  await stopB();
}

const stopM = await serveDir(
  '/home/yihun/Desktop/mobile_apps/new_project_telegram/New_Mahlete_Tsige_Project_APP_and_API/dist',
  4522,
);
try {
  await captureSet({
    baseUrl: 'http://127.0.0.1:4522/',
    outDir: `${root}/mahlete_tsige`,
    shots: [{ url: '/', waitMs: 5000 }, { url: '/#/library', waitMs: 3500 }, { url: '/#/settings', waitMs: 3500 }],
  });
} finally {
  await stopM();
}

const blastDir = `${root}/blasttext`;
await mkdir(blastDir, { recursive: true });
for (let n = 1; n <= 3; n++) {
  await cwebp(
    '/home/yihun/Desktop/mobile_apps/blasttext/app/src/test/screenshots/greeting.png',
    path.join(blastDir, `screen_${String(n).padStart(2, '0')}.webp`),
  );
}

console.log('Icons and captures ready.');