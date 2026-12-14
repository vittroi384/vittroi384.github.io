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
  const headH = () => parseFloat(getComputedStyle(root).getPropertyValue('--head-h')) || 64;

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

  /* ---------- 숫자가 0부터 올라가게(단위가 붙은 숫자만) ---------- */
  const NUM = /\d{1,3}(?:,\d{3})+|\d+(?=\s?(?:건|개|명|곳|분|%|ms|요청))/g;
  const counters = new Set();
  function markNumbers(el) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const t = n.nodeValue; NUM.lastIndex = 0;
      if (!NUM.test(t)) return;
      NUM.lastIndex = 0;
      const frag = document.createDocumentFragment(); let at = 0, m;
      while ((m = NUM.exec(t))) {
        if (/[v.]$/.test(t.slice(0, m.index))) continue;
        frag.append(t.slice(at, m.index));
        const s = mk('span', 'cnt'); s.textContent = m[0]; s.dataset.to = m[0];
        frag.append(s); at = m.index + m[0].length;
      }
      frag.append(t.slice(at));
      n.replaceWith(frag);
    });
  }
  function count(el) {
    $$('.cnt', el).forEach(s => {
      const to = s.dataset.to, n = +to.replace(/,/g, ''), comma = to.includes(',');
      if (n < 2) return;
      const job = { s, to, done: false };
      counters.add(job);
      const t0 = performance.now(), dur = 1300 + Math.min(900, n / 40);
      const step = now => {
        if (job.done) return;
        const k = clamp((now - t0) / dur), v = Math.round(n * (1 - Math.pow(1 - k, 4)));
        s.textContent = comma ? v.toLocaleString('en-US') : String(v);
        if (k < 1) requestAnimationFrame(step); else { s.textContent = to; job.done = true; counters.delete(job); }
      };
      requestAnimationFrame(step);
    });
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
        if (el.querySelector('.cnt')) count(el);
        // 다 나타난 뒤에는 원래 스타일(마우스 올림 효과 등)로 돌려놓는다
        if (el.classList.contains('rv')) setTimeout(() => el.classList.remove('rv', 'rv-wipe', 'rv-side', 'in'), 1700 + (+el.style.getPropertyValue('--i') || 0) * 90);
      });
      targets.delete(e.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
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
  $$('.running a').forEach((a, i) => {
    const on = () => window.FXScene && FXScene.hub(i), off = () => window.FXScene && FXScene.hub(-1);
    a.addEventListener('pointerenter', on); a.addEventListener('pointerleave', off);
    a.addEventListener('focus', on); a.addEventListener('blur', off);
  });

  /* ---------- 홈 구역들 ---------- */
  $$('.sec > .wrap > h2').forEach(watchWords);
  $$('.sec-lead, .sub').forEach(el => reveal([el]));
  reveal($$('.way'));
  $$('.way').forEach(markNumbers);
  reveal($$('#companyRows .row')); reveal($$('#personalRows .row'));
  reveal($$('.row-thumb'), 'wipe');
  reveal($$('.time > li'), 'side');
  reveal($$('.certs li')); reveal($$('.skills > div')); reveal($$('.contact-list li'), 'side');
  $$('.flag .bul').forEach(markNumbers);
  $$('.flag .bul').forEach(b => watch(b, b));

  /* ---------- 화면 띠: 모든 화면을 두 줄로 흘려 보낸다(꾸밈, 같은 화면은 각 프로젝트 안에도 있음) ---------- */
  const DATA = window.PORTFOLIO;
  const shots = [];
  if (DATA) DATA.projects.forEach(p => p.images.slice(0, 3).forEach(im => { if (!/architecture|erd/i.test(im.src)) shots.push({ ...im, slug: p.slug, name: p.name }); }));
  let band = null;
  if (shots.length >= 8) {
    band = mk('div', 'band');
    band.setAttribute('aria-hidden', 'true');
    const half = Math.ceil(shots.length / 2);
    [shots.slice(0, half), shots.slice(half)].forEach((list, r) => {
      const row = mk('div', 'band-row vt' + (r ? ' rev' : ''));
      list.forEach(s => {
        const tile = mk('figure', 'band-tile');
        const img = mk('img'); img.src = s.src; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
        const cap = mk('figcaption'); cap.textContent = s.name.replace(/ (시스템|강사 급여정산 시스템)$/, '');
        tile.append(img, cap);
        tile.addEventListener('click', () => { location.hash = '#/p/' + s.slug; });
        row.append(tile);
      });
      band.append(row);
    });
    document.getElementById('company').after(band);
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

  /* ---------- 대표 프로젝트: 화면에 고정해 두고 카드를 한 장씩 넘긴다(넓은 화면) ---------- */
  const flagList = document.getElementById('flagList');
  const flags = $$('.flag', flagList);
  const storyMQ = matchMedia('(min-width: 1001px) and (min-height: 620px)');
  let story = null;
  function buildStory() {
    if (story || !storyMQ.matches || flags.length < 2) return;
    const stage = mk('div', 'story-stage'), rail = mk('div', 'story-rail');
    rail.setAttribute('aria-hidden', 'true');
    flags.forEach((f, i) => {
      stage.append(f); f.style.setProperty('--z', i + 1);
      const b = mk('button'); b.type = 'button'; b.tabIndex = -1;
      b.textContent = f.querySelector('h3').textContent; b.append(mk('i'));
      b.addEventListener('click', () => goCard(i, 'smooth'));
      rail.append(b);
    });
    stage.append(rail);
    flagList.style.setProperty('--n', flags.length);
    flagList.append(stage);
    flagList.classList.add('story');
    story = { stage, rail: [...rail.children], shown: flags.map(() => 0) };
    // 카드 안 글이 화면 높이에 다 안 들어가면 고정하지 않는다
    if (flags.some(f => { const t = f.lastElementChild; return t.scrollHeight > t.clientHeight + 2; })) teardownStory();
  }
  function teardownStory() {
    if (!story) return;
    flags.forEach(f => { flagList.append(f); ['--z', '--in', '--out'].forEach(v => f.style.removeProperty(v)); });
    story.stage.remove(); flagList.classList.remove('story'); story = null;
  }
  function trackGeom() {
    const r = flagList.getBoundingClientRect(), h = headH();
    return { top: r.top + scrollY - h, D: r.height - (innerHeight - h) };
  }
  function goCard(i, behavior) {
    const g = trackGeom();
    scrollTo({ top: g.top + (i + 0.02) / flags.length * g.D, behavior });
  }
  flagList.addEventListener('focusin', e => {
    if (!story) return;
    const i = flags.indexOf(e.target.closest('.flag'));
    const u = currentU();
    if (i >= 0 && (u < i - 0.01 || u >= i + 0.7)) goCard(i, 'instant');
  });
  let lastU = 0;
  const currentU = () => lastU;
  function updateStory() {
    if (!story) return;
    const r = flagList.getBoundingClientRect(), h = headH();
    const D = r.height - (innerHeight - h), n = flags.length;
    const u = Math.min(n - 0.001, clamp((h - r.top) / D) * n);
    lastU = u;
    flags.forEach((f, i) => {
      const inn = i === 0 ? 0 : clamp((i - u) / 0.3), out = i === n - 1 ? 0 : clamp((u - i - 0.7) / 0.3);
      f.style.setProperty('--in', inn.toFixed(4)); f.style.setProperty('--out', out.toFixed(4));
      story.rail[i].style.setProperty('--rp', clamp(u - i).toFixed(3));
      story.rail[i].classList.toggle('on', Math.floor(u) === i);
      // 이 카드가 맨 위에 있는 동안 화면을 차례로 넘긴다
      const g = f.querySelector('.gal');
      if (g && g.show && Math.floor(u) === i) {
        const k = Math.min(g.count - 1, Math.floor(clamp((u - i) / 0.7) * g.count));
        if (k !== story.shown[i]) { story.shown[i] = k; g.show(k); }
      }
    });
  }
  buildStory();
  if (!story) reveal(flags);
  storyMQ.addEventListener('change', () => { if (storyMQ.matches) buildStory(); else { teardownStory(); } schedule(); });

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
    updateStory();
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

  /* ---------- 인쇄: 숨겨진 것·세는 중인 숫자를 다 끝낸다 ---------- */
  addEventListener('beforeprint', () => {
    counters.forEach(j => { j.done = true; j.s.textContent = j.to; }); counters.clear();
    $$('.rv, .rw').forEach(el => el.classList.add('in'));
  });
})();
