/* '80년의 행렬' 스크롤 연출: 구간을 지나는 비율(0~1)에 따라 판의 기울기와 줄의 이동을 정한다.
   처음 35% 동안 판이 펴지고(기울기·투명도), 전체 구간 동안 줄들이 서로 반대로 흐른다. */
(() => {
  const sec = document.querySelector('.px'); if (!sec) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const stage = sec.querySelector('.px-stage'), head = sec.querySelector('.px-head');
  const rows = [...sec.querySelectorAll('.px-row')];
  const mobile = matchMedia('(max-width: 760px)');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let raf = 0;
  const draw = () => {
    raf = 0;
    const r = sec.getBoundingClientRect(), span = r.height - innerHeight;
    const p = clamp(-r.top / span, 0, 1);                 // 0: 구간 시작, 1: 구간 끝
    const t = clamp(p / .35, 0, 1), e = 1 - Math.pow(1 - t, 3); // 펴지는 단계(감속)
    if (!mobile.matches) {
      stage.style.setProperty('--rx', (12 * (1 - e)).toFixed(2) + 'deg');
      stage.style.setProperty('--rz', (14 * (1 - e)).toFixed(2) + 'deg');
      stage.style.setProperty('--ty', (-160 * (1 - e)).toFixed(1) + 'px');
      stage.style.setProperty('--op', (.25 + .75 * e).toFixed(3));
    }
    head.style.setProperty('--hd', clamp((p - .22) / .18, 0, 1).toFixed(3));
    const x = (mobile.matches ? 260 : 520) * p;
    rows.forEach(row => row.style.setProperty('--x', x.toFixed(1) + 'px'));
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  draw();
})();
