/* 개선 제안: 모든 페이지 오른쪽 아래 버튼 → 메뉴 / 하위 메뉴 / 내용 / 소속 / 이름(모두 필수).
   저장: 공통 Google Apps Script 웹 앱(시트 '공식홈페이지' 구분 저장 + 담당 간사 메일 알림).
   전송에 실패하면 같은 내용을 복사해 sfc@sfc.or.kr 로 보내도록 안내한다. */
(() => {
  const FB_URL = 'https://script.google.com/macros/s/AKfycbyt4G1ki2iC1COk8BoJ8qYYFnfSNKZ4t12It-piI1IADSE_niqD5sIhABPNFgHsqZ0b/exec';
  const MENU = (window.SITE && window.SITE.MENU) || [];
  const EXTRA = [
    { t: '메인 화면', items: ['첫 화면', '사역 소개', '최근 소식', '이음'] },
    { t: '사이트 전체', items: ['디자인·화면 구성', '글·오탈자', '링크·기능 오류', '기타'] }
  ];
  const GROUPS = [EXTRA[0], ...MENU.map(m => ({ t: m.t, items: ['이 메뉴 전체', ...m.items.map(i => i.t)] })), EXTRA[1]];
  const here = document.body.dataset.menu || (location.pathname.endsWith('index.html') || /\/$/.test(location.pathname) ? '메인 화면' : '');
  const page = document.title.split('·')[0].trim();
  const MAIL = 'sfc@sfc.or.kr';
  const opt = (v, sel) => { const o = document.createElement('option'); o.value = o.textContent = v; if (sel) o.selected = true; return o; };

  const fab = document.createElement('button');
  fab.type = 'button'; fab.className = 'fbk-fab';
  fab.setAttribute('aria-haspopup', 'dialog');
  fab.setAttribute('aria-label', '개선 제안');
  fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 9.5h8M8 12.5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>개선 제안</span>';
  document.body.append(fab);

  // 모바일: 아래로 내려 읽는 동안에는 숨기고, 위로 올리거나 맨 위·맨 아래에 닿으면 다시 보인다
  const narrow = matchMedia('(max-width:640px)');
  let lastY = scrollY, ticking = false;
  const sync = () => {
    ticking = false;
    const y = scrollY, dy = y - lastY;
    const nearEdge = y < 120 || innerHeight + y >= document.documentElement.scrollHeight - 80;
    if (!narrow.matches || nearEdge || dy < -6 || document.activeElement === fab) fab.classList.remove('is-hid');
    else if (dy > 6) fab.classList.add('is-hid');
    if (Math.abs(dy) > 6) lastY = y;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(sync); } }, { passive: true });
  fab.addEventListener('focus', () => fab.classList.remove('is-hid'));

  const dlg = document.createElement('dialog');
  dlg.className = 'fbk'; dlg.setAttribute('aria-labelledby', 'fbk-h');
  dlg.innerHTML = `
    <form class="fbk-form" novalidate>
      <div class="fbk-top"><h2 id="fbk-h">개선 제안</h2><button type="button" class="fbk-x" aria-label="닫기">닫기</button></div>
      <p class="fbk-lead">고칠 곳을 고르고 내용을 적어 주세요. 보내 주신 의견은 담당 간사에게 바로 전달됩니다.</p>
      <div class="fbk-row2">
        <label class="fbk-f"><span>메뉴</span><select name="menu" required></select></label>
        <label class="fbk-f"><span>하위 메뉴</span><select name="sub" required></select></label>
      </div>
      <label class="fbk-f"><span>내용</span><textarea name="body" rows="5" required minlength="5" placeholder="어디를 어떻게 바꾸면 좋을지 적어 주세요."></textarea></label>
      <div class="fbk-row2">
        <label class="fbk-f"><span>소속</span><input name="org" required autocomplete="organization" placeholder="예: 서울중부지부 / 본부 교회사역부"></label>
        <label class="fbk-f"><span>이름</span><input name="who" required autocomplete="name" placeholder="예: 홍길동 간사"></label>
      </div>
      <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" hidden>
      <p class="fbk-err" role="alert" hidden></p>
      <div class="fbk-act"><button type="submit" class="fbk-send">제안 보내기</button></div>
      <div class="fbk-alt" hidden>
        <p>지금 바로 전송하지 못했습니다. 아래 내용을 복사해 <b>${MAIL}</b>로 보내 주세요.</p>
        <textarea class="fbk-copytext" rows="6" readonly></textarea>
        <button type="button" class="fbk-copy">내용 복사</button>
      </div>
      <p class="fbk-ok" role="status" hidden>제안을 보냈습니다. 고맙습니다.</p>
    </form>`;
  document.body.append(dlg);

  const f = dlg.querySelector('form'), selM = f.menu, selS = f.sub, err = dlg.querySelector('.fbk-err');
  selM.append(opt('', false)); selM.firstChild.textContent = '메뉴를 고르세요';
  GROUPS.forEach(g => selM.append(opt(g.t, g.t === here)));
  const fillSub = () => {
    selS.replaceChildren(opt('', false)); selS.firstChild.textContent = selM.value ? '하위 메뉴를 고르세요' : '메뉴를 먼저 고르세요';
    const g = GROUPS.find(x => x.t === selM.value);
    selS.disabled = !g;
    if (g) g.items.forEach(t => selS.append(opt(t)));
  };
  selM.addEventListener('change', fillSub); fillSub();

  const show = el => { dlg.querySelectorAll('.fbk-err,.fbk-alt,.fbk-ok').forEach(x => x.hidden = x !== el); };
  fab.onclick = () => { show(null); dlg.showModal(); selM.value ? (selS.value ? f.body : selS).focus() : selM.focus(); };
  dlg.querySelector('.fbk-x').onclick = () => dlg.close();
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

  const LABEL = { menu: '메뉴', sub: '하위 메뉴', body: '내용', org: '소속', who: '이름' };
  const check = () => {
    for (const k of ['menu', 'sub', 'body', 'org', 'who']) {
      const v = (f[k].value || '').trim();
      if (!v) return [k, `${LABEL[k]}을(를) ${k === 'menu' || k === 'sub' ? '골라' : '적어'} 주세요.`];
      if (k === 'body' && v.length < 5) return [k, '내용을 조금 더 자세히 적어 주세요.'];
    }
    return null;
  };
  const record = () => ({
    menu: selM.value, sub: selS.value, body: f.body.value.trim(), org: f.org.value.trim(), name: f.who.value.trim(),
    page, path: location.pathname.split('/').pop() || 'index.html', at: new Date().toISOString()
  });

  const fallback = r => {
    const t = dlg.querySelector('.fbk-copytext');
    t.value = `[SFC 홈페이지 개선 제안]\n메뉴: ${r.menu} > ${r.sub}\n페이지: ${r.page}\n소속: ${r.org}\n이름: ${r.name}\n\n${r.body}`;
    show(dlg.querySelector('.fbk-alt'));
  };
  dlg.querySelector('.fbk-copy').onclick = async e => {
    const t = dlg.querySelector('.fbk-copytext');
    try { await navigator.clipboard.writeText(t.value); e.target.textContent = '복사했습니다'; }
    catch (_) { t.select(); e.target.textContent = '선택된 글을 복사해 주세요'; }
  };

  f.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = check();
    f.querySelectorAll('[aria-invalid]').forEach(x => x.removeAttribute('aria-invalid'));
    if (bad) { err.textContent = bad[1]; show(err); f[bad[0]].setAttribute('aria-invalid', 'true'); f[bad[0]].focus(); return; }
    const r = record(), btn = f.querySelector('.fbk-send');
    btn.disabled = true; btn.textContent = '보내는 중…';
    try {
      const payload = {
        site: '공식홈페이지',
        category: `${r.menu} > ${r.sub}`,
        message: r.body,
        name: r.name,
        contact: r.org,
        website: f.website ? f.website.value : '',
        pageTitle: document.title,
        pageUrl: location.href
      };
      const res = await fetch(FB_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok || !data || !data.ok) throw new Error((data && data.error) || '전송 실패');
      show(dlg.querySelector('.fbk-ok'));
      f.body.value = '';
    } catch (x) { fallback(r); }
    finally { btn.disabled = false; btn.textContent = '제안 보내기'; }
  });
})();
