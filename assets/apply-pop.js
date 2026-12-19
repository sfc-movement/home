/* 메인 팝업: 'SFC가 처음이라면' 페이지로 안내한다. 처음 방문할 때 한 번만 띄우고(같은 기기·브라우저 기준), 끝나는 날이 지나면 뜨지 않는다. */
(() => {
  const END = '2027-03-31';                 // 이 날까지 띄운다(이 날 포함)
  const KEY = 'sfc-first-pop-seen';
  const pop = document.getElementById('apPop'); if (!pop) return;
  const today = new Date(), ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  if (ymd(today) > END) return;
  try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
  const prev = document.activeElement;
  const close = () => {
    pop.classList.remove('on'); setTimeout(() => { pop.hidden = true; }, 250);
    document.removeEventListener('keydown', onKey);
    if (prev && prev.focus) prev.focus();
  };
  const onKey = e => { if (e.key === 'Escape') close(); };
  pop.querySelector('[data-close]').onclick = close;
  pop.onclick = e => { if (e.target === pop) close(); };
  // 첫 화면 제목이 다 나온 뒤에 띄우고, 띄운 순간 '봤음'으로 기록한다
  setTimeout(() => {
    try { localStorage.setItem(KEY, ymd(today)); } catch (e) {}
    pop.hidden = false; requestAnimationFrame(() => pop.classList.add('on'));
    pop.querySelector('.ap-pop-go').focus({ preventScroll: true });
    document.addEventListener('keydown', onKey);
  }, document.documentElement.classList.contains('hb-seen') ? 400 : 2200);
})();
