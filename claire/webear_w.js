// 인터넷 창 안에서 도는 받아쓰기 일꾼. 소리는 이 기기 밖으로 나가지 않는다
importScripts('ear/ort.wasm.min.js');
ort.env.wasm.wasmPaths = new URL('ear/', location.href).href; ort.env.wasm.numThreads = 1; ort.env.logLevel = 'error';
const T = (t, d, s) => new ort.Tensor(t, d, s), I = a => BigInt64Array.from(a, BigInt);
let enc, dec, tok, vad, h, c, chain = Promise.resolve();
const get = async n => { // 한 번 받은 것은 휴대폰에 두고 다시 받지 않는다
  let box = null; try { box = await caches.open('claire-ear-1'); const r = await box.match('ear/' + n); if (r) return new Uint8Array(await r.arrayBuffer()); } catch (e) {}
  const r = await fetch('ear/' + n); if (!r.ok) throw new Error(n + r.status); const all = [], rd = r.body.getReader(); let got = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; all.push(value); got += value.length; postMessage({ got: value.length }); } const out = new Uint8Array(got); let o = 0; for (const x of all) { out.set(x, o); o += x.length; } if (box) box.put('ear/' + n, new Response(out.slice())).catch(() => {});
  return out;
};
const open = async role => {
  if (role === 'vad') { vad = await ort.InferenceSession.create(await get('silero_vad.onnx')); wipe(); return; }
  const [a, b, t] = [await get('encoder_model.bin'), await get('decoder_model.bin'), await get('tokens.txt')]; const O = { graphOptimizationLevel: 'disabled' };
  enc = await ort.InferenceSession.create(a, O); dec = await ort.InferenceSession.create(b, O);
  tok = []; for (const l of new TextDecoder().decode(t).split('\n')) { const i = l.lastIndexOf(' '); if (i > 0) tok[+l.slice(i + 1)] = Uint8Array.from(atob(l.slice(0, i)), x => x.charCodeAt(0)); }
  await read(new Float32Array(16000));
};
const wipe = () => { h = T('float32', new Float32Array(128), [2, 1, 64]); c = T('float32', new Float32Array(128), [2, 1, 64]); };
const prob = async x => { const r = await vad.run({ x: T('float32', x, [1, 512]), h, c }); h = r.new_h; c = r.new_c; return r.prob.data[0]; };
const read = async x => {
  const e = (await enc.run({ input_values: T('float32', x, [1, x.length]), attention_mask: T('int64', new BigInt64Array(x.length).fill(1n), [1, x.length]) })).last_hidden_state;
  const n = e.dims[1], mask = T('int64', new BigInt64Array(n).fill(1n), [1, n]), kv = {}; for (const k of dec.inputNames) if (/^past/.test(k)) kv[k] = T('float32', new Float32Array(0), [1, 8, 0, 36]);
  const out = [], top = Math.min(190, Math.ceil(x.length / 16000 * 7) + 6); let id = 1;
  for (let i = 0; i < top; i++) {
    const f = { ...kv, input_ids: T('int64', I([id]), [1, 1]), encoder_hidden_states: e, encoder_attention_mask: mask }; if (dec.inputNames.includes('use_cache_branch')) f.use_cache_branch = T('bool', [i > 0], [1]);
    const r = await dec.run(f), L = r.logits.data; id = 0; for (let j = 1; j < L.length; j++) if (L[j] > L[id]) id = j;
    if (id === 2) break; out.push(id);
    for (const k in kv) if (!i || /decoder/.test(k)) kv[k] = r[k.replace('past_key_values', 'present')];
  }
  const b = []; for (const i of out) if (tok[i]) b.push(...tok[i]);
  return new TextDecoder().decode(Uint8Array.from(b)).replace(/<0x([0-9A-F]{2})>/g, '').replace(/▁/g, ' ').trim();
};
onmessage = ({ data: d }) => { chain = chain.then(async () => { try {
  const t = performance.now(); let v = 1; if (d.f === 'open') await open(d.role); else if (d.f === 'wipe') wipe(); else if (d.f === 'prob') v = await prob(d.x); else v = await read(d.x);
  postMessage({ n: d.n, v, ms: performance.now() - t });
} catch (e) { postMessage({ n: d.n, bad: String(e && e.message || e) }); } }); };
