/**
 * SFC 공식 홈페이지 소식 연결
 *
 * 이 구글 시트의 '공지'·'언론보도' 탭과 SFC 유튜브·인스타그램 새 게시물을 모아
 * 홈페이지(https://sfc-movement.github.io/home/)에 JSON으로 넘겨준다.
 *
 * - 공지·언론보도: 담당자가 시트에 입력하고, 관리자가 '게시'에 체크한 줄만 나간다.
 *   마감일이 지난 공지는 자동으로 빠진다.
 * - 유튜브: 채널의 공개 새 영상 목록(RSS)을 읽는다. 키가 필요 없다.
 * - 인스타그램: 프로페셔널 계정의 접근 키로 읽는다. 키는 일주일마다 자동 갱신한다.
 * - 유튜브·인스타는 한 시간마다 새로 받아 '_저장' 탭에 넣어 두고, 홈페이지는 그 사본을 받는다.
 *
 * 개선 제안 버튼은 따로 있는 공통 Apps Script(cyam·field와 공유)가 맡으므로 여기서는 다루지 않는다.
 * 설정 방법은 같은 폴더의 README.md를 본다.
 */

const TZ = 'Asia/Seoul';
const SHEET = {
  notice: '공지',
  press: '언론보도',
  settings: '설정',
  guide: '안내',
  store: '_저장'
};
const NOTICE_HEADERS = ['게시', '분류', '제목', '한 줄 요약', '날짜', '마감일', '링크', '올린 사람', '메모'];
const PRESS_HEADERS = ['게시', '날짜', '매체', '기사 제목', '한 줄 요약', '링크', '올린 사람', '메모'];
const NOTICE_TYPES = ['대회', '모집', '소식', '기타'];
const LIMIT = { notices: 20, press: 30, youtube: 6, instagram: 9 };
const ROWS = 1000;
const DAY = 24 * 60 * 60 * 1000;
const PROTECT_NOTE = '게시 체크는 관리자만';

const SETTING_ROWS = [
  ['유튜브 채널', '', '채널 주소(https://www.youtube.com/@…) 또는 UC로 시작하는 채널 ID'],
  ['알림 받을 메일', '', '인스타 키 갱신 실패 같은 문제가 생기면 이 주소로 메일이 갑니다. 비우면 시트 주인에게 갑니다.'],
  ['아래는 자동으로 채워집니다', '', ''],
  ['마지막 갱신', '', ''],
  ['유튜브 상태', '', ''],
  ['인스타 상태', '', ''],
  ['인스타 키 만료 예정', '', ''],
  ['홈페이지 연결 주소', '', '배포 뒤 웹 앱 주소가 여기 표시됩니다']
];

const GUIDE_LINES = [
  ['SFC 홈페이지 소식 시트 사용법'],
  [''],
  ['공지 탭'],
  ['한 줄에 공지 하나를 적습니다. 제목과 날짜는 꼭 채워 주세요.'],
  ['날짜는 행사일(없으면 올리는 날), 마감일은 신청·모집 마감일입니다. 마감일이 지나면 홈페이지에서 자동으로 내려갑니다.'],
  ['링크에는 블로그 글이나 신청서처럼 자세한 안내가 있는 주소를 넣습니다. https://로 시작해야 합니다.'],
  [''],
  ['언론보도 탭'],
  ['기사 제목, 매체, 날짜, 원문 링크를 적고 한 줄 요약은 우리 말로 짧게 씁니다.'],
  ['기사 본문이나 사진을 옮겨 붙이지 않습니다. 홈페이지에는 제목·요약·링크만 나갑니다.'],
  [''],
  ['게시'],
  ['입력만으로는 홈페이지에 나가지 않습니다. 관리자가 확인하고 게시 칸에 체크하면 5분 안에 반영됩니다.'],
  ['내리고 싶으면 체크를 풀면 됩니다. 줄을 지우지 않아도 됩니다.'],
  [''],
  ['유튜브·인스타그램은 각 채널에 올리기만 하면 한 시간 안에 홈페이지에 자동으로 나타납니다.']
];

/* ---------- 메뉴 ---------- */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('SFC 홈페이지')
    .addItem('처음 설정', 'setup')
    .addItem('지금 새로고침', 'refreshNow')
    .addItem('자동 새로고침 켜기', 'installTriggers')
    .addSeparator()
    .addItem('인스타 키 넣기', 'setInstagramToken')
    .addItem('연결 상태 보기', 'showStatus')
    .addToUi();
}

/* ---------- 처음 설정: 탭과 칸 만들기 ---------- */

function setup() {
  const ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone(TZ);

  const notice = ensureSheet_(ss, SHEET.notice, NOTICE_HEADERS);
  const press = ensureSheet_(ss, SHEET.press, PRESS_HEADERS);

  // 공지
  checkboxes_(notice, 'A2:A' + ROWS);
  notice.getRange('B2:B' + ROWS).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(NOTICE_TYPES, true).setAllowInvalid(false).build());
  dates_(notice, 'E2:F' + ROWS);
  links_(notice, 'G2:G' + ROWS);
  notice.getRange('C2:D' + ROWS).setWrap(true);
  widths_(notice, [52, 72, 260, 320, 100, 100, 240, 90, 200]);
  greyOutExpired_(notice);

  // 언론보도
  checkboxes_(press, 'A2:A' + ROWS);
  dates_(press, 'B2:B' + ROWS);
  links_(press, 'F2:F' + ROWS);
  press.getRange('D2:E' + ROWS).setWrap(true);
  widths_(press, [52, 100, 110, 300, 320, 240, 90, 200]);

  setupSettings_(ss);
  setupGuide_(ss);
  setupStore_(ss);

  protectPublish_(notice);
  protectPublish_(press);

  // 처음 만들어진 빈 탭 정리
  ss.getSheets().forEach(function (sh) {
    const name = sh.getName();
    if ((name === 'Sheet1' || name === '시트1') && sh.getLastRow() === 0 && ss.getSheets().length > 1) {
      ss.deleteSheet(sh);
    }
  });

  ss.setActiveSheet(notice);
  SpreadsheetApp.getUi().alert('처음 설정을 마쳤습니다.\n\n설정 탭에 유튜브 채널 주소와 알림 받을 메일을 적은 뒤, 메뉴에서 "지금 새로고침"을 눌러 주세요.');
}

function ensureSheet_(ss, name, headers) {
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (headers && !sh.getRange(1, 1).getValue()) {
    sh.getRange(1, 1, 1, headers.length).setValues([headers])
      .setFontWeight('bold').setBackground('#f3f5f8');
    sh.setFrozenRows(1);
  }
  return sh;
}

function checkboxes_(sh, a1) {
  sh.getRange(a1).setDataValidation(SpreadsheetApp.newDataValidation().requireCheckbox().build());
  sh.getRange(a1).setHorizontalAlignment('center');
}

function dates_(sh, a1) {
  sh.getRange(a1)
    .setDataValidation(SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false)
      .setHelpText('날짜를 적어 주세요. 예: 2027-01-15').build())
    .setNumberFormat('yyyy-mm-dd');
}

function links_(sh, a1) {
  sh.getRange(a1).setDataValidation(SpreadsheetApp.newDataValidation().requireTextIsUrl().setAllowInvalid(false)
    .setHelpText('https://로 시작하는 주소를 넣어 주세요.').build());
}

function widths_(sh, list) {
  list.forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
}

function greyOutExpired_(sh) {
  const range = sh.getRange('A2:I' + ROWS);
  const rules = sh.getConditionalFormatRules().filter(function (r) {
    const c = r.getBooleanCondition();
    return !(c && String(c.getCriteriaValues()[0]).indexOf('$F2<TODAY()') >= 0);
  });
  rules.push(SpreadsheetApp.newConditionalFormatRule()
    .whenFormulaSatisfied('=AND($F2<>"",$F2<TODAY())')
    .setFontColor('#9aa0a8')
    .setRanges([range]).build());
  sh.setConditionalFormatRules(rules);
}

function setupSettings_(ss) {
  const sh = ensureSheet_(ss, SHEET.settings, ['항목', '값', '설명']);
  const existing = sh.getRange('A:A').getValues().map(function (r) { return r[0]; });
  SETTING_ROWS.forEach(function (row) {
    if (existing.indexOf(row[0]) < 0) sh.appendRow(row);
  });
  widths_(sh, [170, 320, 460]);
  sh.getRange('C:C').setWrap(true).setFontColor('#646b76');
}

function setupGuide_(ss) {
  const sh = ensureSheet_(ss, SHEET.guide, null);
  sh.clear();
  sh.getRange(1, 1, GUIDE_LINES.length, 1).setValues(GUIDE_LINES).setWrap(true);
  sh.setColumnWidth(1, 720);
  sh.getRange('A1').setFontWeight('bold').setFontSize(13);
  ['A3', 'A8', 'A12'].forEach(function (a) { sh.getRange(a).setFontWeight('bold'); });
}

function setupStore_(ss) {
  const sh = ensureSheet_(ss, SHEET.store, null);
  if (!sh.getRange('A1').getValue()) {
    sh.getRange('A1:B2').setValues([['youtube', '[]'], ['instagram', '[]']]);
  }
  sh.hideSheet();
}

function protectPublish_(sh) {
  try {
    const done = sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).some(function (p) {
      return p.getDescription() === PROTECT_NOTE;
    });
    if (done) return;
    const p = sh.getRange('A2:A' + ROWS).protect().setDescription(PROTECT_NOTE);
    const me = Session.getEffectiveUser();
    p.addEditor(me);
    p.removeEditors(p.getEditors().filter(function (u) { return u.getEmail() !== me.getEmail(); }));
    if (p.canDomainEdit()) p.setDomainEdit(false);
  } catch (err) {
    // 보호를 걸 수 없는 계정이면 건너뛴다. 게시 체크는 관리자끼리 약속으로 관리한다.
  }
}

/* ---------- 설정과 상태 ---------- */

function settingsSheet_() {
  return SpreadsheetApp.getActive().getSheetByName(SHEET.settings);
}

function getSetting_(label) {
  const sh = settingsSheet_();
  if (!sh) return '';
  const rows = sh.getDataRange().getValues();
  for (let i = 0; i < rows.length; i++) {
    if (rows[i][0] === label) return String(rows[i][1] || '').trim();
  }
  return '';
}

function setStatus_(label, value) {
  const sh = settingsSheet_();
  if (!sh) return;
  const rows = sh.getDataRange().getValues();
  for (let i = 0; i < rows.length; i++) {
    if (rows[i][0] === label) { sh.getRange(i + 1, 2).setValue(value); return; }
  }
  sh.appendRow([label, value, '']);
}

function nowText_() {
  return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm');
}

/* ---------- 유튜브·인스타 새로고침 ---------- */

function refreshNow() {
  refreshAll();
  showStatus();
}

function refreshAll() {
  const errors = [];

  try {
    const yt = fetchYoutube_();
    if (yt) {
      saveStore_('youtube', yt);
      setStatus_('유튜브 상태', '정상 · 영상 ' + yt.length + '개');
    } else {
      setStatus_('유튜브 상태', '채널이 아직 설정되지 않았습니다');
    }
  } catch (err) {
    errors.push('유튜브: ' + err.message);
    setStatus_('유튜브 상태', '오류 · ' + err.message + ' (마지막으로 받은 영상은 그대로 보입니다)');
  }

  try {
    refreshInstagramTokenIfDue_();
    const ig = fetchInstagram_();
    if (ig) {
      saveStore_('instagram', ig);
      setStatus_('인스타 상태', '정상 · 게시물 ' + ig.length + '개');
    } else {
      setStatus_('인스타 상태', '키가 아직 없습니다');
    }
  } catch (err) {
    errors.push('인스타그램: ' + err.message);
    setStatus_('인스타 상태', '오류 · ' + err.message + ' (마지막으로 받은 게시물은 그대로 보입니다)');
  }

  setStatus_('마지막 갱신', nowText_());
  CacheService.getScriptCache().remove('payload');
  if (errors.length) alert_(errors.join('\n'));
}

function saveStore_(key, list) {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET.store) || ensureSheet_(SpreadsheetApp.getActive(), SHEET.store, null);
  const row = key === 'youtube' ? 1 : 2;
  sh.getRange(row, 1, 1, 2).setValues([[key, JSON.stringify(list)]]);
}

function readStore_(key) {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET.store);
  if (!sh) return [];
  try {
    return JSON.parse(sh.getRange(key === 'youtube' ? 1 : 2, 2).getValue() || '[]');
  } catch (err) {
    return [];
  }
}

/* 유튜브 */

function fetchYoutube_() {
  const source = getSetting_('유튜브 채널');
  if (!source) return null;
  const id = youtubeChannelId_(source);
  const res = UrlFetchApp.fetch('https://www.youtube.com/feeds/videos.xml?channel_id=' + id, { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) throw new Error('새 영상 목록을 받지 못했습니다 (' + res.getResponseCode() + ')');

  const root = XmlService.parse(res.getContentText()).getRootElement();
  const atom = XmlService.getNamespace('http://www.w3.org/2005/Atom');
  const yt = XmlService.getNamespace('yt', 'http://www.youtube.com/xml/schemas/2015');
  return root.getChildren('entry', atom).slice(0, LIMIT.youtube).map(function (e) {
    const vid = e.getChildText('videoId', yt);
    const linkEl = e.getChild('link', atom);
    const url = linkEl ? linkEl.getAttribute('href').getValue() : 'https://www.youtube.com/watch?v=' + vid;
    return {
      id: vid,
      title: e.getChildText('title', atom) || '',
      date: (e.getChildText('published', atom) || '').slice(0, 10),
      url: url,
      thumb: 'https://i.ytimg.com/vi/' + vid + '/hqdefault.jpg',
      short: url.indexOf('/shorts/') >= 0
    };
  });
}

function youtubeChannelId_(source) {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('YT_SOURCE') === source && props.getProperty('YT_ID')) return props.getProperty('YT_ID');

  let id = '';
  if (/^UC[\w-]{22}$/.test(source)) id = source;
  const direct = source.match(/channel\/(UC[\w-]{22})/);
  if (!id && direct) id = direct[1];
  if (!id) {
    const url = source.charAt(0) === '@' ? 'https://www.youtube.com/' + source
      : (/^https?:\/\//i.test(source) ? source : 'https://www.youtube.com/@' + source);
    const html = UrlFetchApp.fetch(url, { muteHttpExceptions: true, headers: { 'Accept-Language': 'ko' } }).getContentText();
    const m = html.match(/"externalId":"(UC[\w-]{22})"/) ||
      html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})"/) ||
      html.match(/"channelId":"(UC[\w-]{22})"/);
    if (!m) throw new Error('채널 주소에서 채널 ID를 찾지 못했습니다. 설정 탭에 UC로 시작하는 채널 ID를 직접 넣어 주세요');
    id = m[1];
  }
  props.setProperties({ YT_SOURCE: source, YT_ID: id });
  return id;
}

/* 인스타그램 */

function setInstagramToken() {
  const ui = SpreadsheetApp.getUi();
  const answer = ui.prompt('인스타 키 넣기',
    'Meta 개발자 앱에서 받은 인스타그램 접근 키를 붙여넣어 주세요.\n키는 이 스크립트 안에만 저장되고 시트에는 보이지 않습니다.',
    ui.ButtonSet.OK_CANCEL);
  if (answer.getSelectedButton() !== ui.Button.OK) return;
  const token = answer.getResponseText().trim();
  if (!token) return;

  const res = UrlFetchApp.fetch('https://graph.instagram.com/me?fields=user_id,username&access_token=' + encodeURIComponent(token),
    { muteHttpExceptions: true });
  const body = parseJson_(res.getContentText());
  if (!body || !body.username) {
    ui.alert('키를 확인하지 못했습니다.\n' + ((body && body.error && body.error.message) || '응답이 올바르지 않습니다'));
    return;
  }
  const now = Date.now();
  PropertiesService.getScriptProperties().setProperties({
    IG_TOKEN: token,
    IG_REFRESHED: String(now),
    IG_EXPIRES: String(now + 60 * DAY),
    IG_USER: body.username
  });
  setStatus_('인스타 키 만료 예정', Utilities.formatDate(new Date(now + 60 * DAY), TZ, 'yyyy-MM-dd') + ' (일주일마다 자동 갱신)');
  refreshAll();
  ui.alert('@' + body.username + ' 계정과 연결했습니다.');
}

function refreshInstagramTokenIfDue_() {
  const props = PropertiesService.getScriptProperties();
  const token = props.getProperty('IG_TOKEN');
  if (!token) return;
  const last = Number(props.getProperty('IG_REFRESHED') || 0);
  if (Date.now() - last < 7 * DAY) return;

  const res = UrlFetchApp.fetch('https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=' +
    encodeURIComponent(token), { muteHttpExceptions: true });
  const body = parseJson_(res.getContentText());
  if (!body || !body.access_token) {
    const expires = Number(props.getProperty('IG_EXPIRES') || 0);
    const left = Math.max(0, Math.floor((expires - Date.now()) / DAY));
    throw new Error('인스타 키 자동 갱신에 실패했습니다 (남은 기간 약 ' + left + '일). ' +
      ((body && body.error && body.error.message) || ''));
  }
  const expiresAt = Date.now() + Number(body.expires_in || 60 * 24 * 3600) * 1000;
  props.setProperties({ IG_TOKEN: body.access_token, IG_REFRESHED: String(Date.now()), IG_EXPIRES: String(expiresAt) });
  setStatus_('인스타 키 만료 예정', Utilities.formatDate(new Date(expiresAt), TZ, 'yyyy-MM-dd') + ' (일주일마다 자동 갱신)');
}

function fetchInstagram_() {
  const token = PropertiesService.getScriptProperties().getProperty('IG_TOKEN');
  if (!token) return null;
  const url = 'https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp' +
    '&limit=' + LIMIT.instagram + '&access_token=' + encodeURIComponent(token);
  const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  const body = parseJson_(res.getContentText());
  if (!body || body.error || !body.data) {
    throw new Error((body && body.error && body.error.message) || '게시물 목록을 받지 못했습니다 (' + res.getResponseCode() + ')');
  }
  return body.data.map(function (m) {
    return {
      id: m.id,
      type: m.media_type,
      image: m.media_type === 'VIDEO' ? (m.thumbnail_url || '') : (m.media_url || ''),
      url: m.permalink || '',
      date: Utilities.formatDate(new Date(m.timestamp), TZ, 'yyyy-MM-dd'),
      caption: shortCaption_(m.caption)
    };
  }).filter(function (m) { return m.image && m.url; });
}

function shortCaption_(text) {
  const first = String(text || '').split('\n').filter(function (l) { return l.trim(); })[0] || '';
  return first.length > 80 ? first.slice(0, 79) + '…' : first;
}

/* ---------- 홈페이지가 받아 가는 주소 ---------- */

function doGet(e) {
  const cache = CacheService.getScriptCache();
  let json = cache.get('payload');
  if (!json) {
    json = JSON.stringify(buildPayload_());
    try { cache.put('payload', json, 300); } catch (err) { /* 너무 크면 캐시 없이 보낸다 */ }
  }
  const cb = e && e.parameter && e.parameter.callback;
  if (cb && /^[A-Za-z_$][\w$.]{0,40}$/.test(cb)) {
    return ContentService.createTextOutput(cb + '(' + json + ')').setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

function buildPayload_() {
  return {
    updated: nowText_(),
    notices: readNotices_(),
    press: readPress_(),
    youtube: readStore_('youtube'),
    instagram: readStore_('instagram')
  };
}

function readNotices_() {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET.notice);
  if (!sh || sh.getLastRow() < 2) return [];
  const today = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
  return sh.getRange(2, 1, sh.getLastRow() - 1, NOTICE_HEADERS.length).getValues()
    .filter(function (r) { return r[0] === true && text_(r[2]); })
    .map(function (r) {
      return {
        type: text_(r[1]),
        title: text_(r[2]),
        summary: text_(r[3]),
        date: date_(r[4]),
        until: date_(r[5]),
        url: url_(r[6])
      };
    })
    .filter(function (n) { return !n.until || n.until >= today; })
    .sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); })
    .slice(0, LIMIT.notices);
}

function readPress_() {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET.press);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, PRESS_HEADERS.length).getValues()
    .filter(function (r) { return r[0] === true && text_(r[3]) && url_(r[5]); })
    .map(function (r) {
      return {
        date: date_(r[1]),
        source: text_(r[2]),
        title: text_(r[3]),
        summary: text_(r[4]),
        url: url_(r[5])
      };
    })
    .sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); })
    .slice(0, LIMIT.press);
}

function text_(v) {
  return String(v == null ? '' : v).trim();
}

function date_(v) {
  if (v instanceof Date && !isNaN(v)) return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  const s = text_(v);
  return /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : '';
}

function url_(v) {
  const s = text_(v);
  return /^https?:\/\/\S+$/i.test(s) ? s : '';
}

function parseJson_(s) {
  try { return JSON.parse(s); } catch (err) { return null; }
}

/* ---------- 자동 새로고침과 알림 ---------- */

function installTriggers() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'refreshAll') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('refreshAll').timeBased().everyHours(1).create();
  refreshAll();
  SpreadsheetApp.getUi().alert('자동 새로고침을 켰습니다. 이제 한 시간마다 유튜브·인스타 새 게시물을 받아 옵니다.');
}

function alert_(message) {
  const props = PropertiesService.getScriptProperties();
  const last = Number(props.getProperty('LAST_ALERT') || 0);
  if (Date.now() - last < 12 * 60 * 60 * 1000) return; // 같은 문제로 메일이 쏟아지지 않게 12시간에 한 번만
  const to = getSetting_('알림 받을 메일') || Session.getEffectiveUser().getEmail();
  if (!to) return;
  MailApp.sendEmail(to, '[SFC 홈페이지] 소식 연결에 문제가 생겼습니다',
    message + '\n\n시트의 설정 탭에서 상태를 확인해 주세요.\n' + SpreadsheetApp.getActive().getUrl());
  props.setProperty('LAST_ALERT', String(Date.now()));
}

function showStatus() {
  let url = '';
  try { url = ScriptApp.getService().getUrl() || ''; } catch (err) { url = ''; }
  if (url) setStatus_('홈페이지 연결 주소', url);
  const lines = ['마지막 갱신', '유튜브 상태', '인스타 상태', '인스타 키 만료 예정', '홈페이지 연결 주소'].map(function (k) {
    return k + ': ' + (getSetting_(k) || '-');
  });
  SpreadsheetApp.getUi().alert('연결 상태', lines.join('\n'), SpreadsheetApp.getUi().ButtonSet.OK);
}
