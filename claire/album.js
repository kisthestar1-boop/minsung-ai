// 내 목소리 남기기: 같은 말을 며칠 간격으로 남겨 첫날과 지금을 나란히 듣는다. 이 기기 안(IndexedDB)에만 둔다
(function () {
  const can = !!(window.SITE && window.isSecureContext && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder && window.indexedDB);
  const open = () => new Promise((ok, no) => { const r = indexedDB.open('claire-voice', 1); r.onupgradeneeded = () => r.result.createObjectStore('v', { keyPath: 'k' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const tx = async (m, f) => { const db = await open(); try { return await new Promise((ok, no) => { const t = db.transaction('v', m), q = f(t.objectStore('v')); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error); }); } finally { db.close(); } };
  let au = null; const stop = () => { if (au) { au.pause(); URL.revokeObjectURL(au.src); au = null; } };
  window.ALBUM = { can, stop,
    list: async p => can ? (await tx('readonly', s => s.getAll()).catch(() => []) || []).filter(x => x.p === p).sort((a, b) => a.t - b.t) : [],
    // 첫 번째는 늘 남기고, 가운데가 너무 많아지면 오래된 것부터 지운다
    add: async (p, d, b, type) => { const L = await ALBUM.list(p); if (L.length > 11) await tx('readwrite', s => s.delete(L[1].k)); const same = L.slice(1).find(x => x.d === d); if (same) await tx('readwrite', s => s.delete(same.k)); const t = Date.now(); await tx('readwrite', s => s.put({ k: p + t, p, d, t, b, type })); },
    clear: async p => { for (const x of await ALBUM.list(p)) await tx('readwrite', s => s.delete(x.k)); },
    play: x => new Promise(ok => { stop(); au = new Audio(URL.createObjectURL(new Blob([x.b], { type: x.type }))); au.onended = au.onerror = au.onpause = ok; au.play().catch(ok); }),
    // 끝낼 때까지, 길어도 9초
    rec: async onStart => { const st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } }), r = new MediaRecorder(st), P = []; let end; const done = new Promise((ok, no) => { r.ondataavailable = e => e.data.size && P.push(e.data); r.onstop = async () => { clearTimeout(end); st.getTracks().forEach(t => t.stop()); const b = new Blob(P, { type: r.mimeType || 'audio/webm' }); ok({ b: await b.arrayBuffer(), type: b.type }); }; r.onerror = () => { st.getTracks().forEach(t => t.stop()); no({ code: 'rec' }); }; }); r.start(); onStart(() => r.state !== 'inactive' && r.stop()); end = setTimeout(() => r.state !== 'inactive' && r.stop(), 9000); return done; } };
})();
