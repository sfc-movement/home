/* SFC의 상징(로고·배지·학신가): 줄을 고르면 왼쪽 그림이 그 부분을 보여 준다.
   세 칸이 같은 틀을 쓴다. 자동 재생은 배지(data-auto) 한 곳만 — 페이지의 움직임은 하나로 둔다.
   넓은 화면은 줄을 눌러 고르고, 좁은 화면은 읽는 줄을 따라간다. */
(() => {
  const still = matchMedia('(prefers-reduced-motion:reduce)'), narrow = matchMedia('(max-width:900px)');
  const sub = document.querySelector('.ab-tabs');
  const fit = () => { if (sub) document.documentElement.style.setProperty('--bd-top', Math.round((parseFloat(getComputedStyle(sub).top) || 0) + sub.offsetHeight) + 'px'); };
  addEventListener('resize', fit); fit();

  document.querySelectorAll('.bd').forEach(bd => {
    const rows = [...bd.querySelectorAll('.bd-row')], ctl = bd.querySelector('.bd-ctl'), lab = ctl && ctl.querySelector('.t');
    const DUR = 5500; let step = 0, timer = 0, played = false;
    bd.style.setProperty('--bd-dur', DUR + 'ms');
    const show = n => { step = n; bd.dataset.step = n; rows.forEach((r, i) => r.setAttribute('aria-pressed', i + 1 === n)); };
    const stop = () => { clearTimeout(timer); bd.classList.remove('playing', 'bd-intro'); if (lab) lab.textContent = step ? '이어서 보기' : '처음부터 보기'; };
    const tick = () => { timer = setTimeout(() => { if (step >= rows.length) { show(0); stop(); } else { show(step + 1); tick(); } }, DUR); };
    const go = () => { show(step === 0 || step >= rows.length ? 1 : step); bd.classList.add('playing'); lab.textContent = '멈춤'; clearTimeout(timer); tick(); };
    // 배지 칸은 처음 한 번, 배지가 완성되는 모습을 먼저 보여 준 뒤 일곱 줄로 넘어간다.
    let intro = bd.hasAttribute('data-intro');
    const play = () => {
      if (!intro || step) return go();
      intro = false; show(0); bd.classList.add('playing', 'bd-intro'); lab.textContent = '멈춤'; clearTimeout(timer);
      timer = setTimeout(() => { bd.classList.remove('bd-intro'); go(); }, 5600);
    };
    if (ctl) ctl.onclick = () => bd.classList.contains('playing') ? stop() : play();
    rows.forEach((r, i) => r.onclick = () => { stop(); show(step === i + 1 && !narrow.matches ? 0 : i + 1); if (lab) lab.textContent = step ? '이어서 보기' : '처음부터 보기'; });
    if (bd.hasAttribute('data-auto') && ctl) {
      new IntersectionObserver(es => es.forEach(en => {
        if (narrow.matches || still.matches) return;
        if (en.isIntersecting && !played) { played = true; play(); }
        else if (!en.isIntersecting && bd.classList.contains('playing')) stop();
      }), { threshold: .45 }).observe(bd.querySelector('.bd-grid'));
    }
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!narrow.matches || !en.isIntersecting) return; stop(); show(rows.indexOf(en.target) + 1);
    }), { rootMargin: '-46% 0px -46% 0px' });
    rows.forEach(r => io.observe(r));
    show(0);
  });
})();
