# SFC 공식 홈페이지 리뉴얼 과업 목록 (TASKS)

며칠에 걸쳐 하나씩 진행할 수 있도록 **5단계(Day 1 ~ Day 5)**로 나눈 공동 과업 목록입니다.

## 사용법 (간사님 · Claude · Antigravity 공통)
- 번호로 지시해 주시면(`예: 1-1~1-4 해줘`, `Day 2 시작하자`) Claude와 Antigravity 어느 쪽이든 바로 이어서 작업합니다.
- 작업을 마친 항목은 같은 커밋에서 `- [x]`로 체크하고 `(완료: YYYY-MM-DD, Antigravity/Claude)`를 적습니다.
- 모든 작업은 `CLAUDE.md`의 **합의된 원칙**(청색 `#27509b` + 흑백·회색, 정적 HTML·CSS·JS 유지, 빌드 도구 미도입, 메인 사역 목록형 유지, 이음 연회색 카드 통일 등)을 따릅니다.
- 표기: **`[바로 가능]`** 추가 자료 없이 바로 수정 가능 / **`[확인 필요]`** 간사님 방향 결정 또는 사진·링크 자료 필요

---

## Day 1 — 화면 깨짐 · 가독성 · 기본 오류 수정

- [x] **1-1** `[바로 가능]` **모바일(390px) 머리글 가로 넘침(+21px) 해소** (완료: 2026-12-19, Antigravity — 390px 기준 배지+로고+단체명+처음이라면+핀+햄버거 1줄 안착, 가로 넘침 0px, `.top-campus` `aria-label` 추가)
  - 내용: 390px 화면에서 배지+로고+단체명+`처음이라면`+핀+햄버거가 한 줄에 넘쳐 햄버거 버튼이 잘리는 문제 해결(배지·로고는 `CLAUDE.md` 원칙대로 함께 유지).
  - 대상: `assets/about.css`, `assets/site.css`
- [x] **1-2** `[바로 가능]` **메인 ‘이음’ `SFConnect` 배너 부제 글자 대비 수정** (완료: 2026-12-19, Antigravity — 남색 바탕 위 부제 밝은 흰색 `rgba(255,255,255,.88)` 적용)
  - 내용: 남색 바탕(`#141c44`) 위 부제(`.go-app .go-t small`)가 어두운 회색(`--a-2`)에 `opacity: .78`이 겹쳐 거의 보이지 않는 문제 수정(WCAG AA 4.5:1 이상 확보).
  - 대상: `assets/home-b.css`
- [x] **1-3** `[바로 가능]` **역사 스크롤 필름(`history.html`) 고문서 위 텍스트 가독성 보강** (완료: 2026-12-19, Antigravity — 하단·좌측 다중 그라데이션+방사형 scrim 및 텍스트 그림자 보강)
  - 내용: 밝은 고문서 이미지 위에 흰 글씨가 겹쳐 안 읽히는 구간에 어두운 그라데이션 배경막(scrim) 보강.
  - 대상: `assets/film.css`
- [x] **1-4** `[바로 가능]` **고정 서브탭 페이지 앵커 이동 시 상단 문장 가림 보정** (완료: 2026-12-19, Antigravity — 641~900px `.ab-tabs` 겹침 수정 및 PC 152px / 모바일 136px `scroll-padding-top` 보정)
  - 내용: `sponsor.html#letters`, `ministry.html#field` 등 앵커 이동 시 고정 머리글+서브탭 아래로 도입 문장이 가리지 않도록 `scroll-margin-top` / `scroll-padding-top` 조정.
  - 대상: `assets/about.css`
- [x] **1-5** `[바로 가능]` **메타태그 오류 수정 및 12개 페이지 일괄 점검** (완료: 2026-12-19, Antigravity — `og-thumb.jpg` 신규 제작, 12개 페이지 `og:image` 절대주소+캐시 쿼리 `?v=2` 및 `og:image:width/height`·`twitter:card` 반영, `apsionary.html` `og:url` 수정)
  - 내용: `apsionary.html`의 `og:url` 오기입(`vision-trip.html` → `apsionary.html`) 수정 및 전체 12개 페이지 `title`·`og:url`·`og:image` 확인.
  - 대상: `apsionary.html` 외 루트 `.html`
- [x] **1-6** `[확인 필요]` **첫 화면 큰 배지(`.hc-badge`) · 머리글 배지 상태 확인** (완료: 2026-12-19, Antigravity — 간사님 결정에 따라 첫 화면 `.hc-badge`를 PC·모바일 모두 제거하고 `CLAUDE.md` 원칙 갱신, 머리글 파랑 배지·새 로고는 유지)
  - 내용: `CLAUDE.md` 원칙(“배지 원래 크기 유지, 첫 화면 큰 배지 원래 색 유지”)과 현재 `home-b.css`(`.hc-badge{display:none}`)가 어긋난 상태 — 원칙대로 복원할지 최종 확인 후 반영.
  - 대상: `assets/home-b.css`, `assets/about.css`
- [x] **1-7** `[바로 가능]` **‘개선 제안’ 버튼 Apps Script 연동 및 모바일 겹침 완화** (완료: 2026-12-19, Antigravity — `cyam`·`field` 공통 Apps Script에 `'공식홈페이지'` 구분 연동, 실패 시 복사 안내 유지, 로고 청색 `#27509b` 통일 및 모바일 44×44 축소·`aria-label` 추가)
  - 내용: `cyam`·`field`와 같은 Google Apps Script(`공식홈페이지` 구분값)로 시트 저장·이메일 알림 연결, 모바일에서 본문을 덜 가리도록 크기·위치 다듬기.
  - 대상: `assets/feedback.js`

---

## Day 2 — 이미지 · 카드 · 시각 마감 다듬기

- [x] **2-1** `[확인 필요]` **`ministry.html`의 `영역` 배너(`field-exhibit.jpg`) 교체 또는 보정** (완료: 2026-12-19, Antigravity — 6개 사역 배너 즉시 로딩 전환, `field-exhibit.jpg` 상단 크롭 `50% 26%`으로 학생·선언문 중심 배치 및 하단 워터마크·어두운 구간 제거)
  - 내용: 현재 지나치게 어두워 검은 빈 박스처럼 보이는 영역 배너를 밝은 현장 사진으로 교체하거나 노출·크롭 보정.
  - 대상: `assets/img/about/`, `ministry.html`, `assets/mcard.css`
- [ ] **2-2** `[확인 필요]` **메인 사역 미리보기 사진 워터마크 정리(`p13.jpg`)**
  - 내용: `SFC WEBZINE` 모서리 워터마크가 보이는 사진을 원본/대체 사진으로 교체하거나 자연스럽게 크롭.
  - 대상: `assets/img/w26/`, `index.html`
  - 보류(2026-12-19): 사진공모전 진행 중 — 종료 후 원본/새 사진으로 보완 예정
- [x] **2-3** `[바로 가능]` **메인 ‘이음’ 카드 시각 균형 정리** (완료: 2026-12-19, Antigravity — 대학청년사역부 공식 벡터 워드마크 `cyam-wordmark.svg` 적용, 웹진·출판부 아이콘 정비, PC 카드 높이 통일 및 모바일 9번째 `SFC 총동문회` 가로형 바 배치)
  - 내용: 연회색 바탕 원칙을 유지하면서 모바일 2열 홀수 카드(`SFC 총동문회`) 배치 균형, `대학청년사역부` 마크 여백, `웹진`·`출판부` 로고 표현 보강.
  - 대상: `index.html`, `assets/home-b.css`
- [x] **2-4** `[바로 가능]` **메인 ‘최근 소식’ 좌우 2단(공지사항 · 언론 보도) 균형 조정** (완료: 2026-12-19, Antigravity — PC 2단 컬럼 높이 및 하단 ‘전체 보기’ 기준선 일치)
  - 내용: PC 화면에서 공지사항(1줄)과 언론 보도(2줄) 사이 하단 여백 불균형 완화.
  - 대상: `assets/home-b.css`
- [x] **2-5** `[바로 가능]` **경계 및 포커스 디테일 다듬기** (완료: 2026-12-19, Antigravity — `first.html` 하단 파란 띠·바닥글 경계 구분선 추가, PC GNB 포커스 링 40px 축소 및 청록 잔재 `#27509b` 통일)
  - 내용: `first.html` 하단 파란 띠와 남색 바닥글 경계 구분 정리 + PC 상단 메뉴 포커스/호버 영역 다듬기.
  - 대상: `assets/first.css`, `assets/site.css`, `assets/about.css`

---

## Day 3 — 메뉴 · 동선 · 사역 허브 구조 개편

- [x] **3-1** `[확인 필요]` **가입 신청(`apply.html`) 진입 동선 확보** (완료: 2026-12-19, Antigravity — `함께하기` 메뉴·바닥 사이트맵·`join.html`에 `apply.html` 연결, `apply.html` 소속 메뉴·빵부스러기 `함께하기`로 통일)
  - 내용: 현재 `first.html` 안에서만 연결된 `apply.html`을 상단 메뉴(`함께하기` 등)·바닥 사이트맵·메인/`join.html`에서 자연스럽게 도달할 수 있게 연결하고 `data-menu` 소속 정리.
  - 대상: `assets/site.js`, `apply.html`, `join.html`
- [x] **3-2** `[확인 필요]` **‘SFC가 처음이라면’ 노출 방식 정리** (완료: 2026-12-19 — 간사님 결정: 메인 진입 팝업·모바일/PC 머리글·`SFC 소개` 상단 탭 4개 모두 현행 유지)
  - 내용: 첫 화면 진입 팝업이 히어로·메뉴를 덮는 방식 유지 여부, PC 머리글 노출 여부, `SFC 소개` 하위 탭 포함 여부 결정 후 반영.
  - 대상: `index.html`, `assets/apply-pop.js`, `assets/about.css`
- [x] **3-3** `[확인 필요]` **메뉴 중복 정리 및 `org.html` 학생조직 연결** (완료: 2026-12-19, Antigravity — `학생조직 > 전국학생신앙운동`을 `org.html#students`로 구분 연결, `org.html` 학생조직 본문에 학원연합·교회연합 버튼 추가)
  - 내용: `SFC 소개 > 조직`과 `학생조직 > 전국학생신앙운동`이 모두 `org.html`을 가리키는 구조 정리 + `org.html` 본문에서 `교회연합`·`학원연합` 링크 바로 연결.
  - 대상: `assets/site.js`, `org.html`
- [x] **3-4** `[확인 필요]` **메인 ‘이음’ 사역 허브 재구성** (완료: 2026-12-19, Antigravity — `캠퍼스 찾기`·`대회정보사이트` 추가, `가족들` 미포함, 사역 사이트→공식 채널→총동문회·구홈페이지 순으로 메인·`site.js` 동기화)
  - 내용: `캠퍼스 찾기`(`campus.sfc.or.kr`)와 본부 사역서신 `가족들`(`family`) 포함 여부 결정 + 사역 홈페이지 / 앱·캠퍼스 / 공식 채널 역할이 드러나도록 순서·묶음 정리.
  - 대상: `index.html`, `assets/site.js`, `assets/home-b.css`
- [x] **3-5** `[확인 필요]` **`ministry.html` 구홈페이지 연결 구간 완충** (완료: 2026-12-19, Antigravity — `교회청소년`·`선교`·`훈련` 5개 링크를 새 준비 중 페이지 `soon.html?t=...`로 대체)
  - 내용: 새 사이트가 아직 없는 `교회청소년`·`선교`·`훈련`이 구홈페이지(`sfc.or.kr`)로 이동할 때 단절감이 크지 않도록 페이지 내 안내 보강 및 이동 표기 정리.
  - 대상: `ministry.html`, `soon.html`
- [ ] **3-6** `[확인 필요]` **개인 계정 URL을 공식 조직 주소로 정리**
  - 내용: `first.html`·`join.html`의 `hanrimrnf-star.github.io/sfc-winter/...` 링크를 `sfc-movement` 조직 저장소 또는 공식 도메인으로 교체.
  - 대상: `first.html`, `join.html`
  - 보류(2026-12-19): 간사님 결정 — 겨울 대회 주소가 이미 배포되어 있어 지금은 현행 유지

---

## Day 4 — 미완성 콘텐츠 채우기 · 공식 운영 준비

- [ ] **4-1** `[확인 필요]` **`first.html` 임시 콘텐츠 정리**
  - 내용: `"선배 사진"` / `"이름 · ○○대 ○○학과 ○○학번"` 3건을 실제 후기·사진으로 교체(자료 수집 전이면 임시 숨김) + ‘여름 중고생대회 링크 준비 중’ 정리.
  - 대상: `first.html`
- [ ] **4-2** `[확인 필요]` **`sponsor.html` 권역별 사역서신 정비**
  - 내용: 9개 권역의 ‘링크 준비 중’을 실제 링크로 채우거나, 준비 전까지는 본부 서신 중심으로 간결하게 표시.
  - 대상: `sponsor.html`
- [ ] **4-3** `[확인 필요]` **메인 ‘최근 소식’(공지사항 · 언론 보도) 운영 방식 확정**
  - 내용: 정식 오픈 후 구홈페이지 의존 없이 최근 소식을 어떻게 갱신할지(주기 수동 갱신 / JSON 관리 / 자동 수집 등) 결정 및 적용.
  - 대상: `index.html`
  - 진행: 구글 시트(공지·언론보도, 게시 체크·마감일 자동 내림) + 유튜브 RSS·인스타 API 자동 수집으로 결정. `apps-script/` 코드·설정 안내 작성(2026-12-19, Claude). 배포 완료(웹 앱 주소는 `assets/news.js`), 유튜브 수집 정상. 메인 '최근 소식'은 시트에 게시된 항목을 기존 목록과 합쳐 최신 5개 표시(`assets/news.js`). 메인 '영상과 사진' 구간 반영(유튜브 실데이터, 인스타는 키 연결 시 자동 표시). 남은 일: 인스타 키 연결(`apps-script/README.md` 6단계)
- [ ] **4-4** `[확인 필요]` **바닥글 기관 필수 정보 보강**
  - 내용: 저작권 표기(Copyright), `apply.html` 개인정보 수집에 대응하는 개인정보처리방침 안내, 모바일(390px) 본부 주소 줄바꿈 정비.
  - 대상: 12개 루트 `.html`, `assets/site.css`

---

## Day 5 — 코드 정리 · 접근성 · 최종 전수 점검

- [x] **5-1** `[바로 가능]` **미사용 자산 및 중복 CSS 정리** (완료: 2026-12-19, Antigravity — 미사용 `assets/home.css`·`hero.js`·`reel.js` 삭제, `home-b.css` 구 시안 죽은 규칙 제거 20.5KB→9.2KB 경량화, `org.html` 학생조직 버튼을 `CLAUDE.md` 원칙에 맞춰 `students.html`·`cyam/union-members.html`·`soon.html?t=churchunion`으로 동기화)
  - 내용: 미사용 파일(`assets/home.css`, `assets/hero.js`, `assets/reel.js` 등) 제거, `site.css`·`about.css`·`home-b.css` 사이 중복·덮어쓰기 규칙 정돈(정적 HTML·CSS·JS 구조 유지).
  - 대상: `assets/`, `org.html`
- [x] **5-2** `[바로 가능]` **15개 페이지 공통 머리글·바닥글 일치 검사** (완료: 2026-12-19, Antigravity — `students*.html`·`soon.html` 포함 15개 루트 `.html` 헤더·푸터·자산 쿼리·OG 메타·내부 링크·자산 경로 불일치 0건 검증)
  - 내용: 전체 15개 `.html`의 `<header>`, `<footer>`, 캐시 쿼리(`?v=`), `data-menu`, OG 메타 불일치 0건 검증.
  - 대상: 전체 루트 `.html`
- [x] **5-3** `[바로 가능]` **최종 전수 QA** (완료: 2026-12-19, Antigravity — PC 1440px·모바일 390px 가로 넘침·콘솔·404 0건 확인, 다크 모드 `.fbk` 모달/`fbk-copytext` 배경 및 `apply.css` 오류 텍스트 대비 보강)
  - 내용: 전체 15개 페이지 PC(1440px)·모바일(390px), 라이트·다크 모드 글자 대비(WCAG AA 4.5:1), 내·외부 링크 및 가입 신청 폼 동작 최종 확인.
