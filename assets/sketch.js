/* 사역 스케치: 따라오는 탭 표시와 가운데가 커지는 사진 넘김 */
(() => {
  const tabs = [...document.querySelectorAll('.ab-tabs a')];
  const io = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return;
    tabs.forEach(a => a.getAttribute('href') === '#' + en.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }),
    { rootMargin: '-35% 0px -60% 0px' });
  tabs.forEach(a => { const s = document.querySelector(a.getAttribute('href')); s && io.observe(s); });
})();
(() => {
  const tr = document.getElementById('sktrack'); if (!tr) return;
  const ss = [...tr.children], cnt = document.getElementById('skcount'); let i = 0;
  const go = n => { i = (n + ss.length) % ss.length; ss.forEach((s, k) => s.classList.toggle('on', k === i));
    const s = ss[i]; tr.style.transform = `translateX(${tr.parentNode.clientWidth / 2 - (s.offsetLeft + s.offsetWidth / 2)}px)`;
    cnt.textContent = `${i + 1} / ${ss.length}`; };
  document.getElementById('skprev').onclick = () => go(i - 1); document.getElementById('sknext').onclick = () => go(i + 1);
  ss.forEach((s, k) => s.onclick = () => go(k)); addEventListener('resize', () => go(i)); go(0);
})();
(() => {
  const g = document.getElementById('skgal'), b = document.getElementById('skmore'); if (!g || !b) return;
  b.onclick = () => { const o = g.classList.toggle('open'); b.textContent = o ? '사진 접기' : '사진 더 보기'; };
})();
