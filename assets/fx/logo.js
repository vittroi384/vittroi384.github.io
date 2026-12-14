/* 첫 화면 3D 로고(assets/logo/hero-logo.js, three.js 포함 묶음)를 늦게 불러와 프로필 카드 아래 빈 자리에 띄운다.
   - 글을 가리지 않는다: 오른쪽 단(넓은 화면) 또는 프로필 카드 위(좁은 화면)에 자기 칸을 따로 둔다.
   - 스크롤 진행도: 로고 칸이 화면 아래쪽에서 위쪽으로 지나가는 동안 0 → 1 (전 → 학 → 수).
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

  // 넓은 화면: 카드 아래. 카드 + 로고가 화면 높이에 들어가면 둘을 함께 고정, 아니면 고정하지 않는다
  // 좁은 화면: 카드 위
  function place() {
    if (wide.matches) {
      if (box.previousElementSibling !== profile) profile.after(box);
      // 첫 화면(스크롤 0)에서 카드 아래 남는 높이. 로고가 첫 화면 안에 다 보이게
      const top = side.parentElement.getBoundingClientRect().top + scrollY; // 고정(sticky) 중이어도 원래 자리 기준
      const room = innerHeight - top - 16 - profile.offsetHeight - 16;
      const h = Math.max(200, Math.min(300, room));
      box.style.height = h + 'px';
      // 고정 위치(머리줄 아래 24px)에서 카드 + 로고가 화면에 다 들어갈 때만 함께 고정
      const stuck = parseFloat(getComputedStyle(root).getPropertyValue('--head-h')) + 24;
      side.classList.toggle('loose', stuck + profile.offsetHeight + 16 + h + 16 > innerHeight);
    } else {
      if (box.nextElementSibling !== profile) profile.before(box);
      box.style.height = '';
      side.classList.remove('loose');
    }
  }

  let logo = null, raf = 0;
  function progress() {
    raf = 0;
    if (!logo) return;
    const r = box.getBoundingClientRect();
    // 로고 가운데가 화면 90% 높이 → 15% 높이로 올라가는 동안 0 → 1
    const c = r.top + r.height / 2;
    logo.setProgress(Math.max(0, Math.min(1, (innerHeight * 0.9 - c) / (innerHeight * 0.55))));
  }
  const schedule = () => { if (!raf) raf = requestAnimationFrame(progress); };
  const theme = () => (root.dataset.theme === 'dark' ? 'dark' : 'light');
  const fail = () => { box.remove(); side.classList.remove('loose'); };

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
      progress();
    };
    s.onerror = fail;
    document.head.append(s);
  }
  canvas.addEventListener('webglcontextlost', () => { if (logo) { logo.destroy(); logo = null; } fail(); });
  new MutationObserver(() => logo && logo.setTheme(theme())).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', () => { place(); schedule(); });
  wide.addEventListener('change', () => { place(); schedule(); });

  // 첫 화면 글·카드가 먼저 그려진 뒤에 불러온다
  if (document.readyState === 'complete') setTimeout(start, 0);
  else addEventListener('load', () => (window.requestIdleCallback || setTimeout)(start, { timeout: 800 }));
})();
