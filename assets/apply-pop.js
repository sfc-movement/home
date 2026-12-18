/* 메인 팝업: 가입 신청 페이지로 바로 보낸다. 끝나는 날이 지나면 뜨지 않고, '오늘 하루 보지 않기'는 그날 자정까지. */
(() => {
  const END = '2027-03-31';                 // 이 날까지 띄운다(이 날 포함)
  const KEY = 'sfc-apply-pop-hide';
  const pop = document.getElementById('apPop'); if (!pop) return;
  const today = new Date(), ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  if (ymd(today) > END) return;
  try { if (localStorage.getItem(KEY) === ymd(today)) return; } catch (e) {}
  const prev = document.activeElement;
  const close = hideToday => {
    if (hideToday) try { localStorage.setItem(KEY, ymd(today)); } catch (e) {}
    pop.classList.remove('on'); setTimeout(() => { pop.hidden = true; }, 250);
    document.removeEventListener('keydown', onKey);
    if (prev && prev.focus) prev.focus();
  };
  const onKey = e => { if (e.key === 'Escape') close(false); };
  pop.querySelector('[data-close]').onclick = () => close(false);
  pop.querySelector('[data-today]').onclick = () => close(true);
  pop.onclick = e => { if (e.target === pop) close(false); };
  // 첫 화면 제목이 다 나온 뒤에 띄운다
  setTimeout(() => {
    pop.hidden = false; requestAnimationFrame(() => pop.classList.add('on'));
    pop.querySelector('.ap-pop-go').focus({ preventScroll: true });
    document.addEventListener('keydown', onKey);
  }, document.documentElement.classList.contains('hb-seen') ? 400
     : document.querySelector('.hc.intro-light') ? 3600 : document.querySelector('.hc.intro') ? 2900 : 2200);
})();
