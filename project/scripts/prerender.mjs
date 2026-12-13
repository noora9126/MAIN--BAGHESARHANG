import { spawn, spawnSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const chrome = process.env.CHROME_BIN || 'google-chrome';
const baseUrl = 'http://127.0.0.1:4173';

const routes = [
  '/',
  '/rooms',
  '/rooms/double-room',
  '/rooms/traditional-room',
  '/rooms/triple-suite',
  '/rooms/family-suite',
  '/gallery',
  '/facilities',
  '/magazine',
  '/magazine/babol-travel-guide',
  '/magazine/best-time-to-visit-babol',
  '/magazine/mazandaran-local-food',
  '/magazine/family-travel-babol',
  '/magazine/nature-tourism-mazandaran',
  '/magazine/hotel-booking-tips',
  '/about',
  '/contact',
  '/rules',
  '/reserve',
];

if (!existsSync(path.join(dist, 'index.html'))) {
  throw new Error('dist/index.html not found. Run the production build first.');
}

const server = spawn(
  process.execPath,
  [path.join(root, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'],
  { cwd: root, stdio: 'ignore' }
);

async function waitForServer() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error('Vite preview server did not start.');
}

function renderWithChrome(url) {
  const result = spawnSync(
    chrome,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--hide-scrollbars',
      '--virtual-time-budget=12000',
      '--timeout=30000',
      '--dump-dom',
      url,
    ],
    { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024, timeout: 45000 }
  );

  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`Chrome failed for ${url}: ${result.stderr || result.status}`);
  }

  const html = result.stdout || '';
  if (!html.includes('<html') || !html.includes('id="root"')) {
    throw new Error(`No rendered HTML document returned for ${url}`);
  }
  if (/id="root"\s*>\s*<\/div>/.test(html)) {
    throw new Error(`React content was not rendered for ${url}`);
  }
  return html;
}

try {
  await waitForServer();

  for (const route of routes) {
    const url = new URL(route, baseUrl).toString();
    const html = renderWithChrome(url);
    const relative = route === '/' ? 'index.html' : path.join(route.slice(1), 'index.html');
    const destination = path.join(dist, relative);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, html, 'utf8');
    console.log(`Prerendered ${route} -> ${relative}`);
  }
} finally {
  server.kill('SIGTERM');
}
