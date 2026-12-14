/* 첫 화면 3D 로고(assets/logo/hero-logo.js, three.js 포함 묶음)를 늦게 불러와 프로필 카드 아래 빈 자리에 띄운다.
   - 글을 가리지 않는다: 오른쪽 단(넓은 화면) 또는 프로필 카드 위(좁은 화면)에 자기 칸을 따로 둔다.
   - 제자리에서 저절로 돈다: 전 → 학 → 수 → 학 → 전 반복. 화면 밖이거나 움직임 줄이기 설정이면 멈춘다.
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

  // 넓은 화면: 카드 아래, 좁은 화면: 카드 위
  function place() {
    if (wide.matches) {
      if (box.previousElementSibling !== profile) profile.after(box);
      // 첫 화면에서 카드 아래 남는 높이에 맞춘다
      const top = side.parentElement.getBoundingClientRect().top + scrollY;
      const room = innerHeight - top - 16 - profile.offsetHeight - 16;
      box.style.height = Math.max(200, Math.min(300, room)) + 'px';
    } else {
      if (box.nextElementSibling !== profile) profile.before(box);
      box.style.height = '';
    }
  }

  let logo = null, raf = 0, seen = true, t0 = performance.now();
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const PERIOD = 10000; // 전 → 학 → 수 → 학 → 전 한 바퀴(ms)
  function tick(now) {
    raf = 0;
    if (!logo || !seen || still.matches) return;
    const x = ((now - t0) % PERIOD) / PERIOD; // 0..1
    logo.setProgress(x < 0.5 ? x * 2 : 2 - x * 2);
    raf = requestAnimationFrame(tick);
  }
  const run = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const theme = () => (root.dataset.theme === 'dark' ? 'dark' : 'light');
  const fail = () => { box.remove(); };

  function start() {
    place();
    const s = document.createElement('script');
    s.src = 'assets/logo/hero-logo.js';
    s.async = true;
    s.onload = () => {
      try {
        logo = window.HeroLogo.mount(canvas, { theme: theme() });
      } catch (e) { fail(); return; }
      box.classList.add('on');
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) run(); }).observe(box);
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
