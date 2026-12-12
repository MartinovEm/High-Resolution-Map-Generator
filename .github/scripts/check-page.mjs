// Opens index.html in headless Chrome and fails on any JavaScript error. Only the two library CDNs may be reached:
// map tiles, elevation data, search and the visit counter are blocked, so the check loads nothing from those services.
// Every library and style sheet from the CDNs must load (a broken link would otherwise only show up on export).
// Then every Output Target is selected once, as a user would, to catch errors in switching between them.
// Chrome: the runner's google-chrome, or CHROME_PATH. Needs Node 22+ (built-in WebSocket and fetch).
import { createServer } from 'node:http';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';

const ALLOWED_HOSTS = new Set(['127.0.0.1', 'unpkg.com', 'cdnjs.cloudflare.com']);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json' };
const ANSWER_MS = 20000;   // Chrome must answer every command within this time
const wait = ms => new Promise(r => setTimeout(r, ms));
const root = process.cwd();

const server = createServer(async (req, res) => {
  try {
    const file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const pageUrl = `http://127.0.0.1:${server.address().port}/index.html`;

const errors = [], blocked = new Map(), problems = [];
const profile = await mkdtemp(path.join(tmpdir(), 'hrmg-check-'));
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(process.env.CHROME_PATH || 'google-chrome', ['--headless=new', '--disable-gpu', '--no-sandbox', '--no-first-run',
  '--no-default-browser-check', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--window-size=1366,768', 'about:blank'], { stdio: 'ignore' });
chrome.on('error', e => problems.push(`Chrome could not be started: ${e.message}`));

let ws, id = 0;
const pending = new Map();
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const i = ++id;
  const timer = setTimeout(() => {
    pending.delete(i);
    reject(Object.assign(new Error(`Chrome gave no answer to ${method} within ${ANSWER_MS / 1000} s (the page is stuck, or Chrome crashed)`), { fatal: true }));
  }, ANSWER_MS);
  pending.set(i, { resolve: v => { clearTimeout(timer); resolve(v); }, reject: e => { clearTimeout(timer); reject(e); } });
  ws.send(JSON.stringify({ id: i, method, params }));
});
const evaluate = async expression => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
};
const libraryUrls = new Map();   // requestId -> url, for the CDN requests

try {
  let targets = [];
  for (let k = 0; k < 100 && !targets.some(t => t.type === 'page') && !problems.length; k++) {
    try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { /* Chrome still starting */ }
    if (!targets.some(t => t.type === 'page')) await wait(200);
  }
  const target = targets.find(t => t.type === 'page');
  if (!target) throw new Error('Chrome did not start');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  ws.onclose = () => { for (const p of pending.values()) p.reject(Object.assign(new Error('Chrome closed the connection'), { fatal: true })); pending.clear(); };
  ws.onmessage = msg => {
    const d = JSON.parse(msg.data);
    if (d.id && pending.has(d.id)) { const p = pending.get(d.id); pending.delete(d.id); d.error ? p.reject(new Error(d.error.message)) : p.resolve(d.result); return; }
    const p = d.params || {};
    if (d.method === 'Fetch.requestPaused') {
      const host = new URL(p.request.url).hostname;
      if (ALLOWED_HOSTS.has(host)) send('Fetch.continueRequest', { requestId: p.requestId }).catch(() => {});
      else { blocked.set(host, (blocked.get(host) || 0) + 1); send('Fetch.failRequest', { requestId: p.requestId, errorReason: 'BlockedByClient' }).catch(() => {}); }
    } else if (d.method === 'Network.requestWillBeSent') {
      if (ALLOWED_HOSTS.has(new URL(p.request.url).hostname)) libraryUrls.set(p.requestId, p.request.url);
    } else if (d.method === 'Network.responseReceived') {
      if (libraryUrls.has(p.requestId) && p.response.status >= 400) problems.push(`${p.response.url} answered HTTP ${p.response.status}`);
    } else if (d.method === 'Network.loadingFailed') {
      if (libraryUrls.has(p.requestId) && !p.canceled) problems.push(`${libraryUrls.get(p.requestId)} did not load (${p.errorText})`);
    } else if (d.method === 'Runtime.exceptionThrown') {
      const e = p.exceptionDetails;
      errors.push(`${(e.exception?.description || e.text).split('\n')[0]} (${e.url || 'index.html'}, line ${e.lineNumber + 1})`);
    } else if (d.method === 'Page.javascriptDialogOpening') {
      console.log(`dialog: ${p.message}`);
      send('Page.handleJavaScriptDialog', { accept: true }).catch(() => {});
    }
  };
  await send('Network.enable');
  await send('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Page.navigate', { url: pageUrl });

  let ready = false;
  for (let k = 0; k < 60 && !ready; k++) {
    await wait(500);
    ready = await evaluate("document.readyState === 'complete' && typeof map === 'object' && typeof syncMapOptions === 'function'")
      .catch(e => { if (e.fatal) throw e; return false; });
  }
  if (!ready) problems.push('the page did not finish loading (the map or syncMapOptions is missing)');

  if (ready) {
    const info = await evaluate(`({ title: document.title, syncButton: !!document.getElementById('syncBtn'),
      targets: [...document.querySelectorAll('#targetWidget option')].map(o => o.value) })`);
    console.log(`title: ${info.title}`);
    if (!info.syncButton) problems.push('the Sync button is missing');
    if (!info.targets.length) problems.push('the Output Target list is empty');
    for (const value of [...info.targets, info.targets[0]]) {
      await evaluate(`(() => { const s = document.getElementById('targetWidget'); s.value = ${JSON.stringify(value)};
        s.dispatchEvent(new Event('change')); return true; })()`);
      await wait(800);
      console.log(`target selected: ${value}`);
    }
    await wait(1000);
  }
} catch (e) {
  problems.push(e.message);
} finally {
  try { ws && ws.close(); } catch { /* already closed */ }
  chrome.kill();
  server.close();
  await wait(1000);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}

if (blocked.size) console.log(`blocked on purpose: ${[...blocked].map(([h, n]) => `${h} (${n})`).join(', ')}`);
for (const e of errors) console.log(`::error::JavaScript error: ${e}`);
for (const p of problems) console.log(`::error::${p}`);
console.log(`${errors.length} JavaScript error(s), ${problems.length} other problem(s)`);
process.exit(errors.length || problems.length ? 1 : 0);
