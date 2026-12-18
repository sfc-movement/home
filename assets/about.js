/* SFC 소개 시안 B: 따라오는 탭 표시 + 역사의 큰 연도 바꾸기. 스크롤을 붙잡지 않는다. */
(() => {
  const tabs = [...document.querySelectorAll('.ab-tabs a')];
  const secs = tabs.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const mark = id => tabs.forEach(a => a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  const io = new IntersectionObserver(es => es.forEach(en => en.isIntersecting && mark(en.target.id)), { rootMargin: '-35% 0px -60% 0px' });
  secs.forEach(s => io.observe(s));
  // 맨 위로 돌아오면 탭 표시를 지운다
  if (secs.length) addEventListener('scroll', () => { if (secs[0].getBoundingClientRect().top > innerHeight * .4) tabs.forEach(a => a.removeAttribute('aria-current')); }, { passive: true });

  const now = document.getElementById('tl-now');
  const evs = [...document.querySelectorAll('.ev')];
  if (!now || !evs.length) return;
  document.documentElement.classList.add('js');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = null, t;
  const units = s => [...s].reduce((n, ch) => n + (/[0-9–-]/.test(ch) ? .6 : ch === ' ' ? .3 : 1), 0) + .15;
  const put = y => { now.textContent = y; now.style.setProperty('--u', units(y)); };
  const show = ev => {
    if (ev === cur) return;
    cur && cur.classList.remove('on');
    ev.classList.add('on'); cur = ev;
    const y = ev.dataset.y;
    if (still) { put(y); return; }
    clearTimeout(t); now.classList.add('swap');
    t = setTimeout(() => { put(y); now.classList.remove('swap'); }, 160);
  };
  show(evs[0]);
  const eo = new IntersectionObserver(es => es.forEach(en => en.isIntersecting && show(en.target)), { rootMargin: '-40% 0px -55% 0px' });
  evs.forEach(e => eo.observe(e));
})();
