import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

async function findChromeExecutable() {
  for (const candidate of CHROME_CANDIDATES) {
    try {
      await fs.access(candidate);
      return candidate;
    } catch {
      // Try next candidate
    }
  }
  throw new Error(
    'Chrome or Edge executable not found. Set CHROME_PATH environment variable to your Chrome/Edge binary.'
  );
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(async (req, res) => {
      try {
        const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
        const decodedPath = decodeURIComponent(reqUrl.pathname);
        const safeRelPath = path.normalize(decodedPath).replace(/^(\.\.(\/|\\|$))+/, '');
        let filePath = path.join(rootDir, safeRelPath);

        let stats;
        try {
          stats = await fs.stat(filePath);
        } catch {
          stats = null;
        }

        if (!stats || stats.isDirectory()) {
          filePath = path.join(rootDir, 'index.html');
        }

        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        const data = await fs.readFile(filePath);
        res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-cache' });
        res.end(data);
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(`Static server error: ${err.message}`);
      }
    });

    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, port });
    });
  });
}

async function waitForDevToolsTarget(debugPort, timeoutMs = 15000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
      if (res.ok) {
        const targets = await res.json();
        const pageTarget = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (pageTarget) return pageTarget.webSocketDebuggerUrl;
      }
    } catch {
      // Wait for Chrome DevTools endpoint to come up
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Timed out waiting for headless Chrome DevTools WebSocket.');
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.addEventListener('open', () => resolve());
      this.ws.addEventListener('error', (err) => reject(err));
      this.ws.addEventListener('message', (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) {
            rej(new Error(`${msg.error.code}: ${msg.error.message}`));
          } else {
            res(msg.result);
          }
        } else if (msg.method && this.listeners.has(msg.method)) {
          for (const handler of this.listeners.get(msg.method)) {
            handler(msg.params);
          }
        }
      });
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  waitForEvent(method, timeoutMs = 20000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.off(method, handler);
        reject(new Error(`Timed out waiting for CDP event: ${method}`));
      }, timeoutMs);

      const handler = (params) => {
        clearTimeout(timer);
        this.off(method, handler);
        resolve(params);
      };

      if (!this.listeners.has(method)) {
        this.listeners.set(method, new Set());
      }
      this.listeners.get(method).add(handler);
    });
  }

  off(method, handler) {
    const set = this.listeners.get(method);
    if (set) set.delete(handler);
  }

  close() {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.close();
    }
  }
}

function countPdfPages(pdfBuffer) {
  const text = pdfBuffer.toString('latin1');
  const matches = text.match(/\/Type\s*\/Page\b/g);
  return matches ? matches.length : 0;
}

function parseCliArgs() {
  const args = process.argv.slice(2);
  let screenshotDir = null;
  const idx = args.indexOf('--screenshots');
  if (idx !== -1 && args[idx + 1]) {
    screenshotDir = path.resolve(args[idx + 1]);
  }
  return { screenshotDir };
}

async function generateDeckForLanguage(cdp, baseUrl, lang, outputFile, screenshotDir) {
  const url = `${baseUrl}/deck?lang=${lang}&print=1`;
  console.log(`\n[deck:${lang}] Loading ${url}`);

  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1280,
    height: 720,
    deviceScaleFactor: 2,
    mobile: false,
  });

  const loadPromise = cdp.waitForEvent('Page.loadEventFired', 25000);
  await cdp.send('Page.navigate', { url });
  await loadPromise;

  // Wait for slides, web fonts, and every image to load & decode cleanly.
  const auditRes = await cdp.send('Runtime.evaluate', {
    awaitPromise: true,
    returnByValue: true,
    expression: `(async () => {
      const waitUntil = async (fn, ms = 12000) => {
        const start = Date.now();
        while (Date.now() - start < ms) {
          if (fn()) return true;
          await new Promise((r) => setTimeout(r, 120));
        }
        return false;
      };

      await waitUntil(() => document.querySelectorAll('.deck-slide').length === 12);
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const imgs = Array.from(document.querySelectorAll('img'));
      await Promise.all(
        imgs.map(async (img) => {
          if (!img.complete) {
            await new Promise((resolve) => {
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
            });
          }
          if (typeof img.decode === 'function') {
            try { await img.decode(); } catch {}
          }
        })
      );

      await new Promise((r) => setTimeout(r, 350));

      const slides = Array.from(document.querySelectorAll('.deck-slide')).map((el, i) => {
        const rect = el.getBoundingClientRect();
        return {
          slide: i + 1,
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          scrollWidth: el.scrollWidth,
          scrollHeight: el.scrollHeight,
          top: rect.top + window.scrollY,
          overflowX: el.scrollWidth > Math.ceil(rect.width) + 1,
          overflowY: el.scrollHeight > Math.ceil(rect.height) + 1,
        };
      });

      const brokenImages = imgs
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'));

      const loadedFonts = Array.from(document.fonts)
        .filter((f) => f.status === 'loaded')
        .map((f) => f.family);

      return {
        slideCount: slides.length,
        slides,
        brokenImages,
        loadedFonts: Array.from(new Set(loadedFonts)),
      };
    })()`,
  });

  const audit = auditRes.result.value;
  console.log(`[deck:${lang}] Slides detected: ${audit.slideCount}`);
  console.log(`[deck:${lang}] Fonts loaded: ${audit.loadedFonts.join(', ') || '(system fallback)'}`);

  if (audit.brokenImages.length > 0) {
    throw new Error(`[deck:${lang}] Broken images detected: ${audit.brokenImages.join(', ')}`);
  }

  const overflowing = audit.slides.filter((s) => s.overflowX || s.overflowY);
  if (overflowing.length > 0) {
    console.warn(`[deck:${lang}] WARNING: Slide overflow detected:`);
    for (const s of overflowing) {
      console.warn(
        `  Slide ${s.slide}: box=${s.width}x${s.height}, scroll=${s.scrollWidth}x${s.scrollHeight}`
      );
    }
  } else {
    console.log(`[deck:${lang}] Layout check: 0 overflows across all ${audit.slideCount} slides.`);
  }

  // Optional per-slide PNG captures for visual inspection
  if (screenshotDir) {
    const langShotDir = path.join(screenshotDir, lang);
    await fs.mkdir(langShotDir, { recursive: true });
    for (const slideInfo of audit.slides) {
      const shot = await cdp.send('Page.captureScreenshot', {
        format: 'png',
        fromSurface: true,
        captureBeyondViewport: true,
        clip: {
          x: 0,
          y: slideInfo.top,
          width: 1280,
          height: 720,
          scale: 1,
        },
      });
      const shotPath = path.join(
        langShotDir,
        `slide-${String(slideInfo.slide).padStart(2, '0')}.png`
      );
      await fs.writeFile(shotPath, Buffer.from(shot.data, 'base64'));
    }
    console.log(`[deck:${lang}] Saved ${audit.slides.length} slide previews to ${langShotDir}`);
  }

  // Export exact 16:9 widescreen PDF (1280x720px @ 96dpi = 13.3333in x 7.5in)
  const pdfResult = await cdp.send('Page.printToPDF', {
    landscape: false,
    displayHeaderFooter: false,
    printBackground: true,
    scale: 1,
    paperWidth: 1280 / 96,
    paperHeight: 720 / 96,
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    preferCSSPageSize: false,
  });

  const pdfBuffer = Buffer.from(pdfResult.data, 'base64');
  await fs.writeFile(outputFile, pdfBuffer);
  const pages = countPdfPages(pdfBuffer);
  const sizeKb = (pdfBuffer.length / 1024).toFixed(1);
  console.log(`[deck:${lang}] Wrote ${path.relative(ROOT_DIR, outputFile)} (${pages} pages, ${sizeKb} KB)`);

  if (pages !== 12) {
    throw new Error(`[deck:${lang}] Expected 12 PDF pages, got ${pages}.`);
  }
}

async function main() {
  const { screenshotDir } = parseCliArgs();

  try {
    await fs.access(path.join(DIST_DIR, 'index.html'));
  } catch {
    throw new Error('dist/index.html not found. Run "npm run build" before generating PDFs.');
  }

  const chromePath = await findChromeExecutable();
  const debugPort = await getFreePort();
  const userDataDir = await fs.mkdtemp(path.join(os.tmpdir(), 'portfolio-deck-chrome-'));
  const { server, port: serverPort } = await startStaticServer(DIST_DIR);
  const baseUrl = `http://127.0.0.1:${serverPort}`;

  console.log(`Serving dist/ at ${baseUrl}`);
  console.log(`Using browser: ${chromePath}`);

  const chrome = spawn(
    chromePath,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--hide-scrollbars',
      '--font-render-hinting=none',
      `--remote-debugging-port=${debugPort}`,
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  let cdp;
  try {
    const wsUrl = await waitForDevToolsTarget(debugPort);
    cdp = new CDPClient(wsUrl);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    await generateDeckForLanguage(
      cdp,
      baseUrl,
      'id',
      path.join(PUBLIC_DIR, 'Muhammad-Irfan-Setiawan-Portfolio-ID.pdf'),
      screenshotDir
    );

    await generateDeckForLanguage(
      cdp,
      baseUrl,
      'en',
      path.join(PUBLIC_DIR, 'Muhammad-Irfan-Setiawan-Portfolio-EN.pdf'),
      screenshotDir
    );

    console.log('\nAll bilingual 16:9 Portfolio Presentation PDFs generated successfully.');
  } finally {
    if (cdp) cdp.close();
    chrome.kill();
    server.close();
    await fs.rm(userDataDir, { recursive: true, force: true }).catch(() => {});
  }
}

main().catch((err) => {
  console.error('\nFailed to generate portfolio presentation PDFs:', err);
  process.exitCode = 1;
});
