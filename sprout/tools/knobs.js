// knobs: LOLT 손잡이 이름이 겹치는지 본다(브라우저 없이, 1초). 45회차에 새 손잡이 sf가 조이스틱 sf를 덮어써 이동이 멈춘 적이 있다.
// 사용: node sprout/tools/knobs.js   → 겹치는 이름이 있으면 KNOBS FAIL
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const a = src.indexOf('const LOLT=window.LOLT={'); if (a < 0) { console.log('KNOBS FAIL: LOLT 못 찾음'); process.exit(1) }
const body = src.slice(a + 24, src.indexOf('};', a));
const keys = (body.match(/(?:^|,)\s*([A-Za-z_$][\w$]*)\s*:/g) || []).map(s => s.replace(/[,\s:]/g, ''));
const seen = {}, dup = []; for (const k of keys) { if (seen[k]) dup.push(k); seen[k] = 1 }
console.log(JSON.stringify({ 손잡이수: keys.length, 겹침: dup }), dup.length ? 'KNOBS FAIL' : 'KNOBS OK');
process.exit(dup.length ? 1 : 0);
