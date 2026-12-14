/* 스크롤·마우스 효과. 움직임 줄이기 설정이면 아무것도 하지 않는다(내용은 그대로 보임).
   숨김 상태는 html.fx 가 붙은 화면에서만 생기므로, 이 파일이 안 돌면 내용은 처음부터 다 보인다. */
(() => {
  const root = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const VT = window.CSS && CSS.supports('animation-timeline: view()');
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const mk = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };

  /* ---------- 글자를 낱말 단위로 감싸기(제목이 아래에서 올라오게) ---------- */
  function words(el) {
    if (!el || el.dataset.split) return;
    const text = el.textContent;
    el.dataset.split = '1';
    el.setAttribute('aria-label', text);
    el.textContent = '';
    let i = 0;
    text.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) { el.append(' '); return; }
      const w = mk('span', 'w'), s = mk('span');
      w.setAttribute('aria-hidden', 'true');
      s.textContent = part; s.style.setProperty('--wi', i++);
      w.append(s); el.append(w);
    });
    el.classList.add('rw');
  }

  /* ---------- 나타나기 ---------- */
  // 잘라 낸(clip-path) 요소는 교차 판정이 안 되므로 부모를 대신 지켜본다
  const targets = new Map();
  const watch = (by, el) => { if (!targets.has(by)) { targets.set(by, []); io.observe(by); } targets.get(by).push(el); };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      (targets.get(e.target) || []).forEach(el => {
        el.classList.add('in');
        // 다 나타난 뒤에는 원래 스타일(마우스 올림 효과 등)로 돌려놓는다
        if (el.classList.contains('rv')) setTimeout(() => el.classList.remove('rv', 'rv-wipe', 'rv-side', 'in'), 1700 + (+el.style.getPropertyValue('--i') || 0) * 90);
      });
      targets.delete(e.target);
    });
  }, { rootMargin: '0px 0px -4% 0px', threshold: 0 });
  function reveal(list, kind) {
    list.forEach((el, i) => {
      if (!el) return;
      el.classList.add('rv'); if (kind) el.classList.add('rv-' + kind);
      el.style.setProperty('--i', i % 6);
      watch(kind === 'wipe' ? el.parentElement : el, el);
    });
  }
  function watchWords(el) { if (!el) return; words(el); watch(el, el); }

  root.classList.add('fx');
  if (FINE) root.classList.add('fx-fine');

  /* ---------- 첫 화면 ---------- */
  const heroH1 = document.querySelector('.hero h1');
  words(heroH1);
  requestAnimationFrame(() => requestAnimationFrame(() => heroH1 && heroH1.classList.add('in')));

  /* ---------- 홈 구역들 ---------- */
  $$('.sec > .wrap > h2').forEach(watchWords);
  $$('.sec-lead, .sub').forEach(el => reveal([el]));
  reveal($$('.way'));
  reveal($$('#companyRows .row')); reveal($$('#personalRows .row'));
  reveal($$('.row-thumb'), 'wipe');
  reveal($$('.time > li'), 'side');
  reveal($$('.certs li')); reveal($$('.skills > div')); reveal($$('.contact-list li'), 'side');

  /* ---------- 화면 띠: 모든 화면을 무작위 순서로 두 줄에 놓고 옆으로 계속 흘려 보낸다. 잡아서 끌면 돌릴 수 있다(꾸밈, 같은 화면은 각 프로젝트 안에도 있음) ---------- */
  const DATA = window.PORTFOLIO;
  const shots = [];
  if (DATA) DATA.projects.forEach(p => p.images.slice(0, 3).forEach(im => { if (!/architecture|erd/i.test(im.src)) shots.push({ ...im, slug: p.slug, name: p.name }); }));
  for (let i = shots.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [shots[i], shots[j]] = [shots[j], shots[i]]; }
  let band = null;
  if (shots.length >= 8) {
    band = mk('div', 'band');
    band.setAttribute('aria-hidden', 'true');
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const half = Math.ceil(shots.length / 2);
    const rows = [shots.slice(0, half), shots.slice(half)].map((list, r) => {
      const row = mk('div', 'band-row');
      list.forEach(s => {
        const tile = mk('figure', 'band-tile');
        const img = mk('img'); img.src = s.src; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.draggable = false;
        const cap = mk('figcaption'); cap.textContent = s.name.replace(/ (시스템|강사 급여정산 시스템)$/, '');
        tile.append(img, cap);
        tile.dataset.slug = s.slug;
        row.append(tile);
      });
      // 끊김 없이 돌도록 같은 줄을 한 번 더 붙인다
      [...row.children].forEach(t => row.append(t.cloneNode(true)));
      band.append(row);
      // x: 현재 위치(px), dir: 흐르는 방향, v: 지금 속도(px/s, 놓은 뒤 던진 속도가 기본 속도로 돌아온다)
      return { row, x: 0, dir: r ? 1 : -1, v: r ? 40 : -40, w: 0 };
    });
    document.getElementById('company').after(band);

    const BASE = 40; // 기본 속도(px/s)
    const wrap = R => { if (!R.w) return; R.x %= R.w; if (R.x > 0) R.x -= R.w; };
    const measure = () => rows.forEach(R => { R.w = R.row.scrollWidth / 2; if (R.dir > 0 && R.x === 0) R.x = -R.w / 2; wrap(R); });
    let drag = null, last = 0, seen = false, raf = 0;
    function frame(now) {
      raf = 0;
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      rows.forEach(R => {
        if (drag && drag.R === R) return;
        const target = still.matches ? 0 : R.dir * BASE;
        R.v += (target - R.v) * Math.min(1, dt * 2.5);
        R.x += R.v * dt; wrap(R);
        R.row.style.transform = `translate3d(${R.x}px,0,0)`;
      });
      if (seen || drag) raf = requestAnimationFrame(frame); else last = 0;
    }
    const run = () => { if (!raf) raf = requestAnimationFrame(frame); };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) run(); }).observe(band);
    addEventListener('resize', measure);
    rows.forEach(R => R.row.querySelectorAll('img').forEach(im => im.addEventListener('load', measure, { once: true })));
    measure();

    // 잡아서 끌기: 끌면 그 줄이 손을 따라오고, 놓으면 던진 속도로 흐르다 기본 속도로 돌아온다. 거의 안 움직였으면 누른 것으로 본다
    band.addEventListener('pointerdown', e => {
      const row = e.target.closest('.band-row'); if (!row || e.button) return;
      const R = rows.find(r => r.row === row);
      drag = { R, id: e.pointerId, sx: e.clientX, px: e.clientX, pt: e.timeStamp, x0: R.x, moved: false, tile: e.target.closest('.band-tile') };
      R.v = 0;
      band.classList.add('grabbing');
      run();
    });
    band.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.sx;
      if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; try { band.setPointerCapture(e.pointerId); } catch (_) {} }
      if (!drag.moved) return;
      const dt = Math.max(1, e.timeStamp - drag.pt) / 1000;
      drag.R.v = drag.R.v * 0.6 + ((e.clientX - drag.px) / dt) * 0.4;
      drag.px = e.clientX; drag.pt = e.timeStamp;
      drag.R.x = drag.x0 + dx; wrap(drag.R);
      drag.R.row.style.transform = `translate3d(${drag.R.x}px,0,0)`;
    });
    const end = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag; drag = null;
      band.classList.remove('grabbing');
      if (!d.moved && e.type === 'pointerup' && d.tile) location.hash = '#/p/' + d.tile.dataset.slug;
      d.R.v = Math.max(-2500, Math.min(2500, d.R.v));
      run();
    };
    band.addEventListener('pointerup', end);
    band.addEventListener('pointercancel', end);
  }

  /* ---------- 스크롤 진행 막대, 머리줄 표시 ---------- */
  const bar = mk('div', 'sprog'); bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);
  const nav = document.querySelector('.head-nav'), ind = mk('span', 'nav-ind');
  ind.setAttribute('aria-hidden', 'true');
  if (nav) {
    nav.append(ind);
    const place = () => {
      const on = nav.querySelector('a.on');
      ind.style.opacity = on ? 1 : 0;
      if (on) { ind.style.setProperty('--nx', on.offsetLeft + 'px'); ind.style.setProperty('--nw', on.offsetWidth + 'px'); }
    };
    new MutationObserver(place).observe(nav, { subtree: true, attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', place);
  }

  /* ---------- 대표 프로젝트: 카드가 차례로 올라오고, 화면 틀은 위에서 아래로 열린다 ---------- */
  reveal([...document.querySelectorAll('#flagList .flag')]);

  /* ---------- 스크롤 한 번에 한 번만 계산 ---------- */
  const hero = document.querySelector('.hero');
  const vtEls = () => VT ? [] : $$('.vt');
  let vts = vtEls(), ticking = false;
  function frame() {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    // 읽기
    const vtRects = vts.map(e => e.getBoundingClientRect());
    const doc = root.scrollHeight - vh;
    // 쓰기
    if (y < vh * 1.4) hero.style.setProperty('--hs', y.toFixed(1));
    if (!VT) {
      root.style.setProperty('--sp', clamp(y / Math.max(1, doc)).toFixed(4));
      vts.forEach((e, i) => { const r = vtRects[i]; if (r.bottom > -50 && r.top < vh + 50) e.style.setProperty('--vp', clamp((vh - r.top) / (vh + r.height)).toFixed(4)); });
    }
  }
  function schedule() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  addEventListener('hashchange', () => setTimeout(() => { vts = vtEls(); schedule(); }, 60));
  schedule();

  /* ---------- 상세 화면 ---------- */
  function detailFx() {
    const d = document.getElementById('detail');
    if (!d || d.hidden) return;
    words(d.querySelector('.d-top h1'));
    $$('.d-top > *', d).forEach((el, i) => el.style.setProperty('--i', i));
    requestAnimationFrame(() => requestAnimationFrame(() => { const h = d.querySelector('.d-top h1'); if (h) h.classList.add('in'); }));
    $$('.d-sec > h2', d).forEach(watchWords);
    $$('.d-sec', d).forEach(sec => reveal([...sec.children].filter(c => c.tagName !== 'H2')));
    reveal($$('.pair', d)); reveal($$('.dec > div', d), 'side');
    reveal($$('.d-meta > div', d), 'side');
    if (FINE) bindFine(d);
    schedule();
  }
  document.addEventListener('pf:detail', detailFx);
  detailFx();

  /* ---------- 마우스 효과(마우스가 있는 화면만) ---------- */
  function bindFine(scope) {
    // 자석 단추
    $$('.btn', scope).forEach(b => {
      if (b.dataset.mag || b.closest('.lightbox')) return; b.dataset.mag = '1';
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.28).toFixed(1) + 'px');
        b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.4).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
    });
    // 카드 기울이기 + 빛
    $$('.row, .way, .pair', scope).forEach(c => {
      if (c.dataset.tilt) return; c.dataset.tilt = '1'; c.classList.add('tilt');
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--rx', ((0.5 - y) * 7).toFixed(2) + 'deg'); c.style.setProperty('--ry', ((x - 0.5) * 9).toFixed(2) + 'deg');
        c.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); c.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
        c.classList.add('tilting');
      });
      c.addEventListener('pointerleave', () => { c.classList.remove('tilting'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });
  }
  if (FINE) {
    bindFine(document);
    // 커서: 점 + 따라오는 고리
    const dot = mk('div', 'cur cur-dot'), ring = mk('div', 'cur cur-ring'), label = mk('span');
    ring.append(label);
    [dot, ring].forEach(c => { c.setAttribute('aria-hidden', 'true'); document.body.append(c); });
    root.classList.add('has-cursor');
    const m = { x: -100, y: -100, rx: -100, ry: -100 };
    let moving = false;
    const tick = () => {
      m.rx += (m.x - m.rx) * 0.2; m.ry += (m.y - m.ry) * 0.2;
      dot.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`;
      ring.style.transform = `translate3d(${m.rx.toFixed(1)}px, ${m.ry.toFixed(1)}px, 0)`;
      moving = Math.abs(m.x - m.rx) + Math.abs(m.y - m.ry) > 0.3;
      if (moving) requestAnimationFrame(tick);
    };
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      m.x = e.clientX; m.y = e.clientY; root.classList.add('cur-on');
      if (!moving) { moving = true; requestAnimationFrame(tick); }
    }, { passive: true });
    document.addEventListener('pointerleave', () => root.classList.remove('cur-on'));
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('a, button, .band-tile');
      ring.classList.toggle('big', !!t);
      label.textContent = !t ? '' : t.closest('.gal-frame') ? '크게' : t.matches('.row, .band-tile') ? '보기' : '';
      ring.classList.toggle('lab', !!label.textContent);
    });
    addEventListener('pointerdown', () => ring.classList.add('down'));
    addEventListener('pointerup', () => ring.classList.remove('down'));
  }

  /* ---------- 인쇄: 숨겨진 것을 다 보이게 ---------- */
  addEventListener('beforeprint', () => {
    $$('.rv, .rw').forEach(el => el.classList.add('in'));
  });
})();
