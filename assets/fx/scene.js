/* 배경 3D 장면: 점 구름 하나가 구역마다 다른 모양으로 바뀐다.
   - WebGL 하나, 외부 라이브러리 없음(file:// 에서도 열리도록 모듈을 쓰지 않음)
   - 0번 모양은 "로고 자리"다. 지금은 임시 도형(운영 중인 시스템 7개를 이은 그래프)이고,
     나중에 FXScene.setLogo(점 배열) 또는 FXScene.setLogo(FXScene.pointsFromMesh(...)) 로 바꿔 끼운다.
   - 로고의 회전·확대·분해/조립은 logoPose(진행도 0~1) 한 함수에서만 정한다(모델과 분리). */
(() => {
  const canvas = document.getElementById('scene');
  if (!canvas) return;
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 700px), (pointer: coarse)').matches;
  const N = small ? 2200 : 7000;
  const DPR = Math.min(devicePixelRatio || 1, small ? 1.5 : 2);
  const SHAPES = 6; // 0 로고 자리, 1 일하는 방식, 2 회사 업무, 3 개인 프로젝트, 4 경력, 5 연락·상세

  /* ---------- 로고 자세: 진행도(첫 화면을 얼마나 지나왔는지, 0~1) → 회전·확대·조립 ---------- */
  function logoPose(p) {
    const out = Math.max(0, Math.min(1, (p - 0.45) / 0.5));
    return {
      turn: p * Math.PI * 0.9,        // 스크롤로 더 도는 양(라디안)
      tilt: p * 0.35,                 // 앞으로 기우는 양
      scale: 1 + p * 0.3,             // 조금 커지면서
      assemble: 1 - out * out * 0.85, // 첫 화면을 벗어날 때 흩어진다(1 = 다 모임)
    };
  }

  /* ---------- 모양 만들기 ---------- */
  let seed = 7;
  const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const gauss = () => { let u = 0; for (let i = 0; i < 4; i++) u += rnd(); return (u - 2) / 1.15; };
  const sphere = (i, n, r) => { const y = 1 - (2 * (i + 0.5)) / n, k = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * k * r, y * r, Math.sin(a) * k * r]; };
  const HUBS = Array.from({ length: 7 }, (_, i) => sphere(i, 7, 0.95));
  const EDGES = [];
  HUBS.forEach((h, i) => {
    HUBS.map((g, j) => [j, Math.hypot(h[0] - g[0], h[1] - g[1], h[2] - g[2])]).filter(([j]) => j !== i)
      .sort((a, b) => a[1] - b[1]).slice(0, 2).forEach(([j]) => { if (!EDGES.some(e => (e[0] === j && e[1] === i))) EDGES.push([i, j]); });
  });

  // 임시 로고: 시스템 7개(점 뭉치) + 연결선 위의 점 + 바깥 껍질. 뭉치 번호는 첫 화면 "지금 운영 중인 것" 순서
  function placeholderLogo(cluster) {
    const P = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = rnd(); let p;
      if (r < 0.4) { const h = HUBS[i % 7]; cluster[i] = i % 7; p = [h[0] + gauss() * 0.11, h[1] + gauss() * 0.11, h[2] + gauss() * 0.11]; }
      else if (r < 0.62) { const e = EDGES[i % EDGES.length], a = HUBS[e[0]], b = HUBS[e[1]], t = rnd(); p = [a[0] + (b[0] - a[0]) * t + gauss() * 0.012, a[1] + (b[1] - a[1]) * t + gauss() * 0.012, a[2] + (b[2] - a[2]) * t + gauss() * 0.012]; }
      else { p = sphere(i, N, 1.32 + gauss() * 0.03); }
      P.set(p, i * 3);
    }
    return P;
  }
  function make(fn) { const P = new Float32Array(N * 3); for (let i = 0; i < N; i++) P.set(fn(i), i * 3); return P; }
  const lattice = () => make(() => {
    const g = [-0.85, -0.425, 0, 0.425, 0.85], ax = Math.floor(rnd() * 3), t = rnd() * 1.7 - 0.85;
    const a = g[Math.floor(rnd() * 5)], b = rnd() < 0.5 ? (rnd() < 0.5 ? -0.85 : 0.85) : g[Math.floor(rnd() * 5)];
    const p = ax === 0 ? [t, a, b] : ax === 1 ? [a, t, b] : [a, b, t];
    if (rnd() < 0.5) [p[1], p[2]] = [p[2], p[1]];
    return p;
  });
  const helix = () => make(i => {
    const t = rnd(), y = (t - 0.5) * 2.7;
    if (rnd() < 0.24) { const k = Math.floor(t * 18) / 18, s = Math.floor(rnd() * 3), u = rnd(), a1 = k * 4 * Math.PI + s * 2.094, a2 = a1 + 2.094; return [0.62 * (Math.cos(a1) * (1 - u) + Math.cos(a2) * u), (k - 0.5) * 2.7, 0.62 * (Math.sin(a1) * (1 - u) + Math.sin(a2) * u)]; }
    const a = t * 4 * Math.PI + (i % 3) * 2.094;
    return [Math.cos(a) * 0.62 + gauss() * 0.03, y, Math.sin(a) * 0.62 + gauss() * 0.03];
  });
  const knot = () => make(() => {
    const t = rnd() * Math.PI * 2, r = 2 + Math.cos(3 * t), s = 0.36;
    const c = [r * Math.cos(2 * t) * s, r * Math.sin(2 * t) * s, Math.sin(3 * t) * s * 1.2];
    return [c[0] + gauss() * 0.06, c[1] + gauss() * 0.06, c[2] + gauss() * 0.06];
  });
  const ribbon = () => make(() => {
    const u = rnd() * 2 - 1, v = rnd() * 2 - 1;
    return [u * 2.1, Math.sin(u * 3 + v * 0.8) * 0.32 + v * 0.1, v * 0.5];
  });
  const galaxy = () => make(i => {
    const r = Math.pow(rnd(), 0.7) * 1.45, a = r * 3.4 + (i % 3) * 2.094 + gauss() * 0.22;
    return [Math.cos(a) * r, gauss() * 0.05 * (1.6 - r), Math.sin(a) * r];
  });

  /* ---------- WebGL ---------- */
  const COMMON = `
    uniform vec2 uRot; uniform vec2 uOff; uniform float uScale; uniform float uAspect;
    vec4 place(vec3 p) {
      float cy = cos(uRot.y), sy = sin(uRot.y), cx = cos(uRot.x), sx = sin(uRot.x);
      p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z);
      p = vec3(p.x, cx * p.y - sx * p.z, sx * p.y + cx * p.z);
      p *= uScale;
      float w = 4.2 - p.z;
      vec4 c = vec4(p.x * 2.75 / uAspect, p.y * 2.75, 0.0, w);
      c.xy += uOff * w;
      return c;
    }`;
  const VS = `
    attribute vec3 a0, a1, a2, a3, a4, a5; attribute vec4 aR;
    uniform float uStage, uTime, uAsm, uSize, uDpr, uHub, uHubK, uMouseK; uniform vec2 uMouse;
    varying float vA, vSeal;
    ${COMMON}
    void main() {
      float i0 = floor(uStage), f = uStage - i0, d = aR.x * 0.45, g = smoothstep(d, d + 0.55, f), s = i0 + g;
      vec3 scatter = normalize(vec3(aR.y - 0.5, aR.z - 0.5, aR.x - 0.5) + 0.001) * (2.2 + aR.z * 3.0);
      vec3 logo = mix(scatter, a0, clamp(uAsm * (1.15 - aR.y * 0.3), 0.0, 1.0));
      vec3 p = logo * max(0.0, 1.0 - abs(s)) + a1 * max(0.0, 1.0 - abs(s - 1.0)) + a2 * max(0.0, 1.0 - abs(s - 2.0))
             + a3 * max(0.0, 1.0 - abs(s - 3.0)) + a4 * max(0.0, 1.0 - abs(s - 4.0)) + a5 * max(0.0, 1.0 - abs(s - 5.0));
      p *= 1.0 + 0.4 * sin(3.14159 * g) * aR.y;
      p += 0.018 * vec3(sin(uTime * 0.7 + aR.x * 40.0), cos(uTime * 0.6 + aR.y * 40.0), sin(uTime * 0.5 + aR.z * 40.0));
      vec4 c = place(p);
      vec2 n = c.xy / c.w, dv = n - uMouse; dv.x *= uAspect;
      float L = length(dv);
      n += dv / max(L, 0.0001) * uMouseK * 0.09 * smoothstep(0.38, 0.0, L) * vec2(1.0 / uAspect, 1.0);
      c.xy = n * c.w;
      gl_Position = c;
      float hl = uHubK * (1.0 - step(0.1, abs(aR.w - uHub))) * max(0.0, 1.0 - abs(s));
      gl_PointSize = uSize * uDpr * (0.55 + aR.z * 0.9) * (4.2 / c.w) * (1.0 + hl * 1.3);
      vA = (0.3 + 0.7 * aR.y) * clamp(1.5 - c.w / 5.0, 0.25, 1.0) * (1.0 + hl);
      vSeal = max(step(0.91, fract(aR.z * 13.0)), hl);
    }`;
  const FS = `
    precision mediump float;
    uniform vec3 uInk, uSeal; uniform float uAlpha;
    varying float vA, vSeal;
    void main() {
      float r = length(gl_PointCoord - 0.5);
      float a = smoothstep(0.5, 0.18, r) * min(vA, 1.0) * uAlpha;
      gl_FragColor = vec4(mix(uInk, uSeal, vSeal) * a, a);
    }`;
  const LVS = `attribute vec3 aP; ${COMMON} void main() { gl_Position = place(aP); }`;
  const LFS = `precision mediump float; uniform vec3 uInk; uniform float uAlpha; void main() { gl_FragColor = vec4(uInk * uAlpha, uAlpha); }`;

  let gl;
  try { gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' }); } catch (e) { gl = null; }
  if (!gl) { canvas.remove(); root.classList.add('no-gl'); return; }

  function prog(vs, fs) {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([t, src]) => {
      const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const name = gl.getActiveUniform(p, i).name; u[name] = gl.getUniformLocation(p, name); }
    return { p, u };
  }

  const cluster = new Float32Array(N).fill(9);
  const shapes = [placeholderLogo(cluster), lattice(), helix(), knot(), ribbon(), galaxy()];
  const rand4 = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) rand4.set([rnd(), rnd(), rnd(), cluster[i]], i * 4);
  const linePts = new Float32Array(EDGES.flatMap(([a, b]) => [...HUBS[a], ...HUBS[b]]));

  let P, LP, bufs = [], rbuf, lbuf, ok = false;
  function setup() {
    try {
      P = prog(VS, FS); LP = prog(LVS, LFS);
      P.a = [...Array.from({ length: SHAPES }, (_, i) => gl.getAttribLocation(P.p, 'a' + i)), gl.getAttribLocation(P.p, 'aR')];
      LP.a = [gl.getAttribLocation(LP.p, 'aP')];
    } catch (e) { console.warn('scene', e); canvas.remove(); root.classList.add('no-gl'); return; }
    bufs = shapes.map(s => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, s, gl.STATIC_DRAW); return b; });
    rbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, rbuf); gl.bufferData(gl.ARRAY_BUFFER, rand4, gl.STATIC_DRAW);
    lbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, lbuf); gl.bufferData(gl.ARRAY_BUFFER, linePts, gl.STATIC_DRAW);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
    ok = true;
  }
  setup();
  if (!ok) return;

  /* ---------- 색: 화면 밝기를 따른다 ---------- */
  const hex = v => { v = v.trim().replace('#', ''); if (v.length === 3) v = [...v].map(c => c + c).join(''); const n = parseInt(v, 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  let ink = [0, 0, 0], seal = [1, 0, 0], dark = false;
  function readColors() {
    const cs = getComputedStyle(root);
    ink = hex(cs.getPropertyValue('--ink')); seal = hex(cs.getPropertyValue('--seal'));
    dark = root.dataset.theme === 'dark';
    kick();
  }
  new MutationObserver(readColors).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  /* ---------- 크기: 창 크기로만 정한다(자기 상자 크기를 다시 읽지 않음) ---------- */
  let W = 0, H = 0;
  function resize() {
    // 휴대폰은 주소창이 접힐 때마다 다시 만들지 않도록 높이를 늘리기만 한다
    const w = innerWidth, h = small && w === W ? Math.max(H, innerHeight) : innerHeight;
    if (w === W && h === H) return;
    W = w; H = h;
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * DPR); canvas.height = Math.round(h * DPR);
    gl.viewport(0, 0, canvas.width, canvas.height);
    measure(); kick();
  }

  /* ---------- 스크롤 → 모양 번호 ---------- */
  const home = document.getElementById('home');
  const ids = ['top', 'way', 'company', 'personal', 'career', 'contact'];
  let tops = [];
  function measure() { tops = ids.map(id => { const e = document.getElementById(id); if (!e) return 0; const r = e.getBoundingClientRect(); return r.top + scrollY; }); }
  addEventListener('load', measure);
  if ('ResizeObserver' in window) new ResizeObserver(() => measure()).observe(document.body);
  const heroH = () => (tops[1] || innerHeight) - tops[0];
  function targetStage() {
    if (home.hidden) return 5;
    const mid = scrollY + innerHeight * 0.5;
    for (let i = ids.length - 1; i >= 0; i--) {
      if (mid >= tops[i]) {
        if (i === ids.length - 1) return i;
        const span = tops[i + 1] - tops[i], f = (mid - tops[i]) / span;
        return i + Math.max(0, Math.min(1, (f - 0.6) / 0.4));
      }
    }
    return 0;
  }
  // 모양별 위치(화면 비율), 진하기, 크기
  const LOOK = small
    ? { off: [[0.7, 0.62], [0.5, 0.35], [0, 0.05], [-0.45, 0.35], [0.45, 0.25], [0.45, 0.45]], alpha: [0.32, 0.35, 0.28, 0.35, 0.35, 0.35], scale: [0.45, 0.5, 0.6, 0.5, 0.42, 0.55] }
    : { off: [[0.5, -0.16], [-0.62, -0.25], [0.0, 0.0], [0.55, 0.12], [-0.66, 0.3], [0.66, -0.3]], alpha: [1, 0.55, 0.32, 0.5, 0.45, 0.45], scale: [1.0, 0.8, 0.95, 0.75, 0.6, 0.7] };
  const pick = (arr, s) => { const i = Math.min(Math.floor(s), arr.length - 1), j = Math.min(i + 1, arr.length - 1), f = s - i; return Array.isArray(arr[0]) ? [arr[i][0] + (arr[j][0] - arr[i][0]) * f, arr[i][1] + (arr[j][1] - arr[i][1]) * f] : arr[i] + (arr[j] - arr[i]) * f; };

  /* ---------- 마우스, 강조할 시스템 ---------- */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, k: 0, tk: 0 };
  if (!small) {
    addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = 1 - e.clientY / innerHeight * 2; mouse.tk = 1; }, { passive: true });
    document.addEventListener('pointerleave', () => { mouse.tk = 0; });
  }
  let hub = -1, hubK = 0, hubT = 0;

  /* ---------- 그리기 ---------- */
  let stage = 0, t0 = performance.now(), last = t0, running = false, raf = 0, introT = reduce ? 1 : 0;
  const ease = x => 1 - Math.pow(1 - x, 3);
  function draw(now) {
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = Math.max(last, now);
    const time = (now - t0) / 1000;
    const k = reduce ? 1 : 1 - Math.pow(0.0015, dt);
    const ts = targetStage();
    stage += (ts - stage) * k;
    if (Math.abs(ts - stage) < 0.0005) stage = ts;
    stage = Math.max(0, Math.min(SHAPES - 1, stage));
    if (!reduce) introT = Math.min(1, introT + dt / 1.8);
    mouse.x += (mouse.tx - mouse.x) * k * 0.6; mouse.y += (mouse.ty - mouse.y) * k * 0.6; mouse.k += (mouse.tk - mouse.k) * k * 0.4;
    hubK += (hubT - hubK) * Math.min(1, dt * 8);

    const heroP = home.hidden ? 1 : Math.max(0, Math.min(1, scrollY / Math.max(1, heroH())));
    const pose = logoPose(heroP);
    const w0 = Math.max(0, 1 - stage);
    // 상세 화면은 글이 많아 오른쪽 가장자리에 옅게만 둔다
    const off = home.hidden ? (small ? [1.0, 0.75] : [1.02, 0.55]) : pick(LOOK.off, stage);
    const alpha = (home.hidden ? 0.3 : pick(LOOK.alpha, stage)) * (dark ? 0.95 : 0.8);
    const scale = (home.hidden ? 0.75 : pick(LOOK.scale, stage)) * (1 + (pose.scale - 1) * w0);
    const spin = reduce ? 0.6 : time * 0.06 + scrollY * 0.00025;
    const rot = [0.32 + mouse.y * 0.22 * mouse.k + pose.tilt * w0, spin + pose.turn * w0 + mouse.x * 0.35 * mouse.k];
    const aspect = W / H;

    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(P.p); const u = P.u;
    gl.uniform1f(u.uStage, stage); gl.uniform1f(u.uTime, reduce ? 0 : time);
    gl.uniform1f(u.uAsm, ease(introT) * pose.assemble);
    gl.uniform1f(u.uSize, small ? 3.6 : 3.2); gl.uniform1f(u.uDpr, DPR);
    gl.uniform1f(u.uHub, hub); gl.uniform1f(u.uHubK, hubK);
    gl.uniform2f(u.uMouse, mouse.x, mouse.y); gl.uniform1f(u.uMouseK, mouse.k);
    gl.uniform2f(u.uRot, rot[0], rot[1]); gl.uniform2f(u.uOff, off[0], off[1]);
    gl.uniform1f(u.uScale, scale); gl.uniform1f(u.uAspect, aspect);
    gl.uniform3fv(u.uInk, ink); gl.uniform3fv(u.uSeal, seal); gl.uniform1f(u.uAlpha, alpha);
    for (let i = 0; i < SHAPES; i++) {
      gl.bindBuffer(gl.ARRAY_BUFFER, bufs[i]); gl.enableVertexAttribArray(P.a[i]); gl.vertexAttribPointer(P.a[i], 3, gl.FLOAT, false, 0, 0);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, rbuf); gl.enableVertexAttribArray(P.a[SHAPES]); gl.vertexAttribPointer(P.a[SHAPES], 4, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.POINTS, 0, N);

    // 임시 로고의 연결선(로고를 바꿔 끼우면 그리지 않음)
    const la = alpha * 0.22 * w0 * ease(introT) * pose.assemble * pose.assemble;
    if (!logoSet && la > 0.004) {
      P.a.forEach(l => gl.disableVertexAttribArray(l));
      gl.useProgram(LP.p);
      gl.uniform2f(LP.u.uRot, rot[0], rot[1]); gl.uniform2f(LP.u.uOff, off[0], off[1]);
      gl.uniform1f(LP.u.uScale, scale); gl.uniform1f(LP.u.uAspect, aspect);
      gl.uniform3fv(LP.u.uInk, ink); gl.uniform1f(LP.u.uAlpha, la);
      const pl = LP.a[0];
      gl.bindBuffer(gl.ARRAY_BUFFER, lbuf); gl.enableVertexAttribArray(pl); gl.vertexAttribPointer(pl, 3, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.LINES, 0, linePts.length / 3);
      gl.disableVertexAttribArray(pl);
    }
  }
  function loop(now) {
    raf = 0;
    draw(now);
    if (running) raf = requestAnimationFrame(loop);
  }
  function kick() {
    if (!ok) return;
    if (reduce || !running) { last = performance.now(); if (!raf) raf = requestAnimationFrame(loop); }
  }
  const lb = document.getElementById('lightbox');
  function setRunning() {
    const want = !reduce && !document.hidden && !(lb && lb.open);
    if (want === running) return;
    running = want;
    if (running) { last = performance.now(); if (!raf) raf = requestAnimationFrame(loop); }
  }
  document.addEventListener('visibilitychange', setRunning);
  if (lb) new MutationObserver(setRunning).observe(lb, { attributes: true, attributeFilter: ['open'] });
  addEventListener('resize', resize);
  if (reduce) { addEventListener('hashchange', () => setTimeout(kick, 50)); }

  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); ok = false; running = false; });
  canvas.addEventListener('webglcontextrestored', () => { setup(); if (logoData) upload(logoData); running = false; setRunning(); kick(); });

  /* ---------- 로고 끼워 넣기 ---------- */
  let logoSet = false, logoData = null;
  function upload(pts) { gl.bindBuffer(gl.ARRAY_BUFFER, bufs[0]); gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW); }
  // xyz 점 배열(Float32Array, 길이 3의 배수)을 받아 가운데 맞추고 반지름 1.1 로 맞춘 뒤 N개로 다시 뽑는다
  function setLogo(xyz) {
    const m = xyz.length / 3; if (!m) return;
    let c = [0, 0, 0]; for (let i = 0; i < m; i++) for (let k = 0; k < 3; k++) c[k] += xyz[i * 3 + k] / m;
    let R = 0; for (let i = 0; i < m; i++) R = Math.max(R, Math.hypot(xyz[i * 3] - c[0], xyz[i * 3 + 1] - c[1], xyz[i * 3 + 2] - c[2]));
    const out = new Float32Array(N * 3), s = 1.1 / (R || 1);
    for (let i = 0; i < N; i++) { const j = (i * 7919) % m; for (let k = 0; k < 3; k++) out[i * 3 + k] = (xyz[j * 3 + k] - c[k]) * s; }
    logoData = out; logoSet = true; upload(out); kick();
  }
  // 삼각형 메시(위치 배열 + 선택적 인덱스)의 겉면에서 면적 비례로 점 n개를 뽑는다
  function pointsFromMesh(pos, index, n = N) {
    const tri = index ? index.length / 3 : pos.length / 9, at = (t, v) => (index ? index[t * 3 + v] : t * 3 + v) * 3;
    const acc = new Float64Array(tri); let sum = 0;
    for (let t = 0; t < tri; t++) {
      const a = at(t, 0), b = at(t, 1), c = at(t, 2);
      const u = [pos[b] - pos[a], pos[b + 1] - pos[a + 1], pos[b + 2] - pos[a + 2]], v = [pos[c] - pos[a], pos[c + 1] - pos[a + 1], pos[c + 2] - pos[a + 2]];
      sum += Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / 2; acc[t] = sum;
    }
    const out = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const x = rnd() * sum; let lo = 0, hi = tri - 1; while (lo < hi) { const md = (lo + hi) >> 1; if (acc[md] < x) lo = md + 1; else hi = md; }
      let r1 = rnd(), r2 = rnd(); if (r1 + r2 > 1) { r1 = 1 - r1; r2 = 1 - r2; }
      const a = at(lo, 0), b = at(lo, 1), c = at(lo, 2);
      for (let k = 0; k < 3; k++) out[i * 3 + k] = pos[a + k] + (pos[b + k] - pos[a + k]) * r1 + (pos[c + k] - pos[a + k]) * r2;
    }
    return out;
  }

  window.FXScene = {
    hub(i) { if (i >= 0) hub = i; hubT = i >= 0 ? 1 : 0; kick(); },
    setLogo, pointsFromMesh, logoPose,
  };

  readColors(); resize(); measure(); setRunning(); kick();
})();
