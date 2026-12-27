// 음성 인식이 없는 인터넷 창(삼성 인터넷 등)에서 쓰는 받아쓰기. 앱의 InnerEar와 같은 방법이다
window.WebEar = (() => {
  const R = 16000, can = !(window.claude && window.claude.use) && !window.NativeApp && !!(window.isSecureContext && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.AudioWorkletNode && window.WebAssembly);
  const mk = role => { const w = new Worker('webear_w.js'), m = new Map(); let n = 0; w.onmessage = ({ data: d }) => { if (d.got) { got += d.got; return; } const p = m.get(d.n); m.delete(d.n); if (p) d.bad ? p[1](new Error(d.bad)) : p[0](d); }; w.onerror = () => { m.forEach(p => p[1](new Error('worker'))); m.clear(); }; const go = (f, o) => new Promise((a, b) => { m.set(++n, [a, b]); w.postMessage({ n, f, ...o }, o && o.x ? [o.x.buffer] : []); }); go.up = go('open', { role }); return go; };
  let got = 0, ready = false, V = null, A = null, up = null, ctx = null, keep = null, L = null; const IOS = /iPhone|iPad/.test(navigator.userAgent);
  const warm = () => up = up || (async () => { V = mk('vad'); A = mk('asr'); await Promise.all([V.up, A.up]); return ready = true; })().catch(e => { up = null; throw e; });
  const mic = async () => { if (keep && keep.active) return keep; const s = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: false, noiseSuppression: true, autoGainControl: true } }); if (IOS) keep = s; return s; };
  const sound = async () => { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); const src = 'registerProcessor("cap",class extends AudioWorkletProcessor{process(i){if(i[0][0])this.port.postMessage(i[0][0].slice());return true}})'; await ctx.audioWorklet.addModule(URL.createObjectURL(new Blob([src], { type: 'text/javascript' }))); } if (ctx.state !== 'running') await Promise.race([ctx.resume(), new Promise(r => setTimeout(r, 800))]); return ctx; };
  const read = async (all, a, b) => { if (b - a < R / 5) return ''; let top = 0; for (let i = a; i < b; i++) top = Math.max(top, Math.abs(all[i])); const g = top > .001 ? Math.min(20, .7 / top) : 1, y = new Float32Array(b - a + R / 5); for (let i = a; i < b; i++) y[i - a] = all[i] * g; return (await A('read', { x: y })).v; };
  const listen = o => new Promise(async (ok, no) => {
    let over = 0, stop = 0, src = null, node = null, st = null; const all = new Float32Array(R * (o.long ? 60 : 20)); let len = 0, seen = 0, done = '', cut = 0, was = '', first = -1, last = -1, loud = 0, busy = null, t0 = 0, plain = 0, floor = .02, tick = 0;
    const shut = () => { try { src && src.disconnect(); node && (node.port.onmessage = null, node.disconnect()); if (st && !IOS) st.getTracks().forEach(t => t.stop()); } catch (e) {} }, fin = (f, v) => { if (over) return; over = 1; shut(); if (L === me) L = null; f(v); };
    const me = { no: e => fin(no, e), stop: () => { stop = 1; end(); } }; if (L) L.no({ code: 'stopped' }); L = me;
    let ending = 0; const end = async () => { if (over || ending) return; ending = 1; shut(); if (first < 0) return fin(no, { code: 'empty' }); try { if (busy) await busy; const s = (done + ' ' + await read(all, cut, Math.min(len, Math.max(cut, last + R / 4)))).trim(); s ? fin(ok, was && was !== s ? [s, was] : [s]) : was ? fin(ok, [was]) : fin(no, { code: 'empty' }); } catch (e) { was ? fin(ok, [was]) : fin(no, { code: 'busy' }); } };
    try {
      const w = sound(); st = await mic(); if (over) return shut(); await w; if (!ready) { const t = setInterval(() => o.load && !over && o.load(Math.min(99, Math.round(got / 448870))), 400); try { await warm(); } finally { clearInterval(t); } o.load && !over && o.load(100); } if (over) return shut();
      V('wipe'); src = ctx.createMediaStreamSource(st); node = new AudioWorkletNode(ctx, 'cap', { numberOfOutputs: 0 }); const step = ctx.sampleRate / R; let pos = 0, sum = 0, cnt = 0;
      node.port.onmessage = ({ data }) => { for (let i = 0; i < data.length; i++) { sum += data[i]; cnt++; if (++pos >= step) { pos -= step; if (len < all.length) all[len++] = sum / cnt; sum = cnt = 0; } } while (seen + 512 <= len) { frame(seen); seen += 512; } if (len >= all.length) end(); };
      src.connect(node); o.open && o.open();
      const hush = o.long ? R * 1.9 : R * 1.1;
      const frame = async at => { const x = all.slice(at, at + 512); let e = 0; for (const v of x) e += v * v; const rms = Math.sqrt(e / 512); floor = ++tick < 4 ? Math.max(.002, Math.min(floor, rms)) : rms < floor ? floor * .7 + rms * .3 : Math.min(.03, floor * 1.004); const lim = Math.max(.008, floor * 3.5); let p = rms > lim ? 1 : 0;
        if (!plain) try { p = (await V('prob', { x })).v; } catch (e) { plain = 1; } if (over || ending) return; const to = at + 512;
        if (p > .5) { loud++; last = to; if (first < 0 && loud >= 4) { first = Math.max(0, to - 2048 - R * .3); cut = first; o.hear && o.hear(); } } else if (p < .3) loud = 0;
        if (first < 0) { if (to > R * (o.long ? 12 : 8)) fin(no, { code: 'empty' }); return; }
        if (to - last > hush) return end();
        if (!busy && Date.now() - t0 > 450 && to - cut > R / 2) { t0 = Date.now(); const close = to - last > R * .4 && to - cut > R * 6; busy = read(all, cut, to).then(s => { if (close) { done = (done + ' ' + s).trim(); cut = to; s = ''; } const t = (done + ' ' + s).trim(); if (t && !over) { was = t; o.partial && o.partial(t); } }).catch(() => {}).then(() => { busy = null; }); }
      };
    } catch (e) { fin(no, { code: /NotAllowed|Security/.test(e && e.name) ? 'not_granted' : 'busy' }); }
  });
  const ask = async () => { const w = can ? sound().catch(() => {}) : 0; try { const s = await mic(); if (!IOS) s.getTracks().forEach(t => t.stop()); await w; return true; } catch (e) { return false; } };
  return { can, get ready() { return ready; }, warm, listen, ask, read: x => read(x, 0, x.length), stop: () => L && L.stop(), cancel: () => L && L.no({ code: 'stopped' }) };
})();
