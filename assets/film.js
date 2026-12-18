/* SFC 역사 필름: 옛 사진 속에 놓인 인화 사진·종이 구멍을 지나 다음 시대로 들어가는 한 테이크.
   역사 페이지 첫머리(.hs)에서는 스크롤이 카메라다. 내려가면 사진 속으로 들어가고, 올라가면 되돌아 나온다.
   연도·제목·설명이 장면에 맞춰 바뀌고, '이 시기 자세히 읽기'가 아래 연대표의 그 대목으로 잇는다.
   '음악과 함께 영상으로 보기'는 같은 장면을 자동 재생(음악 포함)으로 화면 가득 보여 준다.
   동작 줄이기 설정이면 고정·확대 없이 장면을 버튼으로 넘겨 본다. */
(() => {
  const host = document.querySelector('.hs');
  if (!host) return;
  const IMG = 'assets/img/film/', BGM = 'assets/audio/film-bgm.mp3';
  const W = 1600, H = 900;
  const PAPER = {
    creed: { src: 'creed-hole.png', ar: 808 / 1110, hole: [0.2703, 0.5025, 0.4595, 0.354] },
    haksinga: { src: 'haksinga-hole.png', ar: 844 / 626, hole: [0.1502, 0.404, 0.6997, 0.2915] }
  };
  const SC = [
    { img: 's1.jpg', year: '1945', tone: 'grayscale(1) sepia(.42) contrast(1.08) brightness(.96)', body: '해방 뒤 부산 제일영도교회 한명동 목사의 사택에 학생들이 매주 토요일 모여 기도하기 시작했습니다.', ev: 'ev-1945', line: '회개의 기도에서 시작된 운동', portal: { type: 'print', cx: 1150, cy: 585, w: 540, rot: -6 }, props: [{ k: 'watch', x: 150, y: -10, s: 230 }] },
    { img: 's2.jpg', year: '1952', tone: 'grayscale(1) sepia(.42) contrast(1.08) brightness(.96)', body: '한국전쟁 중이던 1952년 7월, 제6회 수양회에서 창립전국대회를 열고 ‘중앙학생신앙운동’을 출범했습니다.', ev: 'ev-1951', line: '전쟁 중 하기수양회에서 전국 운동으로', portal: { type: 'paper', paper: 'creed', cx: 470, cy: 560, w: 500, rot: 4 }, props: [{ k: 'lens', x: 1180, y: 90, s: 260 }] },
    { img: 's3.jpg', year: '1950–60년대', tone: 'grayscale(1) sepia(.44) contrast(1.08) brightness(.98)', body: '1963년 정기대회의 청원으로 전국 교회가 SFC 주일을 지키게 되었습니다.', ev: 'ev-1960s', line: '교회가 함께 지킨 수양회', portal: { type: 'print', cx: 1140, cy: 430, w: 520, rot: 5 }, props: [{ k: 'camera', x: 120, y: 560, s: 270 }] },
    { img: 's4.jpg', year: '1960년대', tone: 'grayscale(1) sepia(.46) contrast(1.07) brightness(1)', body: '1968년 1월, 20주년 동기수양회에서 학신가가 처음 불렸습니다.', ev: 'ev-1960s', line: '학생복 차림으로 모인 동기수양회', portal: { type: 'print', cx: 430, cy: 600, w: 500, rot: -4 }, props: [{ k: 'watch', x: 1250, y: -10, s: 210 }] },
    { img: 's5.jpg', year: '1975', tone: 'grayscale(1) sepia(.52) contrast(1.06) brightness(1.05)', body: '1974년 제1회 전국대학생대회가 열렸고, 1975년에는 교단 분열로 SFC도 나뉘는 아픔을 겪었습니다.', ev: 'ev-1970s', line: '제32회 동기수양회와 전국 위원들', portal: { type: 'paper', paper: 'haksinga', cx: 1130, cy: 470, w: 470, rot: -5 }, props: [{ k: 'lens', x: 140, y: 520, s: 240 }] },
    { img: 's6.jpg', year: '1986', tone: 'grayscale(.55) sepia(.22) contrast(1.05) brightness(1.05)', body: '1983년 ‘학원SFC 선언문’은 학원에서 그리스도를 증거하는 것을 최대 사명으로 고백했습니다.', ev: 'ev-1980s', line: '중고대가 함께한 하기수양회', portal: { type: 'print', cx: 470, cy: 560, w: 520, rot: 6 }, props: [{ k: 'camera', x: 1180, y: 80, s: 250 }] },
    { img: 's7.jpg', year: '50주년', tone: 'grayscale(.25) sepia(.1) contrast(1.03) brightness(1.08)', body: '컨닝추방운동이 전국 캠퍼스로 퍼졌고, 1998년 마닐라를 시작으로 해외지부가 세워졌습니다.', ev: 'ev-1990s', line: '조국과 50년, 세계와 50년', portal: { type: 'print', cx: 1140, cy: 575, w: 540, rot: -5 }, props: [{ k: 'print', src: 'p7.jpg', x: 170, y: 90, w: 300, rot: 7 }] },
    { img: 's7b.jpg', year: '2015', tone: 'grayscale(.12) sepia(.05) contrast(1.02) brightness(1.06)', body: '1975년에 나뉘었던 고려측 SFC가 40여 년 만에 하나가 되어, 2015년 11월 21일 서울 영동교회에서 통합감사예배를 드렸습니다.', ev: 'ev-2015', line: '다시 하나로', portal: { type: 'print', cx: 725, cy: 245, w: 380, rot: 3 } },
    { img: 's8.jpg', year: '오늘', tone: 'grayscale(.25) sepia(.1) brightness(1.02)', body: 'SFC는 지금도 전국의 캠퍼스와 교회에서 학생, 청년과 함께 개혁주의 신앙과 생활을 세워 가고 있습니다.', ev: 'ev-today', line: '캠퍼스와 교회, 삶의 모든 영역으로', color: true }
  ];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOLD = 1500, ZOOM = 2600, LAST = 2600, STEP = HOLD + ZOOM;
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

  // ── 소품: 망점 신문을 오려 붙인 느낌(흰 테두리 + 그림자) ──
  const cut = 'stroke="#fbf8f1" stroke-width="9" paint-order="stroke" stroke-linejoin="round"';
  const PROP = {
    watch: s => `<svg class="fp fp-swing" viewBox="0 0 200 330" style="width:${s}px"><line x1="100" y1="0" x2="100" y2="128" stroke="#fbf8f1" stroke-width="11"/><line x1="100" y1="0" x2="100" y2="128" stroke="#3b3631" stroke-width="4" stroke-dasharray="7 4"/><circle cx="100" cy="138" r="14" fill="url(#fsdot2)" ${cut}/><circle cx="100" cy="230" r="86" fill="url(#fsdot2)" ${cut}/><circle cx="100" cy="230" r="68" fill="#efe9dd"/><circle cx="100" cy="230" r="68" fill="url(#fsdot)" opacity=".35"/><g stroke="#2a2622" stroke-width="5" stroke-linecap="round"><line x1="100" y1="230" x2="100" y2="182"/><line x1="100" y1="230" x2="134" y2="248"/></g><g fill="#2a2622">${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `<circle cx="${100 + 56 * Math.sin(a * Math.PI / 180)}" cy="${230 - 56 * Math.cos(a * Math.PI / 180)}" r="${a % 90 ? 2.5 : 4.5}"/>`).join('')}</g></svg>`,
    lens: s => `<svg class="fp fp-bob" viewBox="0 0 260 260" style="width:${s}px"><rect x="150" y="150" width="34" height="110" rx="12" transform="rotate(-45 167 205)" fill="url(#fsdot2)" ${cut}/><circle cx="105" cy="105" r="88" fill="url(#fsdot2)" ${cut}/><circle cx="105" cy="105" r="70" fill="#f3efe6"/><circle cx="105" cy="105" r="70" fill="url(#fsdot)" opacity=".25"/><path d="M62 78a52 52 0 0 1 40-30" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/></svg>`,
    camera: s => `<svg class="fp fp-tilt" viewBox="0 0 280 220" style="width:${s}px"><rect x="20" y="40" width="240" height="160" rx="10" fill="url(#fsdot2)" ${cut}/><rect x="40" y="18" width="70" height="34" rx="5" fill="url(#fsdot2)" ${cut}/><rect x="20" y="40" width="240" height="160" rx="10" fill="none" stroke="#2a2622" stroke-width="3"/><circle cx="150" cy="122" r="62" fill="#2a2622" ${cut}/><circle cx="150" cy="122" r="46" fill="url(#fsdot)"/><circle cx="150" cy="122" r="26" fill="#1c1a17"/><circle cx="138" cy="110" r="8" fill="#e9e3d6"/><rect x="214" y="58" width="28" height="18" rx="3" fill="#e9e3d6"/></svg>`,
    print: p => `<div class="fp fp-bob fp-print" style="width:${p.w}px;--r:${p.rot}deg"><img src="${IMG + p.src}" alt=""></div>`
  };
  const propHTML = p => `<div class="fprop" style="left:${p.x}px;top:${p.y}px">${p.k === 'print' ? PROP.print(p) : PROP[p.k](p.s)}</div>`;

  // ── 장면: 다음 장면은 지금 장면 안의 인화 사진·종이 구멍 속에 통째로 들어 있다 ──
  const scene = (i, depth) => {
    const s = SC[i], el = document.createElement('div');
    el.className = 'fs-scene';
    el.style.setProperty('--f', s.tone);          // 시대가 가까워질수록 흑백에서 원래 색으로, 점점 밝게
    el.innerHTML = `<img class="fs-bg${s.color ? ' to-color' : ''}" src="${IMG + s.img}" alt="">` + (s.props || []).map(propHTML).join('');
    const p = s.portal;
    if (p && depth > 0 && SC[i + 1]) {
      const h = p.w * H / W, po = document.createElement('div');
      po.className = 'fs-portal fs-' + p.type;
      po.style.cssText = `left:${p.cx - p.w / 2}px;top:${p.cy - h / 2}px;width:${p.w}px;height:${h}px;transform:rotate(${p.rot}deg)`;
      if (p.type === 'paper') po.innerHTML = `<div class="fs-bleed" style="background-image:url(${IMG + SC[i + 1].img});--f:${SC[i + 1].tone}"></div>`;
      const inner = document.createElement('div'); inner.className = 'fs-inner'; inner.style.transform = `scale(${p.w / W})`;
      inner.append(scene(i + 1, depth - 1)); po.append(inner);
      if (p.type === 'paper') {
        const pp = PAPER[p.paper], pw = p.w / pp.hole[2], ph = pw * pp.ar;
        po.insertAdjacentHTML('beforeend', `<img class="fs-paper" src="${IMG + pp.src}" alt="" style="width:${pw}px;height:${ph}px;left:${-pp.hole[0] * pw}px;top:${-pp.hole[1] * ph}px">`);
      }
      el.append(po);
    }
    return el;
  };

  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <pattern id="fsdot" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.7" fill="#2a2622"/></pattern>
    <pattern id="fsdot2" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#8d857a"/><circle cx="3" cy="3" r="2.1" fill="#2a2622"/></pattern></defs></svg>`;
  const STAGE = ctl => `
    <div class="fs-scale"><div class="fs-world"></div></div>
    <canvas class="fs-grain" width="320" height="180" aria-hidden="true"></canvas>
    <div class="fs-vig" aria-hidden="true"></div>
    <div class="fs-cap" aria-live="polite"></div>
    ${ctl}
    <button type="button" class="fs-next" hidden>다음 장면</button>
    <div class="fs-end" hidden><div class="fe-in">
      <p class="fe-t"><span class="fe-m"><span>개혁된 신앙으로</span></span><span class="fe-m"><span>움직이는 학생들</span></span></p>
      <div class="fe-rule"><i></i><img src="assets/img/badge-hero.svg" alt=""></div>
      <div class="fe-btns"><button type="button" class="fe-again">다시 보기</button></div>
    </div></div>`;

  // ── 재생기 하나: 제목 옆(inline)과 크게 보기(modal)가 같은 장치를 쓴다 ──
  function Player(stage, opt) {
    const world = stage.querySelector('.fs-world'), scaleEl = stage.querySelector('.fs-scale'), capBox = stage.querySelector('.fs-cap'), grain = stage.querySelector('.fs-grain');
    const audio = new Audio(BGM); audio.preload = 'none';
    let cur = 0, t0 = 0, phase = 'idle', raf = 0, paused = false, pausedAt = 0, gTimer = 0, sound = !!opt.sound, alive = true;

    const caption = s => {
      capBox.querySelectorAll('.fc-row').forEach(r => { if (still) return r.remove(); r.classList.add('out'); setTimeout(() => r.remove(), 420); });
      const row = document.createElement('div'); row.className = 'fc-row';
      row.innerHTML = `<span class="fc-m"><b>${s.year}</b></span><span class="fc-m"><em>${s.line}</em></span>`;
      capBox.append(row);
    };
    const show = i => {
      cur = i; world.replaceChildren(scene(i, 2)); world.style.transform = 'none';
      caption(SC[i]);
      if (SC[i].color) requestAnimationFrame(() => { const b = world.querySelector('.fs-bg'); b && b.classList.add('on'); });
      phase = 'hold'; t0 = performance.now();
    };
    const camera = e => {
      const p = SC[cur].portal, s = Math.pow(W / p.w, e), k = (1 - 1 / s) / (1 - p.w / W);
      const cx = W / 2 + (p.cx - W / 2) * k, cy = H / 2 + (p.cy - H / 2) * k, r = -p.rot * k;
      world.style.transform = `translate(${W / 2}px,${H / 2}px) rotate(${r}deg) scale(${s}) translate(${-cx}px,${-cy}px)`;
    };
    const elapsed = () => (cur * STEP + (phase === 'zoom' ? HOLD : 0) + ((paused ? pausedAt : performance.now()) - t0)) / 1000;
    const ending = () => {
      phase = 'end';
      const end = stage.querySelector('.fs-end'); end.hidden = false;
      requestAnimationFrame(() => end.classList.add('in'));
      stage.querySelector('.fs-next').hidden = true;
    };
    const tick = now => {
      if (!alive) return;
      raf = requestAnimationFrame(tick);
      if (paused || still || phase === 'end' || phase === 'idle') return;
      const dt = now - t0, s = SC[cur];
      if (phase === 'hold' && dt > (s.portal ? HOLD : LAST)) {
        if (s.portal) { phase = 'zoom'; t0 = now; } else ending();
      } else if (phase === 'zoom') {
        const e = Math.min(1, dt / ZOOM); camera(ease(e));
        if (e >= 1) show(cur + 1);
      }
    };
    const fit = () => { scaleEl.style.transform = `scale(${stage.clientWidth / W})`; };
    const noise = () => {
      const c = grain.getContext('2d'), d = c.createImageData(grain.width, grain.height);
      for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
      c.putImageData(d, 0, 0);
      stage.style.setProperty('--flick', (Math.random() * .05).toFixed(3));
    };
    // 음악은 영상이 지나온 시간에 맞춰 이어 붙인다(중간에 소리를 켜도 박자가 맞는다)
    const syncAudio = () => {
      if (!sound || paused || phase === 'idle') { audio.pause(); return; }
      const t = phase === 'end' ? audio.currentTime : elapsed();
      if (t > 36) return;
      audio.preload = 'auto';
      if (phase !== 'end' && Math.abs(audio.currentTime - t) > .3) audio.currentTime = t;
      audio.play().catch(() => {});
    };
    const start = () => {
      const end = stage.querySelector('.fs-end'); end.classList.remove('in'); end.hidden = true;
      capBox.replaceChildren(); paused = false; stage.classList.remove('paused');
      if (still) stage.querySelector('.fs-next').hidden = false;
      show(0); audio.currentTime = 0; syncAudio();
    };
    new ResizeObserver(fit).observe(stage); fit();
    noise(); if (!still) gTimer = setInterval(noise, 90);
    raf = requestAnimationFrame(tick);
    stage.querySelector('.fe-again').onclick = start;
    stage.querySelector('.fs-next').onclick = () => { if (SC[cur + 1]) show(cur + 1); else ending(); };
    show(0); phase = 'idle';
    return {
      start,
      setPaused(v) {
        if (phase === 'end' || phase === 'idle' || v === paused) return;
        paused = v; stage.classList.toggle('paused', v);
        if (v) pausedAt = performance.now(); else t0 += performance.now() - pausedAt;
        syncAudio();
      },
      get paused() { return paused; },
      setSound(v) { sound = v; syncAudio(); },
      get started() { return phase !== 'idle'; },
      destroy() { alive = false; cancelAnimationFrame(raf); clearInterval(gTimer); audio.pause(); }
    };
  }

  // ── 크게 보기: 화면 가득, 처음부터, 소리와 함께 자동 재생 ──
  const openFilm = () => {
    const last = document.activeElement;
    const ov = document.createElement('div');
    ov.className = 'fs-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'SFC 역사 영상');
    ov.innerHTML = `<div class="fs-bar"><button type="button" class="fs-sound" aria-pressed="false">소리 끄기</button><button type="button" class="fs-pause" aria-pressed="false">멈춤</button><button type="button" class="fs-close">닫기</button></div><div class="fs-stage">${STAGE('')}</div>`;
    ov.querySelector('.fe-btns').insertAdjacentHTML('beforeend', '<button type="button" class="fe-close">닫기</button>');
    document.body.append(ov); document.documentElement.classList.add('fs-lock');
    const M = Player(ov.querySelector('.fs-stage'), { sound: true });
    const close = () => { M.destroy(); ov.remove(); document.documentElement.classList.remove('fs-lock'); last && last.focus(); };
    const ps = ov.querySelector('.fs-pause'), ss = ov.querySelector('.fs-sound');
    let on = true;
    ss.onclick = () => { on = !on; M.setSound(on); ss.textContent = on ? '소리 끄기' : '소리 켜기'; ss.setAttribute('aria-pressed', !on); };
    ps.onclick = () => { M.setPaused(!M.paused); ps.textContent = M.paused ? '재생' : '멈춤'; ps.setAttribute('aria-pressed', M.paused); };
    if (still) ps.hidden = true;
    ov.querySelector('.fs-close').onclick = close; ov.querySelector('.fe-close').onclick = close;
    ov.addEventListener('keydown', e => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        const f = [...ov.querySelectorAll('button:not([hidden])')].filter(b => b.offsetParent);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    ov.querySelector('.fs-close').focus({ preventScroll: true });
    M.start();
  };
  document.querySelectorAll('.hs-play').forEach(b => { b.hidden = false; b.onclick = openFilm; });

  // ── 스크롤 필름: 스크롤 위치가 곧 카메라 위치 ──
  const N = SC.length, TAIL = .7, PRE = .2;          // TAIL: 마지막 장면에 머무는 길이, PRE: 장면마다 확대 전에 머무는 구간
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  host.innerHTML = DEFS + `<div class="hs-pin">
    <div class="fs-stage hs-stage" aria-hidden="true"><div class="fs-scale"><div class="fs-world"></div></div><canvas class="fs-grain" width="320" height="180"></canvas><div class="fs-vig"></div></div>
    <div class="hs-text"><div class="in"><div class="hs-copy" aria-live="polite"></div><p class="hs-hint">스크롤하면 사진 속으로 들어갑니다</p></div></div>
    <ol class="hs-rail" aria-label="장면 바로가기">${SC.map((s, i) => `<li><button type="button" data-i="${i}"><span>${s.year}</span></button></li>`).join('')}</ol>
    <div class="hs-bar" aria-hidden="true"><i></i></div>
    <a class="hs-skip" href="#history">연대표로 건너뛰기</a>
    <button type="button" class="hs-next" hidden>다음 장면</button>
  </div>`;
  const pin = host.querySelector('.hs-pin'), stage = host.querySelector('.hs-stage'), world = stage.querySelector('.fs-world'), scaleEl = stage.querySelector('.fs-scale');
  const copy = host.querySelector('.hs-copy'), hint = host.querySelector('.hs-hint'), bar = host.querySelector('.hs-bar i'), railBtns = [...host.querySelectorAll('.hs-rail button')];
  let shown = -1, capI = -1, cur = 0, tgt = 0, raf = 0, inView = false;

  // 무대는 화면을 꽉 채우고(cover) 넘치는 쪽은 가운데 기준으로 잘린다
  const fit = () => {
    const w = stage.clientWidth, h = stage.clientHeight, sc = Math.max(w / W, h / H);
    scaleEl.style.transform = `translate(${(w - W * sc) / 2}px,${(h - H * sc) / 2}px) scale(${sc})`;
  };
  // 연대표의 사진이 늦게 뜨면 자리가 밀리므로, 도착한 뒤에도 몇 번 다시 맞춘다
  copy.addEventListener('click', e => {
    const a = e.target.closest('.hs-more'); if (!a) return;
    const t = document.getElementById(a.hash.slice(1)); if (!t) return;
    e.preventDefault(); history.replaceState(null, '', a.hash);
    const snap = n => { scrollTo({ top: t.getBoundingClientRect().top + scrollY - 150, behavior: 'instant' }); if (n) setTimeout(() => snap(n - 1), 250); };
    snap(6); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true });
  });
  const text = i => {
    if (i === capI) return; capI = i;
    const s = SC[i];
    copy.innerHTML = `<div class="hs-set"><p class="hs-year">${s.year}</p><h2 class="hs-line">${s.line}</h2><p class="hs-body">${s.body}</p><a class="hs-more" href="#${s.ev}">이 시기 자세히 읽기</a></div>`;
    railBtns.forEach((b, k) => k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
  };
  const render = p => {
    const i = Math.min(N - 1, Math.floor(p)), f = p - i;
    if (i !== shown) { shown = i; world.replaceChildren(scene(i, 2)); }
    const s = SC[i];
    if (s.portal && !still) {
      const e = ease(clamp((f - PRE) / (1 - PRE), 0, 1));
      const po = s.portal, z = Math.pow(W / po.w, e), k = (1 - 1 / z) / (1 - po.w / W);
      const cx = W / 2 + (po.cx - W / 2) * k, cy = H / 2 + (po.cy - H / 2) * k;
      world.style.transform = `translate(${W / 2}px,${H / 2}px) rotate(${-po.rot * k}deg) scale(${z}) translate(${-cx}px,${-cy}px)`;
    } else world.style.transform = 'none';
    if (s.color) { const b = world.querySelector('.fs-bg'); b && b.classList.toggle('on', still || f > .06); }
    text(Math.min(N - 1, Math.floor(p + .3)));
    bar.style.transform = `scaleX(${clamp(p / (N - 1), 0, 1)})`;
    stage.style.setProperty('--vig', (1 - .6 * clamp((p - 3) / 4, 0, 1)).toFixed(3));   // 가장자리 어둠도 뒤로 갈수록 걷힌다
    hint.classList.toggle('off', p > .12);
  };
  const noise = () => {
    const g = stage.querySelector('.fs-grain'), c = g.getContext('2d'), d = c.createImageData(g.width, g.height);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    c.putImageData(d, 0, 0);
  };
  // 사진을 미리 받아 두어 장면이 바뀔 때 빈 화면이 보이지 않게 한다
  [...SC.map(s => s.img), ...Object.values(PAPER).map(p => p.src), 'p7.jpg'].forEach(src => { const im = new Image(); im.src = IMG + src; im.decode && im.decode().catch(() => {}); });
  noise();

  if (still) {
    // 동작 줄이기: 고정·확대 없이 버튼으로 장면을 넘긴다
    host.classList.add('hs-still');
    const next = host.querySelector('.hs-next'); next.hidden = false;
    const go = i => { cur = clamp(i, 0, N - 1); render(cur); next.hidden = cur >= N - 1; };
    next.onclick = () => go(cur + 1);
    railBtns.forEach(b => b.onclick = () => go(+b.dataset.i));
    new ResizeObserver(fit).observe(stage); fit(); go(0);
    return;
  }

  const topOff = () => parseFloat(getComputedStyle(pin).top) || 0;
  const span = () => host.offsetHeight - pin.offsetHeight;                 // 고정된 채 스크롤되는 길이
  const measure = () => { tgt = clamp((topOff() - host.getBoundingClientRect().top) / span(), 0, 1) * (N - 1 + TAIL); };
  const loop = () => {
    raf = 0;
    const d = tgt - cur;
    cur = Math.abs(d) < .0008 ? tgt : cur + d * .16;                       // 휠 단차를 부드럽게 따라간다
    render(cur);
    if (inView && cur !== tgt) raf = requestAnimationFrame(loop);
  };
  const kick = () => { measure(); if (!raf) raf = requestAnimationFrame(loop); };
  addEventListener('scroll', () => { if (inView) kick(); }, { passive: true });
  new IntersectionObserver(es => { inView = es[0].isIntersecting; if (inView) kick(); }, { rootMargin: '20% 0px' }).observe(host);
  new ResizeObserver(() => { fit(); kick(); }).observe(stage);
  railBtns.forEach(b => b.onclick = () => {
    const y = host.getBoundingClientRect().top + scrollY - topOff() + span() * (+b.dataset.i + (+b.dataset.i ? .02 : 0)) / (N - 1 + TAIL);
    scrollTo({ top: y, behavior: 'smooth' });
  });
  fit(); measure(); cur = tgt; render(cur);
})();
