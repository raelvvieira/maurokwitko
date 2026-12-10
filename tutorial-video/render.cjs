// Usage:
//   node render.js snap 10 20 30      -> PNG stills in ./snaps
//   node render.js video [fps]        -> tutorial.mp4 (1920x1080)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

(async () => {
  const [mode = 'video', ...rest] = process.argv.slice(2);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'index.html'));
  await page.waitForFunction(() => window.READY === true);

  if (mode === 'snap') {
    const dir = path.join(__dirname, 'snaps');
    fs.mkdirSync(dir, { recursive: true });
    for (const s of rest) {
      await page.evaluate(t => window.renderAt(t), parseFloat(s));
      await page.screenshot({ path: path.join(dir, `t${s}.png`) });
    }
  } else {
    const fps = parseInt(rest[0] || '30', 10);
    const dur = await page.evaluate(() => window.DURATION);
    const out = path.join(__dirname, 'tutorial.mp4');
    const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out],
      { stdio: ['pipe', 'ignore', 'inherit'] });
    const total = Math.round(dur * fps);
    for (let f = 0; f < total; f++) {
      await page.evaluate(t => window.renderAt(t), f / fps);
      const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (f % 300 === 0) console.log(`frame ${f}/${total}`);
    }
    ff.stdin.end();
    await new Promise(r => ff.on('close', r));
    console.log('done ->', out);
  }
  await browser.close();
})();
