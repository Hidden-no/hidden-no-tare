'use strict';
const assert = require('node:assert/strict'), path = require('node:path'), { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const [skill, out] = process.argv.slice(2);
const { recorder } = require(path.resolve(skill, 'record.cjs'));

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 900, height: 500 } });
    await page.goto(pathToFileURL(path.join(__dirname, 'page.html')).href);
    const click = page.locator('html').click;
    const cursors = () => page.locator('#pr-media-cursor').count();
    const rec = recorder(page, path.join(out, 'flow.gif'));
    await rec.start();
    assert.equal(await cursors(), 1);
    await page.getByLabel('名前').fill('みほん');
    await page.getByLabel('名前').press('Control+A');
    await rec.stop();
    assert.equal(await cursors(), 0);
    await rec.start();
    await page.getByRole('button', { name: '保存' }).click();
    await rec.finish();
    assert.equal(await cursors(), 0);
    assert.equal(page.locator('html').click, click);
    assert.equal(await page.getByRole('status').textContent(), 'みほん を保存しました');
    await page.screenshot({ path: path.join(out, 'after.png') });
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
