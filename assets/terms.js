/* SFC가 처음이라면: 본문에 나오는 '처음 들으면 낯선 말'(#words)을 누르면 아래 설명이 말풍선으로 뜬다.
   용어와 설명은 #words 목록에서 읽어 오므로, 목록만 고치면 말풍선도 함께 바뀐다.
   문단마다 같은 말은 처음 한 번만 표시한다. 제목·버튼·링크·용어 목록 자체에는 붙이지 않는다. */
(() => {
  const list = document.querySelector('#words dl'); if (!list) return;
  const defs = [];
  list.querySelectorAll(':scope > div').forEach(row => {
    const dt = row.querySelector('dt').textContent.trim(), dd = row.querySelector('dd').textContent.trim();
    dt.split(/\s*과\s*|\s*와\s*|\s*,\s*/).filter(Boolean).forEach(w => defs.push({ w, t: dt, d: dd }));
  });
  defs.sort((a, b) => b.w.length - a.w.length);           // 긴 말(작은모임)을 먼저 찾는다
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // 앞에 한글이 붙어 있으면(예: 중고생대회) 다른 말로 보고 건너뛴다
  const re = new RegExp('(?<![가-힣])(' + defs.map(d => esc(d.w)).join('|') + ')', 'g');
  const SKIP = 'h1,h2,h3,h4,a,button,summary,#words,.btns,.ab-btns,.f-go,.cap,figcaption,nav,header,footer';

  const pop = document.createElement('div');
  pop.className = 'term-pop'; pop.id = 'termPop'; pop.setAttribute('role', 'tooltip'); pop.hidden = true;
  document.body.appendChild(pop);
  let cur = null;
  const close = () => { if (!cur) return; cur.setAttribute('aria-expanded', 'false'); cur = null; pop.hidden = true; };
  const open = btn => {
    if (cur === btn) return close();
    close(); cur = btn; btn.setAttribute('aria-expanded', 'true');
    const d = defs.find(x => x.w === btn.dataset.w);
    pop.innerHTML = `<b>${d.t}</b><span>${d.d}</span>`;
    pop.hidden = false;
    const r = btn.getBoundingClientRect(), pw = pop.offsetWidth, vw = document.documentElement.clientWidth;
    let left = r.left + r.width / 2 - pw / 2; left = Math.max(12, Math.min(vw - pw - 12, left));
    pop.style.left = left + scrollX + 'px'; pop.style.top = r.bottom + scrollY + 10 + 'px';
    pop.style.setProperty('--ax', (r.left + r.width / 2 - left) + 'px');
  };

  document.querySelectorAll('main p, main dd, main li').forEach(block => {
    if (block.closest(SKIP)) return;
    const seen = new Set();
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest(SKIP + ',.term') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const text = node.nodeValue; re.lastIndex = 0;
      let m, last = 0, frag = null;
      while ((m = re.exec(text))) {
        if (seen.has(m[1])) continue;
        seen.add(m[1]); frag = frag || document.createDocumentFragment();
        frag.append(text.slice(last, m.index));
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'term'; b.textContent = m[1]; b.dataset.w = m[1];
        b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'termPop');
        b.setAttribute('aria-label', m[1] + ', 뜻 보기');
        frag.append(b); last = m.index + m[1].length;
      }
      if (frag) { frag.append(text.slice(last)); node.replaceWith(frag); }
    });
  });

  document.addEventListener('click', e => {
    const b = e.target.closest('.term');
    if (b) { e.preventDefault(); open(b); } else if (!e.target.closest('.term-pop')) close();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && cur) { const b = cur; close(); b.focus(); } });
  addEventListener('resize', close);
})();
