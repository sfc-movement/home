/* 사역 스케치 목록 — 새 스케치는 맨 위에 한 편씩 추가한다.
   href가 http로 시작하면 다른 사역부 사이트의 스케치(새 창). img는 16:9로 잘려 보인다. */
const SKETCHES = [
  { href: 'sketch-2027-staff.html', img: 'assets/img/sketch/2027-staff/group.jpg',
    title: '2027 신입간사훈련 개원예배', date: '2026-12-21', min: '훈련',
    sum: '다섯 명의 신입간사가 7주 집중훈련을 시작했습니다. 송재홍 목사가 에스라 7:10을 본문으로 설교했습니다.' },
  { href: 'https://sfc-movement.github.io/cyam/conf-53.html', img: 'assets/img/sketch/conf-53.jpg',
    title: '제53회 전국SFC 대학생대회 「우리가 사랑하자」', date: '2026-07-04', min: '대학청년',
    sum: '호서대학교 아산캠퍼스에서 4박 5일 동안 열린 대학생대회 스케치입니다.' }
];
(() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const d = s => s.replaceAll('-', '.');
  const ext = h => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';
  const card = k => `<li><a class="sk-card" href="${esc(k.href)}"${ext(k.href)}>
    <span class="sk-ph"><img src="${esc(k.img)}" alt="" loading="lazy"></span>
    <span class="sk-tx"><span class="sk-meta">${esc(k.min)} · <time datetime="${k.date}">${d(k.date)}</time></span><b>${esc(k.title)}</b><span class="sk-sum">${esc(k.sum)}</span></span></a></li>`;
  const list = document.getElementById('sk-list');
  if (list) list.innerHTML = SKETCHES.map(card).join('');
  const latest = document.getElementById('sk-latest');
  if (latest && SKETCHES[0]) latest.innerHTML = `<ul class="sk-one">${card(SKETCHES[0])}</ul>`;
})();
