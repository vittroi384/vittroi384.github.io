/* 첫 화면 3D 로고(assets/logo/hero-logo.js, three.js 포함 묶음)를 늦게 불러와 프로필 카드 아래 빈 자리에 띄운다.
   - 글을 가리지 않는다: 프로필 카드 아래(넓은 화면은 오른쪽 단)에 자기 칸을 따로 둔다. three.js 묶음은 칸이 화면에 들어올 때 불러온다.
   - 제자리에서 2.5초마다 한 글자씩 시계 방향으로 돈다: 전 → 학 → 수 → 전 반복. 누르면 빠르게 다음 글자로. 화면 밖이거나 움직임 줄이기 설정이면 멈춘다.
   - 불러오기 실패·WebGL 없음이면 칸을 만들지 않거나 조용히 뺀다. 화면 밝기 전환을 따른다. */
(() => {
  const root = document.documentElement;
  const side = document.querySelector('.hero-side');
  const profile = document.querySelector('.hero-side .profile');
  if (!side || !profile) return;
  // three.js r187 은 WebGL2 가 필요하다
  try { if (!document.createElement('canvas').getContext('webgl2')) return; } catch (e) { return; }

  const wide = matchMedia('(min-width: 1001px)');
  const box = document.createElement('div');
  box.className = 'hero-logo';
  box.setAttribute('aria-hidden', 'true');
  const canvas = document.createElement('canvas');
  box.append(canvas);

  // 넓은 화면·좁은 화면 모두 카드 아래(좁은 화면에서는 소개 카드를 먼저 보여 준다)
  function place() {
    if (box.previousElementSibling !== profile) profile.after(box);
    if (wide.matches) {
      // 첫 화면에서 카드 아래 남는 높이에 맞춘다
      const top = side.parentElement.getBoundingClientRect().top + scrollY;
      const room = innerHeight - top - 16 - profile.offsetHeight - 16;
      box.style.height = Math.max(200, Math.min(300, room)) + 'px';
    } else {
      box.style.height = '';
    }
  }

  let logo = null, raf = 0, seen = true;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  // 늘 시계 방향으로만 돈다: 전(0°) → 학(180°) → 수(270°) → 전(360°) → …
  const GAPS = [180, 90, 90]; // 전→학, 학→수, 수→전
  const HOLD = 2500, TURN = 1200, QUICK = 420; // 한 글자 간격, 도는 시간, 눌렀을 때 도는 시간(ms)
  let step = 0, from = 0, to = 0, t0 = 0, dur = TURN, next = 0, fast = false;
  const ease = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const cur = now => from + (to - from) * ease(Math.min(1, (now - t0) / dur));
  function go(now, quick) { // 다음 글자로 돌기 시작
    from = cur(now); to = (to - from > 0 ? to : from) + GAPS[step % 3];
    // 아직 돌던 중이면 남은 각도에 이어서 더한다
    step++; t0 = now; dur = quick ? QUICK : TURN; fast = !!quick; next = now + HOLD;
  }
  function tick(now) {
    raf = 0;
    if (!logo || !seen) return;
    if (!still.matches && now >= next) go(now, false);
    logo.setAngle(cur(now), fast);
    if (still.matches && now - t0 >= dur) return; // 움직임 줄이기: 누른 뒤 한 번만 돌고 멈춤
    raf = requestAnimationFrame(tick);
  }
  const run = () => { if (!raf) raf = requestAnimationFrame(tick); };
  box.addEventListener('click', () => { if (!logo) return; go(performance.now(), true); run(); });
  const theme = () => (root.dataset.theme === 'dark' ? 'dark' : 'light');
  const fail = () => { box.remove(); };

  // 칸을 먼저 놓고, 칸이 화면에 들어올 때 처음 한 번만 three.js 묶음을 불러온다
  function start() {
    place();
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      load();
    }, { rootMargin: '200px 0px' });
    near.observe(box);
  }
  function load() {
    const s = document.createElement('script');
    s.src = 'assets/logo/hero-logo.js?v=20261214c';
    s.async = true;
    s.onload = () => {
      try {
        logo = window.HeroLogo.mount(canvas, { theme: theme() });
      } catch (e) { fail(); return; }
      box.classList.add('on');
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) run(); }).observe(box);
      next = performance.now() + HOLD;
      run();
    };
    s.onerror = fail;
    document.head.append(s);
  }
  canvas.addEventListener('webglcontextlost', () => { if (logo) { logo.destroy(); logo = null; } fail(); });
  new MutationObserver(() => logo && logo.setTheme(theme())).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  addEventListener('resize', place);
  wide.addEventListener('change', place);
  still.addEventListener('change', run);

  // 첫 화면 글·카드가 먼저 그려진 뒤에 불러온다
  if (document.readyState === 'complete') setTimeout(start, 0);
  else addEventListener('load', () => (window.requestIdleCallback || setTimeout)(start, { timeout: 800 }));
})();
