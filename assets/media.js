/* 메인 '영상과 사진': 소식 시트 웹 앱(apps-script/Code.gs)이 모아 둔 유튜브·인스타 새 게시물을 보여 준다.
   불러오지 못하거나 둘 다 비어 있으면 구간을 숨긴 채 둔다. 글자는 모두 textContent로만 넣는다. */
(() => {
  const sec = document.getElementById('media');
  if (!sec || !window.fetch) return;
  const feed = window.sfcFeed || (window.sfcFeed = fetch(window.SFC_FEED_URL).then(r => (r.ok ? r.json() : Promise.reject(r.status))));

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const safe = u => /^https:\/\//i.test(u || '');
  const out = a => { a.target = '_blank'; a.rel = 'noopener'; return a; };
  const dot = d => (d || '').replace(/-/g, '.');
  const time = d => { const t = el('time', null, dot(d)); t.dateTime = d || ''; return t; };

  const showYoutube = (list, more) => {
    const box = sec.querySelector('.md-yt');
    const videos = list.filter(v => safe(v.url) && safe(v.thumb) && v.title);
    if (!videos.length) { box.hidden = true; return false; }
    const main = videos.find(v => !v.short) || videos[0];
    const rest = videos.filter(v => v !== main).slice(0, more);

    const a = box.querySelector('.md-main');
    a.href = main.url;
    const img = el('img');
    img.src = main.thumb; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    a.querySelector('.md-thumb').replaceChildren(img);
    a.querySelector('b').textContent = main.title;
    a.querySelector('time').replaceWith(time(main.date));

    box.querySelector('.md-list').replaceChildren(...rest.map(v => {
      const li = el('li'), link = out(el('a'));
      link.href = v.url;
      link.append(time(v.date), el('span', null, v.title));
      li.append(link);
      return li;
    }));
    return true;
  };

  const showInstagram = list => {
    const box = sec.querySelector('.md-ig');
    const grid = box.querySelector('.md-grid');
    const posts = list.filter(p => safe(p.url) && safe(p.image)).slice(0, 6);
    if (posts.length) {
      grid.replaceChildren(...posts.map(p => {
        const li = el('li'), a = out(el('a')), img = el('img');
        a.href = p.url;
        img.src = p.image; img.alt = p.caption || '인스타그램 게시물'; img.loading = 'lazy'; img.decoding = 'async';
        a.append(img); li.append(a);
        return li;
      }));
      return true;
    }
    if (sec.hasAttribute('data-ig-placeholder')) {
      grid.replaceChildren(...Array.from({ length: 6 }, () => el('li')));
      grid.setAttribute('aria-hidden', 'true');
      return true;
    }
    box.hidden = true;
    return false;
  };

  feed.then(d => {
    const all = Array.isArray(d.youtube) ? d.youtube : [];
    const ig = showInstagram(Array.isArray(d.instagram) ? d.instagram : []);
    // 인스타가 없으면 유튜브가 구간을 혼자 쓰므로 목록을 조금 더 길게 보여 준다.
    const yt = showYoutube(all, ig ? 2 : 4);
    if (!ig) sec.querySelector('.md-cols').classList.add('md-solo');
    if (yt || ig) sec.hidden = false;
  }).catch(() => {});
})();
