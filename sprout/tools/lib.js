// 새싹 원정대 자동 시험 공용 도구 (Playwright)
const { chromium } = require('playwright');
const URL = process.env.SPROUT_URL || 'http://localhost:8765/sprout/index.html';
const VIEW = {
  portrait: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 },
  landscape: { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 },
  pc: { viewport: { width: 1280, height: 720 }, hasTouch: false, deviceScaleFactor: 1 },
};
async function open(kind, opt = {}) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext(Object.assign({}, VIEW[kind], opt.ctx || {}));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/favicon/.test(m.text())) errors.push('console: ' + m.text()); });
  page.on('requestfailed', r => { if (!/favicon/.test(r.url())) errors.push('reqfail: ' + r.url()); });
  page.on('response', r => { if (r.status() >= 400 && !/favicon/.test(r.url())) errors.push('http ' + r.status() + ': ' + r.url()); });
  if (opt.fresh !== false) await page.addInitScript(() => { try { if (!sessionStorage.__t) { localStorage.clear(); sessionStorage.__t = 1 } } catch (e) { } });
  await page.goto(URL + (opt.query || ''));
  await page.waitForFunction(() => window.__G && window.__G.scene === 'title', null, { timeout: 20000 });
  return { browser, page, errors };
}
// 제목 화면 → 협곡 대전 시작(코드로 바로)
async function enterLol(page) {
  await page.evaluate(() => { const G = window.__G; if (!G.ST) G.newRun('village'); G.startDuel(); });
  await page.waitForFunction(() => { const D = window.__G.DU; return D && D.mode === 'lol' && !D.wait && D.H && D.H[1].u }, null, { timeout: 40000 });
}
module.exports = { open, enterLol, URL, VIEW };
