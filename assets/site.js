/* 공통: 메뉴(머리띠·메가메뉴·서랍·바닥 사이트맵).
   이 파일은 build.py 가 src/site.js 에서 만든다. 메뉴는 content/story.json·channels.json 에서 자동으로 채워진다 — 직접 고치지 말 것. */
window.SITE = (() => {
  const MENU = [{"t": "SFC 소개", "d": "어떤 운동인가", "items": [{"t": "SFC가 처음이라면", "href": "first.html", "own": 1}, {"t": "역사", "href": "history.html", "own": 1}, {"t": "비전", "href": "vision.html", "own": 1}, {"t": "정체성", "href": "identity.html", "own": 1}, {"t": "조직", "href": "org.html", "own": 1}]}, {"t": "사역", "d": "캠퍼스에서 삶의 모든 영역까지", "items": [{"t": "대학청년", "href": "ministry.html#univ", "own": 1}, {"t": "교회청소년", "href": "ministry.html#church", "own": 1}, {"t": "선교", "href": "ministry.html#mission", "own": 1}, {"t": "영역", "href": "ministry.html#field", "own": 1}, {"t": "훈련", "href": "ministry.html#training", "own": 1}, {"t": "출판", "href": "ministry.html#publish", "own": 1}, {"t": "사역 스케치", "href": "sketch.html", "own": 1}]}, {"t": "학생조직", "d": "학생들이 스스로 꾸려 가는 자치 조직", "items": [{"t": "전국학생신앙운동", "href": "students.html", "own": 1}, {"t": "75대 운영위원", "href": "students-committee.html", "own": 1}, {"t": "교회연합", "href": "soon.html?t=churchunion", "own": 1}, {"t": "학원연합", "href": "https://sfc-movement.github.io/cyam/union-members.html"}]}, {"t": "후원", "d": "간사들의 사역에 동역하는 길", "items": [{"t": "후원", "href": "sponsor.html", "own": 1}, {"t": "CMS 신청", "href": "https://www.ihappynanum.com/Nanum/B/5M089JXSUG"}, {"t": "지부별 사역서신", "href": "sponsor.html#letters", "own": 1}]}, {"t": "함께하기", "d": "대회와 프로그램, 그리고 가까운 캠퍼스", "items": [{"t": "중고생대회", "href": "join.html#youth", "own": 1}, {"t": "대학생대회", "href": "join.html#univ-conf", "own": 1}, {"t": "리더십컨퍼런스", "href": "join.html#leadership", "own": 1}, {"t": "비전트립", "href": "vision-trip.html", "own": 1}, {"t": "엡셔너리", "href": "apsionary.html", "own": 1}, {"t": "우리 학교 SFC 찾기", "href": "https://campus.sfc.or.kr/"}, {"t": "대학생 가입 신청", "href": "apply.html", "own": 1}]}, {"t": "이음", "d": "SFC의 채널과 앱을 한곳에서", "items": [{"t": "SFConnect 앱", "href": "index.html#go", "own": 1}, {"t": "우리 학교 SFC 찾기", "href": "https://campus.sfc.or.kr/"}, {"t": "대회정보사이트", "href": "https://hanrimrnf-star.github.io/sfc-winter/"}, {"t": "대학청년사역부", "href": "https://sfc-movement.github.io/cyam/"}, {"t": "영역운동", "href": "https://sfc-movement.github.io/field/"}, {"t": "출판부", "href": "https://blog.naver.com/studentforchrist"}, {"t": "유튜브", "href": "https://www.youtube.com/@sfcorkr"}, {"t": "인스타그램", "href": "https://www.instagram.com/sfc.movement/"}, {"t": "웹진", "href": "https://webzine.sfc.or.kr/"}, {"t": "SFC 블로그", "href": "https://blog.sfc.or.kr/"}, {"t": "SFC 총동문회", "href": "https://wiigle.com/sfc"}, {"t": "구홈페이지", "href": "https://sfc.or.kr/"}]}];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const link = (i, cls='') => i.href
    ? `<a class="${cls}${i.own?'':' ext'}" href="${esc(i.href)}">${esc(i.t)}</a>`
    : `<a class="${cls} soon" href="#" data-soon="${esc(i.t)}">${esc(i.t)}</a>`;

  // 하위메뉴 한 줄: kids 가 있으면 묶음 제목 + 들여쓴 하위 목록
  const row = i => i.kids
    ? `<li class="grp"><span class="grp-t">${esc(i.t)}</span><ul>${i.kids.map(k => `<li>${link(k)}</li>`).join('')}</ul></li>`
    : `<li>${link(i)}</li>`;
  const top = document.getElementById('top'), gnb = document.getElementById('gnb');
  const here = document.body.dataset.menu;
  gnb.innerHTML = MENU.map((m, i) => `<li${m.t===here?' class="on"':''}>
    <button type="button" class="gnb-t" aria-expanded="false" aria-controls="sub${i}">${esc(m.t)}</button>
    <ul class="sub" id="sub${i}">${m.items.map(row).join('')}</ul></li>`).join('');
  const items = [...gnb.children];
  // 강조 바: 모든 페이지에서 누른 메뉴로만 미끄러지듯 이동, 닫히면 숨김 (현재 페이지 메뉴는 파란 글씨로만 표시)
  const bar = document.createElement('li'); bar.className = 'gnb-bar'; bar.setAttribute('aria-hidden', 'true'); gnb.append(bar);
  let sel = null;
  const place = () => {
    const li = sel;
    items.forEach(x => x.classList.toggle('sel', x === sel));
    gnb.classList.toggle('picking', !!sel);
    if (!li) { bar.style.opacity = 0; return; }
    if (bar.style.opacity !== '1' && !bar.style.width) { bar.style.transition = 'none'; requestAnimationFrame(() => bar.style.transition = ''); }
    bar.style.left = li.offsetLeft + 'px'; bar.style.width = li.offsetWidth + 'px'; bar.style.opacity = 1;
  };
  const shut = li => { li.classList.remove('open'); li.firstElementChild.setAttribute('aria-expanded', 'false'); if (sel === li) { sel = null; place(); } };
  const closeAll = except => items.forEach(li => { if (li !== except) shut(li); });
  items.forEach(li => {
    const btn = li.firstElementChild; let t;
    const open = () => { clearTimeout(t); closeAll(li); li.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); };
    const close = () => { t = setTimeout(() => shut(li), 140); };
    li.addEventListener('mouseenter', open); li.addEventListener('mouseleave', close);
    btn.addEventListener('click', () => { if (sel === li) return shut(li); open(); sel = li; place(); });
    li.addEventListener('focusout', e => { if (!li.contains(e.relatedTarget)) close(); });
  });
  place(); addEventListener('resize', place); document.fonts && document.fonts.ready.then(place);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  document.addEventListener('click', e => { if (!gnb.contains(e.target)) closeAll(); });

  const drawer = document.getElementById('drawer'), burger = document.getElementById('burger');
  drawer.innerHTML = MENU.map(m => `<details name="drawer-menu"${m.t===here?' open':''}><summary>${esc(m.t)}</summary><ul>${m.items.map(row).join('')}</ul></details>`).join('');
  // 서랍 메뉴: 하나를 열면 나머지는 닫힘 (name 속성 미지원 브라우저 대비)
  const folds = [...drawer.querySelectorAll('details')];
  folds.forEach(d => d.addEventListener('toggle', () => { if (d.open) folds.forEach(o => { if (o !== d) o.open = false; }); }));
  burger.addEventListener('click', () => {
    const o = drawer.classList.toggle('open');
    burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? '메뉴 닫기' : '메뉴 열기');
  });

  document.getElementById('map').innerHTML = MENU.map(m => `<div><h4>${esc(m.t)}</h4>${m.items.flatMap(i => i.kids ? [{t:i.t, grp:1}, ...i.kids.map(k => ({...k, kid:1}))] : [i]).map(i => i.grp ? `<span class="grp-t">${esc(i.t)}</span>` : i.href ? `<a${i.kid?' class="kid"':''} href="${esc(i.href)}">${esc(i.t)}</a>` : `<a${i.kid?' class="kid"':''} href="#" data-soon="${esc(i.t)}">${esc(i.t)}</a>`).join('')}</div>`).join('');

  const toast = document.getElementById('toast'); let tt;
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-soon]'); if (!a) return; e.preventDefault();
    toast.textContent = `‘${a.dataset.soon}’ 페이지는 준비 중이에요`; toast.classList.add('show');
    clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 2200);
  });
  // 다른 사이트로 나가는 링크는 모두 새 창으로
  const isExt = a => a.href && /^https?:/.test(a.getAttribute('href') || '') && a.host !== location.host;
  const toNew = a => { a.target = '_blank'; a.rel = 'noopener'; };
  document.querySelectorAll('a[href]').forEach(a => isExt(a) && toNew(a));
  const curTab = document.querySelector('.lnb [aria-current="page"]');
  if (curTab) curTab.scrollIntoView({ block: 'nearest', inline: 'center' });
  return {MENU, esc, link, row};
})();
