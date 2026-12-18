/* 첫 화면 한 테이크: 사진 띠가 다 들어오면 글자 가림막을 풀어 포커스 테두리가 잘리지 않게 한다.
   한 번 본 뒤에는 표시를 남겨, 같은 방문 안에서 대문으로 돌아오면 연출 없이 완성된 화면이 바로 뜬다. */
(() => {
  const hero = document.querySelector('.hb-hero'), reel = document.querySelector('.push-reel');
  if (!hero) return;
  const done = () => { hero.classList.add('settled'); try { sessionStorage.setItem('hb-seen', '1'); } catch (e) {} };
  if (!reel || document.documentElement.classList.contains('hb-seen') || matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
  reel.addEventListener('animationend', e => { if (e.animationName === 'reelPush') done(); });
  setTimeout(done, 2600);
})();
