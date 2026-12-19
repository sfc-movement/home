/* 75대 운영위원 소개 — 위원을 추가할 때는 아래 COMMITTEE 배열에 한 사람씩 넣는다.
   { name: '홍길동', title: '위원장', from: '○○교회 · ○○대SFC', photo: 'assets/img/students/hong.jpg' }
   name·title은 꼭 채우고, from·photo는 비워 두어도 된다(사진이 없으면 회색 칸).
   배열이 비어 있으면 '준비하고 있습니다' 안내가 나온다. 글자는 모두 textContent로만 넣는다. */
const COMMITTEE = [];

(() => {
  const box = document.getElementById('committee');
  if (!box) return;
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  if (!COMMITTEE.length) {
    const empty = el('div', 'cm-empty');
    empty.append(el('b', null, '운영위원 소개를 준비하고 있습니다'),
      el('p', null, '75대 운영위원 명단과 소개가 정리되는 대로 이곳에 올라옵니다.'));
    box.replaceChildren(empty);
    box.classList.add('is-empty');
    return;
  }
  box.replaceChildren(...COMMITTEE.filter(m => m.name).map(m => {
    const card = el('article', 'cm-card');
    const ph = el('div', 'cm-ph');
    if (m.photo) {
      const img = el('img');
      img.src = m.photo; img.alt = `${m.name} ${m.title || ''}`.trim(); img.loading = 'lazy'; img.decoding = 'async';
      ph.append(img);
    } else {
      ph.setAttribute('aria-hidden', 'true');
    }
    const h = el('h2', null, m.name);
    if (m.title) h.append(' ', el('small', null, m.title));
    card.append(ph, h);
    if (m.from) card.append(el('p', null, m.from));
    return card;
  }));
})();
