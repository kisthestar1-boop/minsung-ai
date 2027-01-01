// 한 번 연 뒤에는 인터넷이 느리거나 끊겨도 바로 열린다. 새 판이 나오면 다음에 열 때 바뀐다
const V='claire-d2174cfd',S='claire-voice-1',Q='?d2174cfd';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(["./", "icon192.png", "app.webmanifest", "font.woff2", "album.js?d2174cfd", "app.js?d2174cfd", "bank.js?d2174cfd", "board.js?d2174cfd", "chat.js?d2174cfd", "drama.js?d2174cfd", "ear.js?d2174cfd", "face.js?d2174cfd", "face_emma.js?d2174cfd", "kids.js?d2174cfd", "lessons.js?d2174cfd", "live.js?d2174cfd", "match.js?d2174cfd", "moves.js?d2174cfd", "pair.js?d2174cfd", "platform.js?d2174cfd", "prompt.js?d2174cfd", "read.js?d2174cfd", "scenes.js?d2174cfd", "style.css?d2174cfd", "tutors.js?d2174cfd", "twist.js?d2174cfd", "twist2.js?d2174cfd", "vary.js?d2174cfd", "voices.js?d2174cfd", "webear.js?d2174cfd", "webear_w.js", "ear/ort.wasm.min.js", "ear/ort-wasm-simd-threaded.mjs", "ear/ort-wasm-simd-threaded.wasm"])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^claire-[0-9a-f]{8}$/.test(x)&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),b=new URL(registration.scope);if(q.method!=='GET'||u.origin!==b.origin||!u.pathname.startsWith(b.pathname)||q.headers.has('range'))return;const p=u.pathname.slice(b.pathname.length);
if(p.startsWith('v/')||p.startsWith('class/v/'))return e.respondWith(caches.open(S).then(c=>c.match(q).then(r=>r||fetch(q).then(r=>{if(r.ok)c.put(q,r.clone());return r}))));
if(/^ear\/.*(bin|onnx|txt)$/.test(p))return; // 받아쓰기 자료는 일꾼이 스스로 담아 둔다
if(p.startsWith('class/'))return; // 새 판은 늘 새로 받는다
if(q.mode==='navigate')return e.respondWith(Promise.race([fetch(q),new Promise((a,b)=>setTimeout(b,4000))]).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put('./',k))}return r}).catch(()=>caches.open(V).then(c=>c.match('./')).then(r=>r||fetch(q))));
e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
