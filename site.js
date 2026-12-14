const DATA = window.PORTFOLIO;
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
const kindName = p => { const k = DATA.kinds.find(k => k.id === p.kind); return k.org ? `${k.name}, ${k.org}` : k.name; };
const bySlug = slug => DATA.projects.find(p => p.slug === slug);

/* ---------- 화면 크게 보기 ---------- */
const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
let lbList = [], lbAt = 0;
function lbShow(i) {
  lbAt = (i + lbList.length) % lbList.length;
  lbImg.src = lbList[lbAt].src;
  lbImg.alt = lbList[lbAt].cap;
  lbCap.textContent = `${lbList[lbAt].cap} (${lbAt + 1} / ${lbList.length})`;
}
function lbOpen(list, i) {
  lbList = list;
  lbShow(i);
  lb.showModal();
}
lb.addEventListener('click', e => {
  const act = e.target.dataset.lb;
  if (act === 'close' || e.target === lb) lb.close();
  if (act === 'prev') lbShow(lbAt - 1);
  if (act === 'next') lbShow(lbAt + 1);
});
lb.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') lbShow(lbAt - 1);
  if (e.key === 'ArrowRight') lbShow(lbAt + 1);
});

/* ---------- 화면 묶음: 큰 화면 하나 + 작은 화면 고르기 ---------- */
function gallery(images) {
  const box = el('div', 'gal');
  if (!images.length) return box;
  const frame = el('div', 'gal-frame');
  const cap = el('p', 'gal-cap');
  const thumbs = el('div', 'gal-thumbs');
  const big = [], small = [];
  function show(i) {
    big.forEach((b, k) => {
      b.classList.toggle('on', k === i);
      if (k === i && !b.firstChild.src) b.firstChild.src = images[k].src;
    });
    small.forEach((s, k) => s.setAttribute('aria-pressed', String(k === i)));
    cap.textContent = images[i].cap;
  }
  images.forEach((im, i) => {
    const b = el('button');
    b.type = 'button';
    b.setAttribute('aria-label', `${im.cap} 크게 보기`);
    const img = el('img');
    img.alt = im.cap;
    b.append(img);
    b.addEventListener('click', () => lbOpen(images, i));
    frame.append(b);
    big.push(b);

    const s = el('button');
    s.type = 'button';
    s.setAttribute('aria-label', im.cap);
    const t = el('img');
    t.src = im.src; t.alt = ''; t.loading = 'lazy';
    s.append(t);
    s.addEventListener('click', () => show(i));
    s.addEventListener('mouseenter', () => show(i));
    thumbs.append(s);
    small.push(s);
  });
  box.append(frame, cap);
  if (images.length > 1) box.append(thumbs);
  show(0);
  box.show = show; box.count = images.length; // 스크롤로 화면을 넘길 때 씀(assets/fx/motion.js)
  return box;
}

const bullets = items => {
  const ul = el('ul', 'bul');
  items.forEach(it => {
    const li = el('li', null, typeof it === 'string' ? it : it.text);
    if (it.sub && it.sub.length) li.append(bullets(it.sub));
    ul.append(li);
  });
  return ul;
};
const kv = pairs => {
  const dl = el('dl', 'kv');
  pairs.forEach(([k, v]) => {
    if (!v) return;
    const row = el('div');
    row.append(el('dt', null, k), el('dd', null, v));
    dl.append(row);
  });
  return dl;
};

/* ---------- 대표 프로젝트 ---------- */
const flagList = $('#flagList');
DATA.projects.filter(p => p.flagship).forEach(p => {
  const a = el('article', 'flag');
  const g = gallery(p.images.slice(0, 6));
  g.classList.add('flag-gal');
  const t = el('div');
  t.append(el('h3', null, p.name), el('p', 'flag-one', p.one), kv([['문제', p.problem], ['해결', p.solution]]));
  t.append(el('h4', null, '숫자'), bullets(p.facts));
  const more = el('a', 'btn btn-solid flag-more', '설계와 과정 자세히 보기');
  more.href = `#/p/${p.slug}`;
  t.append(more);
  a.append(g, t);
  flagList.append(a);
});

/* ---------- 목록: 회사의 나머지 시스템, 개인 프로젝트 ---------- */
function row(p) {
  const a = el('a', 'row');
  a.href = `#/p/${p.slug}`;
  const th = el('div', 'row-thumb');
  if (p.images.length) {
    const im = el('img');
    im.src = p.images[0].src; im.alt = '';
    th.append(im);
  } else {
    th.textContent = p.name.slice(0, 3);
  }
  const t = el('div');
  t.append(el('h3', null, p.name), el('p', null, p.one), kv([['문제', p.problem], ['해결', p.solution]]));
  a.append(th, t);
  return a;
}
DATA.projects.filter(p => p.kind === 'company' && !p.flagship).forEach(p => $('#companyRows').append(row(p)));
DATA.projects.filter(p => p.kind === 'personal').forEach(p => $('#personalRows').append(row(p)));

/* ---------- 상세 ---------- */
const home = $('#home'), detail = $('#detail');
function block(b) {
  if (b.t === 'p') return el('p', null, b.text);
  if (b.t === 'h') return el('h3', null, b.text);
  if (b.t === 'list') return bullets(b.items);
  if (b.t === 'pairs') {
    const box = el('div', 'pairs');
    b.items.forEach(it => {
      const d = el('div', 'pair');
      if (it.tag) d.append(el('p', 'pair-tag', it.tag));
      d.append(kv([['문제', it.problem], ['해결', it.solution]]));
      box.append(d);
    });
    return box;
  }
  if (b.t === 'dec') {
    const box = el('div', 'dec');
    b.items.forEach(it => {
      const d = el('div');
      const r = el('div');
      r.append(el('strong', null, it.title));
      if (it.why) r.append(el('p', null, it.why));
      d.append(el('span', 'dec-area', it.area || ''), r);
      box.append(d);
    });
    return box;
  }
  return el('div');
}
function renderDetail(p) {
  detail.replaceChildren();
  const top = el('div', 'wrap d-top');
  const back = el('a', 'd-back', '목록으로 돌아가기');
  back.href = '#top';
  const kind = el('span', p.kind === 'company' ? 'kind co' : 'kind', kindName(p));
  const kindLine = el('p', 'd-kind');
  kindLine.append(kind);
  top.append(back, kindLine, el('h1', null, p.title || p.name), el('p', 'd-one', p.summary || p.one));

  const grid = el('div', 'd-grid');
  const side = el('div');
  const meta = el('dl', 'd-meta');
  [['맡은 일', p.role], ['인원', p.people], ['운영', p.status], ['기술', (p.stack || []).join(', ')]].forEach(([k, v]) => {
    if (!v) return;
    const row = el('div');
    row.append(el('dt', null, k), el('dd', null, v));
    meta.append(row);
  });
  side.append(meta);
  if (p.links.length) {
    const links = el('div', 'd-links');
    p.links.forEach(l => {
      const a = el('a', 'btn', l.label);
      a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
      links.append(a);
    });
    side.append(links);
  }
  if (p.images.length) grid.append(gallery(p.images), side);
  else grid.append(side);
  top.append(grid);

  const body = el('div', 'wrap d-body');
  const toc = el('nav', 'd-toc');
  toc.setAttribute('aria-label', '이 페이지 목차');
  const col = el('div');
  p.sections.forEach((s, i) => {
    const sec = el('section', 'd-sec');
    sec.id = `s${i}`;
    sec.append(el('h2', null, s.h));
    s.blocks.forEach(b => sec.append(block(b)));
    col.append(sec);
    const a = el('a', null, s.h);
    a.href = `#s${i}`;
    a.addEventListener('click', e => { e.preventDefault(); sec.scrollIntoView(); });
    toc.append(a);
  });
  const at = DATA.projects.indexOf(p);
  const prev = DATA.projects[(at - 1 + DATA.projects.length) % DATA.projects.length];
  const next = DATA.projects[(at + 1) % DATA.projects.length];
  const nav = el('div', 'd-next');
  const pa = el('a', null, `이전: ${prev.name}`); pa.href = `#/p/${prev.slug}`;
  const na = el('a', null, `다음: ${next.name}`); na.href = `#/p/${next.slug}`;
  nav.append(pa, na);
  col.append(nav);
  body.append(toc, col);
  detail.append(top, body);
  spy([...col.querySelectorAll('.d-sec')], [...toc.children]);
  document.title = `${p.name} | 전학수 포트폴리오`;
}

/* 지금 보고 있는 구역을 메뉴에 표시 */
let spyOff = null;
function spy(sections, links) {
  if (spyOff) spyOff();
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const i = sections.indexOf(e.target);
      links.forEach((a, k) => a.classList.toggle('on', k === i));
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(s => io.observe(s));
  spyOff = () => io.disconnect();
}
const navLinks = [...document.querySelectorAll('.head-nav a')];
const navSections = navLinks.map(a => document.getElementById(a.getAttribute('href').slice(1)));
const navIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const i = navSections.indexOf(e.target);
    navLinks.forEach((a, k) => a.classList.toggle('on', k === i));
  });
}, { rootMargin: '-30% 0px -60% 0px' });
navSections.forEach(s => navIO.observe(s));
const head = $('.head');
addEventListener('scroll', () => head.classList.toggle('scrolled', scrollY > 8), { passive: true });

let homeY = 0, inDetail = false;
function route() {
  // 화면 전환 효과: 움직임 효과를 켠 경우(html.fx)에만
  if (document.startViewTransition && document.documentElement.classList.contains('fx') && (inDetail || location.hash.startsWith('#/p/'))) {
    document.startViewTransition(applyRoute);
  } else applyRoute();
}
function applyRoute() {
  const h = location.hash;
  const p = h.startsWith('#/p/') ? bySlug(h.slice(4)) : null;
  if (p) {
    if (!inDetail) homeY = scrollY;
    inDetail = true;
    renderDetail(p);
    home.hidden = true; detail.hidden = false;
    scrollTo({ top: 0, behavior: 'instant' });
    document.dispatchEvent(new Event('pf:detail'));
    return;
  }
  if (inDetail) {
    inDetail = false;
    detail.hidden = true; home.hidden = false;
    document.title = '전학수 포트폴리오';
    const target = h.length > 1 ? document.getElementById(h.slice(1)) : null;
    if (target && h !== '#top') target.scrollIntoView({ behavior: 'instant' });
    else scrollTo({ top: homeY, behavior: 'instant' });
  }
}
addEventListener('hashchange', route);
route();

/* ---------- 화면 밝기, PDF ---------- */
const root = document.documentElement, themeBtn = $('#themeBtn');
function applyTheme(t) {
  root.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? '밝은 화면' : '어두운 화면';
}
applyTheme(localStorage.getItem('theme') || 'light');
themeBtn.addEventListener('click', () => {
  const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', t);
  applyTheme(t);
});
$('#pdfBtn').addEventListener('click', () => window.print());
addEventListener('beforeprint', () => {
  document.querySelectorAll('img[loading="lazy"]').forEach(im => { im.loading = 'eager'; });
});
