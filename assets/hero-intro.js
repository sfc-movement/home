/* 첫 화면 등장 연출: 첫 사진이 준비되면 시작한다.
   data-once가 있으면 같은 방문 안에서는 한 번만 보여 주고, 그다음부터는 완성된 화면을 바로 띄운다. */
(() => {
  const hc = document.querySelector('.hc.intro');
  if (!hc) return;
  const once = hc.hasAttribute('data-once');
  let seen = false;
  try { seen = once && sessionStorage.getItem('hc-intro') === '1'; } catch (e) {}
  if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) { hc.classList.add('done'); return; }

  let started = false;
  const start = () => {
    if (started) return; started = true;
    requestAnimationFrame(() => hc.classList.add('play'));
    if (once) { try { sessionStorage.setItem('hc-intro', '1'); } catch (e) {} }
  };
  const first = hc.querySelector('.hc-bg img.on');
  if (!first || (first.complete && first.naturalWidth)) start();
  else { first.addEventListener('load', start, { once: true }); first.addEventListener('error', start, { once: true }); }
  setTimeout(start, 1500);
})();
