// 선생님 얼굴: 실사 사진 9장(가상 인물)을 입 모양 기준점으로 변형·합성해 기기에서 실시간으로 그린다.
(function () {
  const W = 756, H = 1180, OFF = 200; // 기준점 좌표는 y-200 기준
  // [왼쪽 입꼬리 x, 오른쪽 입꼬리 x, 입꼬리 y, 윗입술 위, 윗입술 아래, 아랫입술 위, 아랫입술 아래, 턱끝]
  const L = {
    rest:  [307, 454, 477, 473, 485.5, 485.6, 517, 595],
    ah:    [310, 449, 482, 473, 481, 515, 544, 611],
    oh:    [314, 444, 491, 476, 488.5, 506, 538, 607],
    ee:    [307, 453, 481, 472, 480, 509, 534, 603],
    oo:    [319, 441, 493, 479, 493.5, 501.5, 535, 602],
    f:     [308, 450, 482, 473, 482, 499, 504, 599],
    eh:    [310, 451, 482, 473, 482, 504, 534, 603],
    smile: [299, 460, 467, 464, 474.5, 499, 525, 598]
  };
  // 얼굴마다 다른 값: L 입 모양 기준점, E 눈마다 [가운데 x, 반너비, 눈꼬리 높이, 눈두덩 높이, 감았을 때 바깥·안쪽 높이], I 눈동자, K 눈두덩 살빛
  const DEF = { L, E: [[296, 44, 319, 18, 326, 322], [459, 44, 319, 18, 326, 322]], I: [[296.6, 514.4], [459.4, 513.6]], K: [.68, .5, .43] };
  const CELL = { ah: 0, oh: 1, ee: 2, oo: 3, f: 4, eh: 5, smile: 6 };
  const VS = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;varying vec2 v;uniform sampler2D B,A,M,S,D;uniform vec4 crop,tint;uniform vec2 head,gz;uniform vec4 pose;uniform float rot,breath,sm,blink,brow,mixT,ca,cb;uniform vec4 I;uniform vec3 E0[2],E1[2],K;
uniform float T[8],S0[8],S1[8];
const vec2 SZ=vec2(756.,1180.);
vec3 base(vec2 p){return texture2D(B,vec2(p.x/SZ.x,p.y/SZ.y)).rgb;}
vec3 cell(float c,vec2 p){ if(c<0.)return base(p); vec2 q=clamp(p-vec2(190.,530.),vec2(1.),vec2(369.,309.)); q+=vec2(mod(c,4.)*370.,floor(c/4.+.001)*310.); return texture2D(A,q/vec2(1480.,620.)).rgb;}
vec3 lid(vec2 q){vec2 z=clamp(q-vec2(225.,240.),vec2(1.),vec2(299.,119.))+vec2(1110.,310.);return texture2D(A,z/vec2(1480.,620.)).rgb;}
float seg(float y,float a0,float a1,float b0,float b1){return b0+(y-a0)*(b1-b0)/max(a1-a0,.02);}
vec2 warp(vec2 p,float S[8]){
  float cx=(T[0]+T[1])*.5,hw=(T[1]-T[0])*.5,u=(p.x-cx)/hw,au=abs(u);
  float sc=(S[0]+S[1])*.5,sh=(S[1]-S[0])*.5;
  float k=au<1.?1.-u*u:0.;
  float side=1.-smoothstep(1.,2.1,au);
  float cv=1.-smoothstep(.75,2.5,au);
  float t0=T[2]+(T[3]-T[2])*k,t1=T[2]+(T[4]-T[2])*k,t2=T[2]+(T[5]-T[2])*k,t3=T[2]+(T[6]-T[2])*k;
  float s0=S[2]+(S[3]-S[2])*k,s1=S[2]+(S[4]-S[2])*k,s2=S[2]+(S[5]-S[2])*k,s3=S[2]+(S[6]-S[2])*k;
  float t4=T[7]-(1.-cv)*30.,s4=S[7]-(1.-cv)*30.; s4=mix(t4,s4,cv);
  float y=p.y,r;
  if(y<430.)r=y; else if(y<t0)r=seg(y,430.,t0,430.,s0); else if(y<t1)r=seg(y,t0,t1,s0,s1); else if(y<t2)r=seg(y,t1,t2,s1,s2);
  else if(y<t3)r=seg(y,t2,t3,s2,s3); else if(y<t4)r=seg(y,t3,t4,s3,s4); else if(y<660.)r=seg(y,t4,660.,s4,660.); else r=y;
  r=mix(y,r,max(side,smoothstep(520.,560.,y)*cv));
  float vy=smoothstep(425.,470.,y)*(1.-smoothstep(530.,590.,y));
  float x=au<1.?sc+u*sh:p.x+(sc+sign(u)*sh-(cx+sign(u)*hw))*side;
  return vec2(mix(p.x,x,vy),r);
}
float gap(vec2 p){ // 지금 입술 사이에 있는 점이면 1
  float cx=(T[0]+T[1])*.5,hw=(T[1]-T[0])*.5,u=(p.x-cx)/hw; float k=abs(u)<1.?1.-u*u:0.;
  float a=T[2]+(T[4]-T[2])*k,b=T[2]+(T[5]-T[2])*k; return smoothstep(-1.5,1.,p.y-a)*(1.-smoothstep(-1.,1.5,p.y-b))*smoothstep(0.,.12,k);}
void main(){
  vec2 p=vec2(crop.x+v.x*crop.z,crop.y+(1.-v.y)*crop.w);
  vec2 c=vec2(378.,640.),p0=p;
  vec2 x0=p; float body=smoothstep(790.,960.,p.y); // 깊이 지도로 고개를 돌린다: 코는 많이, 귀는 조금, 배경과 어깨는 가만히
  for(int i=0;i<3;i++){vec2 g=texture2D(D,p/SZ).rg; vec2 d=p-vec2(378.,850.); p=x0-pose.xy*g.r-(vec2(-d.y,d.x)*pose.z+vec2(pose.w,0.))*g.g;}
  p.y+=body*breath;
  vec2 k0=(p-vec2(I.x-4.,I.y+92.))/vec2(64.,58.),k1=(p-vec2(I.z+4.,I.w+92.))/vec2(64.,58.); p.y+=sm*6.*(1.-smoothstep(0.,1.,length(k0)))+sm*6.*(1.-smoothstep(0.,1.,length(k1))); // 웃으면 볼이 올라간다
  vec2 l0=(p-vec2(I.x,I.y+21.))/vec2(50.,17.),l1=(p-vec2(I.z,I.w+21.))/vec2(50.,17.); p.y+=sm*3.6*(1.-smoothstep(.1,1.,length(l0)))+sm*3.6*(1.-smoothstep(.1,1.,length(l1))); // 아래 눈꺼풀도
  vec2 br=(p-vec2(377.,452.))/vec2(150.,46.); p.y+=brow*(1.-smoothstep(.15,1.,length(br))); // 눈썹을 아주 조금 올린다
  vec2 il=abs(p-I.xy)/vec2(36.,15.),ir=abs(p-I.zw)/vec2(36.,15.); // 눈동자만 아주 조금 움직인다
  p-=gz*((1.-smoothstep(.5,1.,il.x))*(1.-smoothstep(.55,1.,il.y))+(1.-smoothstep(.5,1.,ir.x))*(1.-smoothstep(.55,1.,ir.y)));
  vec3 col=base(p);
  vec2 q=vec2(p.x,p.y-200.);
  vec2 mm=(q-vec2(378.,505.))/vec2(172.,150.); float ma=1.-smoothstep(.74,1.,length(mm));
  if(ma>0.){vec2 w0=warp(q,S0),w1=warp(q,S1); w0.y+=200.;w1.y+=200.; 
    float o0=smoothstep(1.,9.,S0[5]-S0[4]),o1=smoothstep(1.,9.,S1[5]-S1[4]); // 다문 입에는 입 안이 없으니, 벌린 쪽 사진으로만 입 안을 채운다
    float mi=mix(mixT,mixT*o1/(mixT*o1+(1.-mixT)*o0+.0005),gap(q)*max(o0,o1));
    col=mix(col,mix(cell(ca,w0),cell(cb,w1),mi),ma);}
  vec2 ee=(q-vec2(375.,308.))/vec2(142.,52.); float el=1.-smoothstep(.72,1.,length(ee));
  if(blink>.001&&el>0.){ // 눈꺼풀이 속눈썹을 달고 내려온다
    float lf=step(q.x,378.); vec3 e0=mix(E0[1],E0[0],lf),e1=mix(E1[1],E1[0],lf); float u=(q.x-e0.x)/e0.y,k=max(0.,1.-u*u),in1=smoothstep(0.,.3,k),b=blink;
    float o=e0.z-e1.x*k,c=mix(e1.y,e1.z,smoothstep(-.75,.75,mix(-u,u,lf))),l=mix(o,c,b);
    vec3 c1=lid(q),c2=lid(q+vec2(0.,c-l));
    vec3 up=mix(mix(col,c1,b),c2,smoothstep(o-11.,o-3.,q.y)*in1),dn=col*mix(vec3(1.),clamp(c2/K,.12,1.),in1*(1.-smoothstep(5.,11.,q.y-l)));
    dn=mix(dn,c1,smoothstep(.8,1.,b)); col=mix(col,mix(up,dn,smoothstep(-1.,1.,q.y-l)),el);}
  if(tint.w>.001){ // 수업 장면을 뒤에 깐다. 머리카락 끝은 제 색으로 바꿔 원래 방의 빛이 남지 않게 한다
    vec2 z=clamp(p,vec2(1.),SZ-1.); float a=texture2D(M,z/vec2(1134.,1180.)).r; vec3 f=texture2D(M,vec2(757.+min(z.x*.5,375.),min(z.y*.5,588.))/vec2(1134.,1180.)).rgb;
    vec3 g=texture2D(S,(p0+head*.7-vec2(378.,590.))/SZ*.94+.5).rgb;
    col=mix(col,mix(g,mix(f,col,smoothstep(.8,1.,a))*tint.rgb,a),tint.w);}
  gl_FragColor=vec4(col,1.);
}`;
  const shut = v => v === 'rest' || v === 'soft';
  const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

  // 쉴 때는 입을 다문 채 살짝 웃는다. 이를 계속 드러내고 있으면 멈춘 사진처럼 보인다
  const soft = m => { const a = m.L.rest; return { ...m, L: { ...m.L, soft: [a[0] - 5, a[1] + 5, a[2] - 5, a[3] + .5, a[4] + .5, a[5] + .5, a[6] - 1, a[7] - 1] } }; };
  const R = Math.random;

  class Face {
    constructor(canvas) { this.c = canvas; this.q = []; this.cur = { v: 'rest', s: 1 }; this.m = DEF; this.T = L.rest.slice(); this.from = L.rest.slice(); this.a = 'rest'; this.b = 'rest'; this.t0 = 0; this.dur = 1; this.mood = 'rest'; this.blinkAt = 1800; this.nodAt = -1e9; this.talk = 0; this.speaking = false; }
    async start(baseSrc, atlasSrc, meta, mask) {
      const [bi, ai, mi, di] = await Promise.all([load(baseSrc), load(atlasSrc), mask ? load(mask) : null, meta && meta.D ? load(meta.D) : null]); this.mk = mi; this.dp = di; this.m = soft({ ...DEF, ...meta }); this.T = this.m.L.rest.slice(); this.from = this.T.slice();
      this.img = bi; this.atl = ai;
      this.c.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; });
      this.c.addEventListener('webglcontextrestored', () => { this.lost = false; try { this.setup(); } catch (e) { console.warn('face', e.message); } });
      const ok = this.setup();
      if (!ok) return false;
      const loop = t => { this.raf = requestAnimationFrame(loop); if (document.hidden || this.lost || !this.c.clientWidth) return; if (t - (this.lt || 0) < (this.idle && !this.speaking ? 62 : 30)) return; this.lt = t; this.draw(t); };
      if (!this.manual) requestAnimationFrame(loop);
      return true;
    }
    async swap(baseSrc, atlasSrc, meta, mask) { // 다른 선생님으로 바꾼다
      const my = this.sw = (this.sw || 0) + 1, [bi, ai, mi, di] = await Promise.all([load(baseSrc), load(atlasSrc), mask ? load(mask) : null, meta && meta.D ? load(meta.D) : null]); if (my !== this.sw) return; this.mk = mi; this.dp = di;
      this.img = bi; this.atl = ai; this.m = soft({ ...DEF, ...meta }); this.T = this.m.L.rest.slice(); this.from = this.T.slice(); this.a = this.b = 'rest'; if (!this.speaking) this.calm(1);
      if (this.gl && !this.lost) this.paint(); else if (this.reflat) this.reflat();
    }
    setup() { // 앱을 오래 떠나 있으면 휴대폰이 그림판을 거둬 간다. 돌아오면 다시 만든다
            const O = { antialias: false, alpha: false, powerPreference: 'low-power' }; let gl = this.c.getContext('webgl2', O); this.mip = !!gl; gl = this.gl = gl || this.c.getContext('webgl', O);
      if (!gl) { this.flat(); return false; }
      const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
      this.tx = []; const P = this.P = gl.createProgram();
      try { gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P)); }
      catch (e) { console.warn('face', e.message); this.gl = null; this.flat(true); return false; }
      gl.useProgram(P);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(P, 'a'), 2, gl.FLOAT, false, 0, 0);
      this.paint();
      this.u = {}; for (const n of ['B', 'A', 'crop', 'head', 'gz', 'rot', 'breath', 'blink', 'brow', 'mixT', 'ca', 'cb', 'T', 'S0', 'S1', 'I', 'D', 'pose', 'sm', 'E0', 'E1', 'K', 'M', 'S', 'tint']) this.u[n] = gl.getUniformLocation(P, n);
      gl.uniform1i(this.u.B, 0); gl.uniform1i(this.u.A, 1); gl.uniform1i(this.u.M, 2); gl.uniform1i(this.u.S, 3); gl.uniform1i(this.u.D, 4);
      return true;
    }
    tex(n, im) { const gl = this.gl; if (this.tx[n]) gl.deleteTexture(this.tx[n]); gl.activeTexture(gl.TEXTURE0 + n); const t = this.tx[n] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); const mip = this.mip && n < 4; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); if (mip) gl.generateMipmap(gl.TEXTURE_2D); }
    paint() { this.tx = this.tx || []; this.tex(0, this.img); this.tex(1, this.atl); if (this.mk) this.tex(2, this.mk); if (this.dp) this.tex(4, this.dp); if (this.pic) this.tex(3, this.pic);
    }
    async setScene(src) { // 수업 장소를 뒤에 깐다. 빈 값이면 원래 방으로
      if (src === this.src) return; this.src = src; if (!src) { this.next = null; this.on = 0; return; }
      const im = await load(src).catch(() => null); if (!im || this.src !== src) return; const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data, l = (d[0] + d[1] + d[2]) / 3 || 1;
      this.next = { im, t: [0, 1, 2].map(i => (1 + Math.max(-.28, Math.min(.28, d[i] / l - 1)) * .15) * (.955 + Math.min(1, l / 170) * .06)) }; this.on = 0;
    }
    frame(cw, ch, nz) { // 얼굴을 어디까지 보일지. 멈춘 사진도 같은 자리를 보인다
      const sc = Math.max(cw / (W - 24), ch / (H - 24)) * (1 + .55 * nz), vw = cw / sc, vh = ch / sc, ey = vh < 520 ? .9 : this.eye || .47;
      return [sc, vw, vh, Math.min(H - 12 - vh, Math.max(12, vh > 260 && vh < 520 ? 762 + Math.max(0, vh - 400) * .46 - vh + 20 * nz : 610 + 90 * nz - vh * (ey + (.5 - ey) * nz)))];
    }
    flat(replace) { // WebGL이 없을 때: 멈춘 사진
      let c = this.c; if (replace) { const n = c.cloneNode(); c.replaceWith(n); this.c = c = n; }
      const x = c.getContext('2d'); const f = () => { const w = c.clientWidth, h = c.clientHeight; if (!w) return; c.width = w; c.height = h; const [k, , , cy] = this.frame(w, h, 0); x.drawImage(this.img, (w - W * k) / 2, -cy * k, W * k, H * k); }; this.reflat = f; f(); new ResizeObserver(f).observe(c);
    }
    to(v, s, dur, now) { // 지금 입 모양에서 다음 입 모양으로
      const k = this.ease(now);
      const L = this.m.L, wide = x => L[x][5] - L[x][4] > 2; // 입이 벌어져 있을 땐 다문 사진에서 출발하지 않는다
      if (k >= .5 || this.T[5] - this.T[4] > 1.5 && !wide(this.a) && wide(this.b)) this.a = this.b;
      this.from = this.T.slice(); this.b = v; this.st = s; this.t0 = now; this.dur = Math.max(45, dur);
    }
    ease(now) { const k = Math.min(1, Math.max(0, (now - this.t0) / this.dur)); return k * k * (3 - 2 * k); }
    play(events) { const now = performance.now(), ask = events.ask, hard = v => v === 'rest' || v === 'f' || v === 'oo'; { const o = []; for (const e of events) { const l = o[o.length - 1]; if (l && e.at - l.at < 78) { if (hard(e.v) && !hard(l.v)) { l.v = e.v; l.s = e.s; l.d += e.d; continue; } if (!hard(e.v)) { if (e.s > l.s && !hard(l.v)) { l.v = e.v; l.s = e.s; } l.d += e.d; continue; } } o.push({ ...e }); } events = o; events.ask = ask; } this.q = events.map(e => ({ v: e.v, s: e.s, at: now + e.at, d: e.d })); this.speaking = true; const e = events.length ? now + events[events.length - 1].at : now; this.raise = events.ask ? [e - 620, e + 260] : [now, now + 420]; }
    shift(d) { this.q.forEach(e => { e.at += d; }); if (this.raise) this.raise = this.raise.map(x => x + d); }
    hush() { const was = this.speaking; this.q = []; this.raise = null; this.speaking = false; if (was && this.mood === 'smile' && R() < .4) this.beamTo = performance.now() + 1100; this.calm(260); this.poAt = 0; }
    calm(d) { const t = performance.now(); this.to(this.mood === 'smile' ? t < (this.beamTo || 0) ? 'smile' : 'soft' : this.mood, this.mood === 'smile' && t < (this.beamTo || 0) ? .8 : 1, d, t); }
    beam(ms = 1300) { this.beamTo = performance.now() + ms; if (!this.speaking) this.calm(320); } // 반가울 때 잠깐 활짝 // 아이와 놀 때는 쉬는 얼굴도 살짝 웃는다
    setMood(m) { if (m === 'smile' && this.mood !== m) this.beamTo = performance.now() + 1500; this.mood = m; if (!this.speaking) this.calm(420); }
    focus(on) { this.near = on ? 1 : 0; } // 입 모양을 볼 때 천천히 조금 다가간다
    look(on) { this.away = on ? 1 : 0; this.gzAt = 0; } // 생각할 때는 잠깐 눈을 비낀다
    nod(k = 1) { this.nodAt = performance.now(); this.nodK = k; }
    draw(now) {
      const gl = this.gl; if (!gl) return;
      while (this.q.length && this.q[0].at <= now) { const e = this.q.shift(); if (e.s >= .85 && /^(ah|oh|eh)$/.test(e.v) && now > (this.empAt || 0) + 620) { this.empAt = now; this.empK = 1.6 + Math.random() * 2.2; } this.to(e.v, e.v === 'rest' ? 1 : e.s * .84, Math.max(70, Math.min(e.d * .92, 150)), now); } // 실제 말할 때처럼 입을 끝까지 벌리지 않는다
      const k = this.ease(now), st = this.st == null ? 1 : this.st, L = this.m.L, tgt = L[this.b];
      for (let i = 0; i < 8; i++) { const g = L.rest[i] + (tgt[i] - L.rest[i]) * st; this.T[i] = this.from[i] + (g - this.from[i]) * k; }
      if (!this.speaking && this.beamTo && now > this.beamTo) { this.beamTo = 0; this.calm(520); }
      if (now > this.blinkAt + 270) this.blinkAt = now + 1900 + R() * 3800 * (R() < .15 ? .1 : 1);
      const bt = now - this.blinkAt, q2 = x => x * x * (3 - 2 * x), bl = bt < 0 ? 0 : bt < 75 ? q2(bt / 75) : bt < 105 ? 1 : bt < 270 ? 1 - q2((bt - 105) / 165) : 0; // 감을 때는 빠르고 뜰 때는 조금 느리다
      const s = now / 1000, nt = (now - this.nodAt) / 760, nod = nt > 0 && nt < 1 ? Math.sin(nt * Math.PI * 2) * 7 * (1 - nt) + Math.sin(nt * Math.PI) * 6 : 0, rz = this.raise && now > this.raise[0] && now < this.raise[1] ? 1 : 0; this.br = (this.br || 0) + (rz - (this.br || 0)) * .16;
      // 고개: 물결처럼 흔들지 않는다. 사람처럼 한 자세로 있다가 말의 힘을 받을 때 다음 자세로 옮긴다
      const P = this.po = this.po || { x: [0, 0, 0, 0], v: [0, 0, 0, 0], t: [0, 0, 0, 0] }, sp = this.speaking;
      if (now > (this.poAt || 0)) { const z = k => (R() + R() - 1) * k; P.t = sp ? [z(13), z(8) + 1, z(.034), z(7)] : this.away ? [7, -5, .02, 3] : [z(6), z(4), z(.026), z(4)]; this.poAt = now + (sp ? 650 + R() * 1100 : 2200 + R() * 3600); if (sp && R() < .22 && this.blinkAt > now + 200) this.blinkAt = now; if (!sp && R() < .18) this.nod(.5); }
      const dt = Math.min(.05, (now - (this.pt || now)) / 1000); this.pt = now; const kk = sp ? 46 : 20, cc = sp ? 11.5 : 8; for (let i = 0; i < 4; i++) { P.v[i] += ((P.t[i] - P.x[i]) * kk - P.v[i] * cc) * dt; P.x[i] += P.v[i] * dt; }
      const et = (now - (this.empAt || -1e9)) / 380, hx = P.x[0] + .5 * Math.sin(s * .9), hy = P.x[1] + .5 * Math.sin(s * 1.3 + 2) + nod * (this.nodK || 1) + (et > 0 && et < 1 ? Math.sin(et * Math.PI) * this.empK * 1.5 : 0) - 5 * this.br, A = sp ? 1 : .35;
      const smT = (this.b === 'smile' ? 1 : this.b === 'soft' ? .35 : sp && this.mood === 'smile' ? .3 : 0); this.sm = (this.sm || 0) + (smT - (this.sm || 0)) * .09;
      if (now > (this.gzAt || 0)) { const r = Math.random, far = this.away || this.speaking && r() < .16; this.gzT = this.away ? [2.6 + r(), -1.5] : far ? [(r() < .5 ? -1 : 1) * (2 + r() * 1.4), r() - .3] : [(r() - .5) * 1.8, (r() - .5) * .8]; if (far && this.blinkAt > now && r() < .35) this.blinkAt = now; this.gzAt = now + (far && !this.away ? 380 + r() * 420 : 700 + r() * 1900); }
      this.g = this.g || [0, 0]; for (let i = 0; i < 2; i++) this.g[i] += (this.gzT[i] - this.g[i]) * .42; // 눈은 한 번에 휙, 머리가 움직여도 나를 본다
      const cw = this.c.clientWidth, ch = this.c.clientHeight, dp = cw < 260 ? 2 : Math.max(1.25, Math.min(window.devicePixelRatio || 1, 1.75)), w = Math.round(cw * dp), h = Math.round(ch * dp);
      if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; }
      gl.viewport(0, 0, w, h);
      this.nz = (this.nz || 0) + ((this.near || 0) - (this.nz || 0)) * .045; const nz = this.nz;
      const [, vw, vh, cy] = this.frame(cw, ch, nz); // 낮은 화면에서도 눈부터 턱까지 보이게
      gl.uniform4f(this.u.crop, (W - vw) / 2, cy, vw, vh);
      if (this.next && (this.bgk || 0) < .02) { this.pic = this.next.im; this.tn = this.next.t; this.next = null; this.on = 1; if (!this.lost) this.tex(3, this.pic); }
      this.bgk = Math.max(0, Math.min(1, (this.bgk || 0) + (this.on && this.mk ? .045 : -.07))); { const k1 = this.mk && this.pic ? this.bgk : 0, t = this.tn || [1, 1, 1]; gl.uniform4f(this.u.tint, ...t, k1 * k1 * (3 - 2 * k1)); }
      gl.uniform2f(this.u.head, hx, hy); gl.uniform4f(this.u.pose, hx, hy, P.x[2], P.x[3]); gl.uniform1f(this.u.sm, this.sm); gl.uniform2f(this.u.gz, this.g[0] - hx * .2, this.g[1] - hy * .1); gl.uniform1f(this.u.breath, 2 * Math.sin(s * 1.5));
      this.sq = (this.sq || 0) + ((this.br > .3 ? 0 : this.sm * .05 + Math.max(0, this.g[1]) * .04) - (this.sq || 0)) * .08; // 웃으면 눈도 살짝 웃는다
      gl.uniform1f(this.u.blink, now < (this.shut || 0) ? 1 : Math.max(bl, this.sq)); gl.uniform1f(this.u.brow, 5.5 * this.br + .8 * A * Math.sin(s * 1.13)); gl.uniform1f(this.u.mixT, this.a === this.b ? 1 : shut(this.a) ? Math.min(1, k * 1.9) : shut(this.b) ? Math.max(0, k * 1.9 - .9) : k); // 다문 입의 색이 벌린 입 안에 비치지 않게
      gl.uniform1f(this.u.ca, this.a in CELL ? CELL[this.a] : -1); gl.uniform1f(this.u.cb, this.b in CELL ? CELL[this.b] : -1);
      gl.uniform1fv(this.u.T, this.T); gl.uniform1fv(this.u.S0, L[this.a]); gl.uniform1fv(this.u.S1, L[this.b]);
      { const m = this.m, e = m.E; gl.uniform4f(this.u.I, ...m.I[0], ...m.I[1]); gl.uniform3fv(this.u.E0, [...e[0].slice(0, 3), ...e[1].slice(0, 3)]); gl.uniform3fv(this.u.E1, [...e[0].slice(3), ...e[1].slice(3)]); gl.uniform3f(this.u.K, ...m.K); }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  }

  // 영어 철자 → 입 모양 (발음 기호 사전 없이 규칙으로 추정)
  const RULES = [
    [/^(tion|sion)/, ['ee:.5', 'eh:.35', 'ee:.3']], [/^(ough|augh)/, ['oh']], [/^(igh)/, ['ah', 'ee']], [/^(eau|ew|oo|ue|ou(?=[lpt]))/, ['oo']],
    [/^(ow|ou)/, ['ah', 'oo']], [/^(oa|oe)/, ['oh', 'oo:.6']], [/^(oi|oy)/, ['oh', 'ee']], [/^(ai|ay|ei|ey)/, ['eh', 'ee:.7']], [/^(ee|ea|ie)/, ['ee']], [/^(au|aw|or)/, ['oh']],
    [/^(ar)/, ['ah', 'oo:.4']], [/^(er|ir|ur)/, ['oo:.6']], [/^(sh|ch|tch|ge|j)/, ['oo:.7']], [/^(ph|f|v)+/, ['f']], [/^th/, ['ee:.45']], [/^(wh|w|qu)/, ['oo']],
    [/^[mbp]+/, ['rest']], [/^i(?=[^aeiou\s]e\b)/, ['ah', 'ee']], [/^a(?=[^aeiou\s]e\b)/, ['eh', 'ee:.7']], [/^o(?=[^aeiou\s]e\b)/, ['oh', 'oo:.6']], [/^u(?=[^aeiou\s]e\b)/, ['oo']], [/^e(?=\b)/, []],
    [/^i\b/, ['ah', 'ee']], [/^a/, ['ah:.8']], [/^e/, ['eh:.8']], [/^i/, ['ee:.78']], [/^o\b/, ['oh', 'oo:.6']], [/^o/, ['ah:.85']], [/^u/, ['eh:.7']], [/^y/, ['ee:.7']],
    [/^[td]+/, ['eh:.24']], [/^[szxc]+/, ['ee:.36']], [/^[ln]+/, ['eh:.42']], [/^r+/, ['oo:.5']], [/^[kgh]+/, ['eh:.36']]
  ];
  const FIX = { i: ['ah', 'ee'], the: ['ee:.45', 'eh:.4'], you: ['ee:.4', 'oo'], to: ['eh:.24', 'oo:.8'], are: ['ah', 'oo:.4'], one: ['oo', 'eh', 'eh:.4'], was: ['oo', 'eh:.7', 'ee:.4'], do: ['eh:.24', 'oo'], me: ['rest', 'ee'], we: ['oo', 'ee'], he: ['eh:.4', 'ee'], she: ['oo:.7', 'ee'], be: ['rest', 'ee'], my: ['rest', 'ah', 'ee'], hi: ['ah', 'ee'], great: ['oo:.5', 'eh', 'ee:.5'], good: ['eh:.4', 'oo:.8', 'ee:.4'] };
  // 한글: 첫소리 ㅁㅂㅍㅃ은 입을 다물고, 가운뎃소리로 입 모양을 정한다
  const HM = ['ah', 'eh', 'ah', 'eh', 'eh:.8', 'eh', 'eh:.8', 'eh', 'oh', 'ah', 'eh', 'eh', 'oh', 'oo', 'eh', 'eh', 'ee', 'oo', 'ee:.5', 'ee:.6', 'ee'];
  function wordShapes(w) {
    if (/[가-힣]/.test(w)) return [...w].flatMap(c => { const n = c.charCodeAt(0) - 0xac00; if (n < 0 || n > 11171) return []; const a = Math.floor(n / 588), v = Math.floor(n % 588 / 28), z = n % 28; return [...([6, 7, 8, 17].includes(a) ? ['rest'] : []), HM[v], ...([16, 17, 26].includes(z) ? ['rest'] : [])]; });
    w = w.toLowerCase().replace(/[’']/g, ''); if (FIX[w]) return FIX[w];
    if (/^\d+$/.test(w)) return ['oo', 'eh', 'ee:.6'];
    const out = []; let i = 0;
    while (i < w.length) { const r = w.slice(i); let hit = 0; for (const [re, sh] of RULES) { const m = r.match(re); if (m && m[0].length) { out.push(...sh); i += m[0].length; hit = 1; break; } } if (!hit) i++; }
    return out.length ? out : ['eh:.5'];
  }
  const parse = x => { const [v, s] = x.split(':'); return { v, s: s ? +s : 1 }; };
  function shapeWord(w, at, ms) { const sh = wordShapes(w).map(parse), d = ms / sh.length; return sh.map((e, i) => ({ v: e.v, s: e.s, at: at + i * d, d })); }
  // 문장 전체 일정: units = 말소리 길이 단위, msPer = 단위당 ms (읽을 때마다 보정)
  function plan(text, msPer) {
    const ev = [], words = [], gaps = []; let t = 0;
    for (const mt of text.matchAll(/[A-Za-z0-9’']+|[가-힣]+|[.,!?;:]/g)) {
      const tok = mt[0]; if (!/[.,!?;:]/.test(tok)) words.push([t, mt.index]);
      if (/[.,!?;:]/.test(tok)) { ev.push({ v: 'rest', s: 1, at: t, d: 120 }); const g = (/[.!?]/.test(tok) ? 4.4 : 2.2) * msPer; gaps.push([t, t + g]); t += g; continue; }
      const n = Math.max(1.6, wordShapes(tok).length * .95 + .35), ms = n * msPer; ev.push(...shapeWord(tok, t, ms)); t += ms;
    }
    ev.push({ v: 'rest', s: 1, at: t, d: 150 }); ev.ask = /\?\s*$/.test(text); return { ev, words, gaps, units: t / msPer, ms: t };
  }
  // 녹음된 목소리에 맞추기: 소리가 나는 구간(snd: [[시작, 끝]…], ms)에 말소리 일정을 펼쳐 놓는다. amp(ms): 그때 소리 크기 0~1
  function fit(p, snd, amp, r = 1) {
    if (!snd.length) return p; const G = p.gaps.filter(g => g[1] < p.ms - 1); // 쉼표와 마침표의 쉼을 실제로 조용한 자리와 짝짓는다
    const hush = snd.slice(1).map((x, i) => [x[0] - snd[i][1], i]).sort((a, b) => b[0] - a[0]).slice(0, G.length).map(x => x[1]).sort((a, b) => a - b), ok = hush.length === G.length, cuts = ok ? hush : [];
    const end = p.gaps.length && p.gaps[p.gaps.length - 1][1] >= p.ms - 1 ? p.gaps[p.gaps.length - 1][0] : p.ms, P = ok ? [...G.map((g, i) => [i ? G[i - 1][1] : 0, g[0]]), [G.length ? G[G.length - 1][1] : 0, end]] : [[0, end]];
    const A = P.map((_, i) => snd.slice(i ? cuts[i - 1] + 1 : 0, i < cuts.length ? cuts[i] + 1 : undefined));
    const to = (t, tail) => { let k = 0; while (k < P.length - 1 && t >= P[k + 1][0]) k++; const [x0, x1] = P[k], a = A[k], S = a.reduce((n, [x, y]) => n + y - x, 0); let v = Math.max(0, Math.min(1, (t - x0) / (x1 - x0 || 1))) * S; for (const [x, y] of a) { if (v < y - x || tail && v <= y - x) return x + v; v -= y - x; } return a[a.length - 1][1]; };
    const ev = p.ev.map(e => { const at = to(e.at, e.v === 'rest'), d = Math.max(50, to(e.at + e.d, true) - at); return { v: e.v, s: e.v === 'rest' || !amp ? e.s : e.s * (.6 + .5 * amp(at + d / 2)), at: at / r, d: d / r }; });
    ev.push({ v: 'rest', s: 1, at: snd[snd.length - 1][1] / r, d: 150 }); ev.sort((a, b) => a.at - b.at); ev.ask = p.ev.ask; return { ...p, ev, words: p.words.map(([t, i]) => [to(t) / r, i]) };
  }
  Face.L = L; window.Face = Face; window.FacePlan = { plan, fit, shapeWord, wordShapes };
})();
