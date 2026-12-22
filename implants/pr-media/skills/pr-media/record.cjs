'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { spawnSync } = require('node:child_process');

const MOVE_MS = 600, PAUSE_MS = 250, RING_MS = 600, KEY_MS = 800, HOLD_MS = 1300, FPS = 10, MAX_WIDTH = 1200;
const POINTED = ['click', 'dblclick', 'check', 'uncheck', 'setChecked', 'selectOption', 'fill', 'pressSequentially', 'hover'];
const CURSOR_ID = 'pr-media-cursor';

function toGif(clips, gif) {
  const inputs = clips.flatMap((c) => ['-i', c]);
  const joined = clips.map((_, i) => `[${i}:v]`).join('') + `concat=n=${clips.length}:v=1:a=0`;
  const filter = `${joined},fps=${FPS},scale='min(${MAX_WIDTH},iw)':-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle`;
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...inputs, '-filter_complex', filter, gif], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('GIF を作れませんでした（ffmpeg）: ' + (r.error ? r.error.message : r.stderr.slice(0, 600)));
}

function draw({ id, x, y, effect, text, ms }) {
  let root = document.getElementById(id);
  if (!root) {
    root = document.createElement('div');
    root.id = id;
    root.setAttribute('aria-hidden', 'true');
    root.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;width:0;height:0';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    for (const [k, v] of Object.entries({ width: 34, height: 34, viewBox: '0 0 24 24' })) svg.setAttribute(k, v);
    svg.style.cssText = 'position:absolute;left:-4px;top:-3px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.45))';
    const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    for (const [k, v] of Object.entries({ d: 'M3 2l0 17 4.6-4.2 3 6.6 3-1.3-3-6.5 6.2-.4z', fill: '#111', stroke: '#fff', 'stroke-width': 1.5, 'stroke-linejoin': 'round' })) arrow.setAttribute(k, v);
    svg.append(arrow);
    root.append(svg);
    document.documentElement.append(root);
  }
  if (x !== undefined) {
    root.style.transition = `transform ${ms}ms ease-in-out`;
    root.getBoundingClientRect();
    root.style.transform = `translate(${x}px, ${y}px)`;
  }
  if (effect === 'ring') {
    const ring = document.createElement('div');
    ring.style.cssText = 'position:absolute;left:-30px;top:-30px;width:60px;height:60px;box-sizing:border-box;border-radius:50%;border:5px solid #e11d48;background:rgba(225,29,72,.25)';
    root.prepend(ring);
    ring.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(1)', opacity: 1, offset: 0.5 }, { transform: 'scale(1.15)', opacity: 0 }], { duration: 900 }).onfinish = () => ring.remove();
  }
  if (effect === 'key') {
    const key = document.createElement('div');
    key.textContent = text;
    key.setAttribute('aria-hidden', 'true');
    key.style.cssText = 'position:fixed;left:50vw;bottom:24px;z-index:2147483647;pointer-events:none;transform:translateX(-50%);padding:10px 20px;border-radius:10px;background:#111;color:#fff;font:600 24px sans-serif;white-space:nowrap';
    document.documentElement.append(key);
    key.animate([{ opacity: 1 }, { opacity: 1 }], { duration: ms }).onfinish = () => key.remove();
  }
}

function recorder(page, gif) {
  const proto = Object.getPrototypeOf(page.locator('html'));
  const originals = Object.fromEntries([...POINTED, 'press'].map((name) => [name, proto[name]]));
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'pr-media-'));
  const clips = [];
  let recording = false, last = null;

  const viewport = async () => page.viewportSize() || page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
  const show = (args) => page.evaluate(draw, { id: CURSOR_ID, ...args });
  const place = async () => {
    if (!last) { const v = await viewport(); last = { x: v.width / 2, y: v.height / 2 }; }
    await show({ ...last, ms: 0 });
  };
  const moveTo = async (locator, position) => {
    await locator.scrollIntoViewIfNeeded();
    const box = await locator.boundingBox();
    if (!box) return;
    const at = position || { x: box.width / 2, y: box.height / 2 };
    await place();
    last = { x: box.x + at.x, y: box.y + at.y };
    await show({ ...last, ms: MOVE_MS });
    await page.waitForTimeout(MOVE_MS + PAUSE_MS);
  };
  const shown = (locator) => recording && locator.page() === page;

  for (const name of POINTED) {
    proto[name] = async function (...args) {
      if (shown(this)) {
        const options = args[args.length - 1];
        await moveTo(this, options && options.position);
        if (name !== 'hover') {
          await show({ effect: 'ring' });
          await page.waitForTimeout(RING_MS);
        }
      }
      return originals[name].apply(this, args);
    };
  }
  proto.press = async function (key, ...rest) {
    if (shown(this)) {
      await show({ effect: 'key', text: key.replaceAll('Control', 'Ctrl').replaceAll('+', ' + '), ms: KEY_MS });
      await page.waitForTimeout(KEY_MS);
    }
    return originals.press.call(this, key, ...rest);
  };

  const stop = async () => {
    if (!recording) return;
    await page.waitForTimeout(HOLD_MS);
    recording = false;
    await page.screencast.stop();
    await page.evaluate((id) => document.getElementById(id)?.remove(), CURSOR_ID);
  };
  return {
    async start() {
      if (recording) throw new Error('もう録画しています');
      const file = path.join(work, `clip-${clips.length + 1}.webm`);
      await page.screencast.start({ path: file, size: await viewport(), quality: 95 });
      clips.push(file);
      recording = true;
      await place();
      await page.waitForTimeout(HOLD_MS);
    },
    stop,
    async finish() {
      try {
        await stop();
        if (!clips.length) throw new Error('start() が呼ばれていません');
        fs.mkdirSync(path.dirname(path.resolve(gif)), { recursive: true });
        toGif(clips, gif);
        return gif;
      } finally {
        Object.assign(proto, originals);
        fs.rmSync(work, { recursive: true, force: true });
      }
    },
  };
}

module.exports = { recorder };
