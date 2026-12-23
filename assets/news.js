/* 메인 '최근 소식': 구글 시트(apps-script/Code.gs)에 게시된 공지·언론 보도를 불러와 목록에 합친다.
   공지는 시트를 못 불러오거나 비어 있으면 HTML에 적힌 목록이 그대로 보이고, 언론 보도는 시트에 올린 기사만 보인다. 글자는 모두 textContent로만 넣는다. */
(() => {
  const API = 'https://script.google.com/macros/s/AKfycbzoGk8LndBSLRUBHLBQsqJDXdLiVTDPoiOGsdOzSmSmF1SHvb46lAvn0kut5LHV8rDpDw/exec';
  const SHOW = 5;
  if (!window.fetch) return;
  window.SFC_FEED_URL = API;
  // '영상과 사진'(media.js)과 한 번의 요청을 함께 쓴다.
  const feed = window.sfcFeed || (window.sfcFeed = fetch(API).then(r => (r.ok ? r.json() : Promise.reject(r.status))));
  const lists = document.querySelectorAll('#news .news-list');
  if (lists.length < 2) return;

  const fromHtml = list => [...list.querySelectorAll('li a')].map(a => ({
    url: a.href,
    title: (a.querySelector('.nl-t') || a).textContent.trim(),
    source: (a.querySelector('.nl-cat') || {}).textContent || '',
    date: (a.querySelector('time') || { getAttribute: () => '' }).getAttribute('datetime') || ''
  }));

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  const render = (list, items, withSource) => {
    list.replaceChildren(...items.map(it => {
      const li = el('li');
      const a = el('a');
      a.href = it.url;
      if (a.host !== location.host) { a.target = '_blank'; a.rel = 'noopener'; }
      if (withSource && it.source) a.append(el('span', 'nl-cat', it.source));
      a.append(el('span', 'nl-t', it.title));
      if (it.date) {
        const t = el('time', null, it.date.replace(/-/g, '.'));
        t.dateTime = it.date;
        a.append(t);
      }
      li.append(a);
      return li;
    }));
  };

  const merge = (fresh, old) => {
    const seen = new Set();
    return fresh.concat(old)
      .filter(it => it.url && /^https?:\/\//i.test(it.url) && it.title && !seen.has(it.url) && seen.add(it.url))
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
      .slice(0, SHOW);
  };

  feed
    .then(d => {
      const [notice, press] = lists;
      if (Array.isArray(d.notices) && d.notices.length) {
        render(notice, merge(d.notices.map(n => ({ url: n.url, title: n.title, date: n.date })), fromHtml(notice)), false);
      }
      if (Array.isArray(d.press) && d.press.length) {
        // 언론 보도는 시트에 올린 기사만 보인다(구홈페이지 목록과 합치지 않는다). 기사가 없으면 칸을 숨긴 채 둔다.
        const items = merge(d.press.map(p => ({ url: p.url, title: p.title, date: p.date, source: p.source })), []);
        if (items.length) { render(press, items, true); press.closest('.news-col').hidden = false; }
      }
    })
    .catch(() => {});
})();
