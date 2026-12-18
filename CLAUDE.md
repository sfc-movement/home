# SFC 공식 홈페이지 리뉴얼 시안 (home) — 관리 지침

- 주소: https://sfc-movement.github.io/home/ (GitHub Pages, `main` 브랜치 루트)
- 관리 요청자: 대학청년사역부 최 간사님(총무). 호칭은 "간사님".
- 성격: SFC 학생신앙운동 공식 홈페이지 리뉴얼 시안(시안 B). 피드백 수렴 및 개편 작업을 진행 중이다.

## 파일 구조 — 현재 저장소는 정적 HTML/CSS/JS 직접 수정 방식

| 파일 | 역할 |
|---|---|
| `index.html` | 메인 |
| `first.html` · `history.html` · `vision.html` · `identity.html` · `org.html` | SFC 소개 (처음이라면·역사 스크롤 필름·비전·정체성·조직) |
| `ministry.html` · `vision-trip.html` · `apsionary.html` | 사역·비전트립·엡셔너리 |
| `join.html` · `apply.html` · `sponsor.html` | 함께하기·가입 신청하기·후원 |
| `about.html` | 예전 `about.html#...` 해시를 각 소개 페이지로 보내는 리다이렉트 |
| `assets/site.js` | 상단 메뉴·서랍 메뉴·바닥 사이트맵(`MENU`)과 외부 링크 새 창 처리 |
| `assets/site.css` · `assets/about.css` · `assets/home-b.css` | 공통 레이아웃·시안 B 본문·메인 스타일 (그 외 페이지별 CSS/JS는 `assets/` 참고) |
| `assets/feedback.js` | 우측 하단 '개선 제안' 버튼 (현재 복사·이메일 안내, 추후 Google Apps Script 연결 예정) |
| `assets/fonts/` · `assets/img/` · `assets/audio/` | 자체 호스팅 글꼴·이미지·역사 필름 배경음 |

- 참고: `assets/site.js` 상단에 `build.py` 주석이 남아 있으나 현재 이 저장소에는 별도 빌드 스크립트가 없다. 루트 `.html`과 `assets/`를 직접 수정한다(추후 빌드 도구를 도입하면 이 지침을 갱신한다).
- 공통 머리글(`<header class="top">`)과 바닥글(`<footer class="foot">`)이 각 루트 `.html`에 들어 있으므로, 머리글·바닥글이나 캐시 무효화 쿼리(`?v=...`)를 바꿀 때는 12개 페이지(`about.html` 제외)를 함께 맞춘다.
- 작업 순서: `git pull --rebase` → 수정 → 로컬 미리보기(`python3 -m http.server`) 및 브라우저(390px·1440px) 확인 → `git pull --rebase` → 커밋·푸시(1~2분 뒤 반영).

## 합의된 원칙

- 제목 위 작은 머리글, 01/02 번호, 카드 왼쪽 색 막대, 유니코드 화살표 같은 'AI 티' 나는 장식은 쓰지 않는다.
- 상단 메뉴는 마우스를 올린 메뉴의 하위메뉴만 펼친다.
- 시안 B 톤: 흑백 절제를 바탕으로 SFC 블루(True Blue)를 정체성 포인트로 쓰며, 5:7 엇갈린 격자(`.ab-grid`)와 여백으로 위계를 만든다.
- 머리글 배지는 로고와 같은 파랑 단색(`assets/img/badge-blue.svg`)으로 로고 높이에 맞춘다.
- 색을 바꾼 뒤에는 밝은/다크 모드 모두 글자 대비(WCAG AA 4.5:1)를 확인한다.

## 공동관리 (Claude + Antigravity)

- 이 저장소는 Claude와 Antigravity가 함께 `main` 브랜치에 커밋한다.
- **작업 시작 전과 푸시 직전에 반드시 `git pull --rebase`** 해서 상대 쪽 작업과 충돌하지 않게 한다.
- 커밋 메시지는 한국어 한 줄(`페이지/영역: 바꾼 내용`)로 통일한다.
- **원칙은 말하지 않아도 지침에 남긴다.** 간사님과 대화하며 디자인·문체·운영 원칙이 새로 정해지거나 바뀌면, 따로 요청이 없어도 같은 작업 커밋에서 이 파일 '합의된 원칙'에 한 줄로 추가·수정한다. 한 번만 쓰는 지시(특정 문구 수정 등)는 적지 않는다.
- 상대 도구가 남긴 지침 변경은 작업 전 `git pull --rebase`로 받아 그대로 따른다. 어긋나는 원칙이 보이면 임의로 고치지 말고 간사님께 확인한다.
