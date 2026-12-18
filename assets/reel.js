/* 첫 화면 사진 띠: 멈춤/재생 버튼. 움직임은 CSS가 맡고, 동작 줄이기 설정이면 처음부터 멈춰 있다. */
(() => {
  const reel = document.querySelector('.reel'); if (!reel) return;
  const btn = reel.querySelector('.reel-toggle');
  btn.addEventListener('click', () => {
    const on = reel.classList.toggle('paused');
    btn.setAttribute('aria-pressed', on);
  });
})();
