// Render frames with the installed Chrome over the DevTools protocol (no packages needed).
// Usage: node render.mjs <outdir> "0-1111" | "5,40,90"
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [out = 'frames', spec = '0'] = process.argv.slice(2);
const list = spec.split(',').flatMap(p => {
  const [a, b = a] = p.split('-').map(Number);
  return Array.from({ length: b - a + 1 }, (_, i) => a + i);
});
mkdirSync(out, { recursive: true });

const profile = mkdtempSync(join(tmpdir(), 'emu-chrome-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-background-networking', 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });

try {
  const port = await new Promise((ok, fail) => {
    let log = '';
    chrome.stderr.on('data', d => { log += d; const m = log.match(/ws:\/\/127\.0\.0\.1:(\d+)\//); if (m) ok(m[1]); });
    chrome.on('exit', () => fail(new Error('Chrome exited: ' + log.slice(-800))));
    setTimeout(() => fail(new Error('Chrome did not start')), 30000);
  });
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(ok => ws.addEventListener('open', ok, { once: true }));
  let id = 0; const pending = new Map();
  ws.addEventListener('message', e => { const m = JSON.parse(e.data); pending.get(m.id)?.(m); pending.delete(m.id); });
  const send = (method, params) => new Promise((ok, fail) => {
    pending.set(++id, m => m.error ? fail(new Error(m.error.message)) : ok(m.result));
    ws.send(JSON.stringify({ id, method, params }));
  });
  const run = async expression => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  await send('Page.enable', {});
  await send('Page.navigate', { url: pathToFileURL(resolve(process.env.PAGE || 'web/index.html')).href });
  for (let i = 0; !(await run('typeof window.renderFrame === "function" && document.readyState === "complete"')); i++) {
    if (i > 100) throw new Error('Page did not load (script error?)');
    await new Promise(ok => setTimeout(ok, 100));
  }
  const t0 = Date.now();
  for (let n = 0; n < list.length; n++) {
    const data = await run(`renderFrame(${list[n]}); document.getElementById('c').toDataURL('image/jpeg', .95)`);
    writeFileSync(join(out, `f${String(list[n]).padStart(4, '0')}.jpg`), Buffer.from(data.split(',')[1], 'base64'));
    if (n % 100 === 99 || n === list.length - 1) console.log(`${n + 1}/${list.length} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ws.close();
} finally {
  chrome.kill();
  await new Promise(ok => chrome.exitCode !== null ? ok() : chrome.once('exit', ok));
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
