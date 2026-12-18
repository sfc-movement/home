/* 머리글이 첫 화면 사진 위에 있는 동안에는 투명하게(흰 로고), 벗어나면 흰 바탕(True Blue 로고)으로 바꾼다. */
(() => {
  const top = document.getElementById('top'), hc = document.querySelector('.hc');
  if (!top || !hc) return;
  let raf = 0;
  const check = () => {
    raf = 0;
    top.classList.toggle('on-hero', hc.getBoundingClientRect().bottom > top.offsetHeight + 4);
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(check); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  check();
})();
