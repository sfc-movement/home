/* 가입 신청: 캠퍼스 찾기(campus.sfc.or.kr, sfc-campus 저장소)의 가입 신청서와 같은 항목·동의 문구로
   같은 구글 폼에 바로 보낸다. 학교 목록·폼 칸 번호가 바뀌면 sfc-campus 의 src/data.json · template.html 과 맞출 것. */
(() => {
  const U_ORDER = ["서울U", "경기U", "경기인천U", "강원U", "충청U", "전북U", "광주U", "여순U", "대구경북U", "경동U", "울산U", "부산U", "김해U", "경남U", "진주U", "거창", "제주U"];
  const SCHOOLS = {"강원U": ["강원대학교 도계캠퍼스", "강원대학교 원주캠퍼스", "강원대학교 춘천캠퍼스", "동양대", "상지대", "연세대학교 미래캠퍼스", "춘천교대", "한라대", "한림대"], "거창": ["창원대거창캠퍼스"], "경기U": ["경기대학교", "경희대학교 국제캠퍼스", "단국대학교", "성균관대학교 자연과학캠퍼스", "아주대학교", "한국외국어대학교 글로벌캠퍼스", "한양대학교 에리카"], "경기인천U": ["인하대학교"], "경남U": ["거제대학교", "경남대학교", "경상국립대학교 해양과학대학", "마산대학교", "부산대학교 밀양캠퍼스", "창신대학교", "창원대학교", "창원문성대학교", "한국폴리텍대학"], "경동U": ["동국대학교 WISE캠퍼스", "선린대학교", "위덕대", "포항공과대학교", "한동대학교"], "광주U": ["광주기독간호대학교", "광주대", "목포대학교", "송원대", "조선간호대", "조선대", "조선이공대", "호남대"], "김해U": ["가야대", "김해대", "부산장신대학교", "인제대학교"], "대구경북U": ["경북대학교", "경북보건대", "경운대", "경일대", "계명대", "계명문화대", "구미대", "국립금오공과대학교", "대구가톨릭대", "대구과학대", "대구대 대명동캠퍼스", "대구대학교", "대구보건대", "대구한의대학교", "수성대학교", "영남대경대", "영남이공대", "영진전문대", "호산대"], "부산U": ["경남정보대학교", "경성대학교", "고신대학교", "국립한국해양대학교", "대동대", "동명대학교", "동서대학교", "동아대학교", "동의과학대", "동의대학교", "부경대학교", "부산가톨릭대", "부산교육대학교", "부산대학교", "부산여자대학교", "부산외국어대학교", "신라대학교", "영산대"], "서울U": ["가천대", "강서대", "건국대", "경기대", "경희대", "고려대", "광운대", "국민대", "덕성여자대학교", "동국대", "동덕여자대학교", "명지대", "백석예술대학교", "상명대", "서강대학교", "서경대", "서울과학기술대학교", "서울대학교", "서울시립대학교", "서울여대", "성균관대학교", "성신여대", "세종대", "숙명여자대학교", "숭실대", "신한대", "연세대학교", "이화여자대학교", "정화예술대학교", "중앙대", "총신대", "추계예술대학교", "한국성서대학교", "한국외국어대학교", "한성대", "한양대", "한양여자대학교", "홍익대학교"], "여순U": ["순천대학교", "전남대학교 여수캠퍼스"], "울산U": ["영산대학교", "울산과학기술원(UNIST)", "울산과학대학교 서부캠퍼스", "울산과학대학교(동부)", "울산대학교", "춘해대학교"], "전북U": ["군장대학교", "원광대학교", "전북대", "전주대"], "제주U": [], "진주U": ["경상국립대학교", "연암공과대학교", "진주교육대학교", "진주보건대학교"], "충청U": ["건양대", "고려대학교 세종캠퍼스", "공주교대", "공주대천안캠퍼스", "공주대학교 신관·예산캠퍼스", "나사렛대", "남서울대", "단국대(천안)", "대전과학기술대학교", "목원대", "배재대", "백석대", "백석문화대", "상명대", "서원대", "순천향대", "연암대", "청주교대", "청주대", "충남대학교", "충북대", "한국교원대학교", "한국기술교육대", "한국영상대", "한남대학교", "호서대(아산)", "호서대(천안)", "홍익대학교 세종캠퍼스"]};
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSf-JEJasSpvDWh36XkrJrwTqmLzn8d-qhBUX6MEHVSz8oofIQ/formResponse';
  const J = { u:'entry.203306015', school:'entry.1257042671', year:'entry.1594994454', name:'entry.824328495',
    phone:'entry.114151134', church:'entry.2063905552', msg:'entry.2026868950', agree:'entry.962292032', news:'entry.541974611' };
  const AGREE_TXT = '동의합니다', NEWS_TXT = '대회·행사 등 SFC 소식을 문자나 카카오톡으로 받겠습니다', CUSTOM = '__custom';
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ALL = [...new Set(Object.values(SCHOOLS).flat())].sort((a, b) => a.localeCompare(b, 'ko'));
  // 'SFC에서는 이렇게 지내요' 넘김 버튼
  const days = document.getElementById('apDays');
  if (days) document.querySelectorAll('.ap-days-ctl button').forEach(b => b.onclick = () => {
    const step = days.querySelector('li').getBoundingClientRect().width + 12;
    days.scrollBy({ left: step * +b.dataset.d, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  });
  const form = $('jForm'); if (!form) return;
  $('jU').innerHTML = '<option value="">선택해 주세요</option>' + U_ORDER.map(u => `<option>${esc(u)}</option>`).join('') + '<option>잘 모르겠어요</option>';
  const err = $('jErr');
  const say = t => { err.textContent = t; err.hidden = !t; };
  function fill(u) {
    const sel = $('jSchoolSel');
    if (!u) { sel.innerHTML = '<option value="">지역 U를 먼저 선택해 주세요</option>'; sel.disabled = true; sync(); return; }
    const list = SCHOOLS[u] || ALL;
    sel.disabled = false;
    sel.innerHTML = '<option value="">학교를 선택해 주세요</option>' + list.map(s => `<option>${esc(s)}</option>`).join('') + `<option value="${CUSTOM}">직접 입력</option>`;
    if (!list.length) sel.value = CUSTOM;
    sync();
  }
  function sync() { const on = $('jSchoolSel').value === CUSTOM; $('jSchool').hidden = !on; if (!on) $('jSchool').value = ''; }
  $('jU').onchange = () => fill($('jU').value);
  $('jSchoolSel').onchange = () => { sync(); if ($('jSchoolSel').value === CUSTOM) $('jSchool').focus(); };
  fill('');
  form.onsubmit = async ev => {
    ev.preventDefault(); say('');
    const v = id => $(id).value.trim();
    const d = { u: v('jU'), school: $('jSchoolSel').value === CUSTOM ? v('jSchool') : v('jSchoolSel'), year: v('jYear'), name: v('jName'), phone: v('jPhone'), church: v('jChurch'), msg: v('jMsg') };
    if (!d.u || !d.school || !d.year || !d.name || !d.phone) return say('별표(*)가 붙은 항목을 모두 적어 주세요.');
    if (!/^0\d{1,2}[-\s]?\d{3,4}[-\s]?\d{4}$/.test(d.phone)) return say('연락처를 010-0000-0000 형식으로 적어 주세요.');
    if (!$('jAgree').checked) return say('개인정보 수집·이용에 동의해 주세요.');
    const body = new URLSearchParams();
    Object.keys(d).forEach(k => { if (d[k]) body.append(J[k], d[k]); });
    body.append(J.agree, AGREE_TXT);
    if ($('jNews').checked) body.append(J.news, NEWS_TXT);
    const btn = $('jSend'); btn.disabled = true; btn.textContent = '보내는 중…';
    try {
      await fetch(FORM, { method: 'POST', mode: 'no-cors', body });
      form.reset(); fill('');
      form.hidden = true; $('jDone').hidden = false; $('jDone').focus();
    } catch (e) {
      say('보내지 못했어요. 잠시 뒤 다시 눌러 주세요.');
    } finally { btn.disabled = false; btn.textContent = '신청하기'; }
  };
  $('jAgain').onclick = () => { $('jDone').hidden = true; form.hidden = false; };
})();
