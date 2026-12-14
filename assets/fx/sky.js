/* 배경 별자리(꾸밈): 별 점들이 천천히 떠다니고, 가까운 별끼리 선으로 이어져 기하학 무늬를 만든다.
   - 별은 세 겹(멀고 가까움)이라 스크롤하면 겹마다 다른 빠르기로 밀린다. 마우스 근처 별은 선이 더 밝게 이어진다.
   - 어두운 화면은 은하수처럼 반짝이고 가끔 별똥별이 지나간다. 밝은 화면은 파란 점·선 무늬로 보인다.
   - 움직임 줄이기면 한 번만 그리고 멈춘다. 탭이 숨으면 쉰다. 인쇄에는 안 나온다(CSS). */
(() => {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const cv = document.createElement('canvas');
  cv.className = 'sky';
  cv.setAttribute('aria-hidden', 'true');
  document.body.prepend(cv);
  const g = cv.getContext('2d');
  if (!g) { cv.remove(); return; }

  let W = 0, H = 0, dpr = 1, stars = [], meteors = [], raf = 0, last = 0, mx = -1e4, my = -1e4, nextMeteor = 0;
  const LINK = 130; // 이 거리(px) 안의 별끼리 잇는다
  const dark = () => root.dataset.theme === 'dark';
  const rnd = (a, b) => a + Math.random() * (b - a);

  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    // 화면 넓이에 맞춰 별 수를 정한다(휴대폰은 적게)
    const n = Math.round(Math.min(170, Math.max(60, (W * H) / 9000)));
    stars = Array.from({ length: n }, () => {
      const z = Math.random(); // 0 멀다 ~ 1 가깝다
      return { x: rnd(0, W), y: rnd(0, H), z, r: 0.6 + z * 1.6, vx: rnd(-1, 1) * (4 + z * 10), vy: rnd(-1, 1) * (3 + z * 7), tw: rnd(0, Math.PI * 2), hue: Math.random() };
    });
  }

  function draw(now) {
    const t = now / 1000, dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    const dk = dark();
    const sy = scrollY;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    // 별 위치: 떠다니기 + 스크롤 시차(가까운 별일수록 많이 밀림)
    const pts = stars.map(s => {
      s.x += s.vx * dt; s.y += s.vy * dt;
      if (s.x < -20) s.x += W + 40; else if (s.x > W + 20) s.x -= W + 40;
      if (s.y < -20) s.y += H + 40; else if (s.y > H + 20) s.y -= H + 40;
      let y = (s.y - sy * (0.04 + s.z * 0.16)) % (H + 40); if (y < -20) y += H + 40;
      return { x: s.x, y, s };
    });
    // 선: 가까운 별끼리, 마우스 근처는 더 밝게
    const lineRGB = dk ? '150,175,255' : '47,91,255';
    g.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 > LINK * LINK) continue;
        const k = 1 - Math.sqrt(d2) / LINK;
        const mxk = Math.max(0, 1 - Math.hypot((a.x + b.x) / 2 - mx, (a.y + b.y) / 2 - my) / 220);
        const al = k * (dk ? 0.22 : 0.16) * (0.5 + (a.s.z + b.s.z) / 2) + mxk * k * 0.5;
        g.strokeStyle = `rgba(${lineRGB},${al.toFixed(3)})`;
        g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
      }
    }
    // 별: 반짝임, 어두운 화면은 빛 번짐
    for (const p of pts) {
      const s = p.s, tw = 0.55 + 0.45 * Math.sin(t * (1.2 + s.z * 2) + s.tw);
      const col = dk ? (s.hue < 0.6 ? '220,230,255' : s.hue < 0.85 ? '160,185,255' : '200,170,255') : (s.hue < 0.7 ? '47,91,255' : '124,92,255');
      if (dk && s.z > 0.55) {
        const gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, s.r * 6);
        gr.addColorStop(0, `rgba(${col},${(0.35 * tw).toFixed(3)})`); gr.addColorStop(1, `rgba(${col},0)`);
        g.fillStyle = gr; g.beginPath(); g.arc(p.x, p.y, s.r * 6, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = `rgba(${col},${((dk ? 0.5 : 0.35) + (dk ? 0.5 : 0.35) * tw * s.z).toFixed(3)})`;
      g.beginPath(); g.arc(p.x, p.y, s.r, 0, Math.PI * 2); g.fill();
    }
    // 별똥별(어두운 화면만)
    if (dk && !still.matches) {
      if (now > nextMeteor) { meteors.push({ x: rnd(W * 0.2, W * 1.1), y: rnd(-40, H * 0.4), v: rnd(700, 1100), life: 0 }); nextMeteor = now + rnd(3500, 8000); }
      meteors = meteors.filter(m => (m.life += dt) < 1.1);
      for (const m of meteors) {
        const x = m.x - m.v * m.life * 0.8, y = m.y + m.v * m.life * 0.45, a = Math.sin((m.life / 1.1) * Math.PI);
        const gr = g.createLinearGradient(x, y, x + 120, y - 68);
        gr.addColorStop(0, `rgba(235,240,255,${(0.9 * a).toFixed(3)})`); gr.addColorStop(1, 'rgba(235,240,255,0)');
        g.strokeStyle = gr; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 120, y - 68); g.stroke();
      }
    }
  }

  function loop(now) {
    raf = 0;
    if (document.hidden) return;
    draw(now);
    if (!still.matches) raf = requestAnimationFrame(loop);
  }
  const run = () => { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } };

  size(); run();
  addEventListener('resize', () => { size(); run(); });
  addEventListener('scroll', () => { if (still.matches) run(); }, { passive: true });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX; my = e.clientY; } }, { passive: true });
  document.addEventListener('mouseleave', () => { mx = my = -1e4; });
  document.addEventListener('visibilitychange', run);
  still.addEventListener('change', run);
  new MutationObserver(run).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
})();
