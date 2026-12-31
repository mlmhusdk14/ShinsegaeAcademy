# 공통 GNB 관리

GNB 메뉴 구성·링크·템플릿·동작은 `resources/js/gnb.js`, PC/MO 스타일은 `resources/css/gnb.css`에서 관리합니다. 각 HTML의 `data-gnb` 마운트 직후 공통 스크립트를 동기 실행하므로 로컬 HTML을 직접 열어도 동작하고 별도 서버·빌드·fetch가 필요하지 않습니다.

```html
<div class="nav siteGnb" data-gnb data-gnb-theme="sub" data-gnb-device="desktop"
     data-gnb-auth="member" data-gnb-user-name="이세계" data-gnb-collection-count="99"></div>
<script src="../resources/js/gnb.js"></script>
```

각 페이지 head에는 `gnb.css`를 연결합니다. 기존 페이지별 헤더의 메뉴 마크업이나 별도 호버 이벤트를 추가하지 않습니다.

적용 대상은 PC 44개·모바일 23개 HTML입니다. 별도 구조의 구형 메인 백업 `index_backup.html`, `indexm_backup.html`은 대상에서 제외했습니다.

| 속성 | 값 | 용도 |
| --- | --- | --- |
| data-gnb-theme | main / sub | 투명한 메인 GNB와 흰색 서브 GNB |
| data-gnb-surface | light (선택) | 밝은 메인 비주얼의 진한 로고·글자·아이콘 |
| data-gnb-device | desktop / mobile | PC 최소 1280px / 모바일 전용 레이아웃 |
| data-gnb-auth | member / guest | 고객명·로그인 문구, 로그인/로그아웃 아이콘 동작 |
| data-gnb-user-name | 고객명 | 실제 회원 데이터 연동 위치 |
| data-gnb-collection-count | 숫자 | 마이컬렉션 개수 |

## 메뉴·주소 수정

- `config.menus`: 콘텐츠(콘텐츠·큐레이션·콘텐츠 스케줄), 카탈로그, 신세계 아카데미(아카데미 소개), 서비스(고객 혜택·신청 안내·공지사항 순서).
- `config.branches`: 디자인 기준 카탈로그 점포명과 순서. 6열·2행입니다.
- `config.routes`: 기존 로컬 페이지의 PC/MO 경로. 모바일 전용 파일이 아직 없는 안내·혜택·공지사항은 기존 PC 파일로 연결합니다.
- `config.salonUrl`: 살롱 주소 확정 후 한 곳에 설정합니다.
- `config.catalogUrls`: 점포 key별 실제 카탈로그 주소 확정 후 설정합니다.

살롱·점포별 카탈로그 URL은 미전달 상태입니다. 주소가 없는 링크는 임의 페이지를 열지 않고 `aria-disabled`와 기본 클릭 방지로 보류합니다. 확정된 주소를 설정하면 전체 화면에 적용됩니다.

## 인증 상태 및 링크 검수

- 기본 상태는 HTML 속성을 사용합니다. `?auth=logged-in` 또는 `?auth=logged-out`이 있으면 해당 상태를 우선합니다.
- 같은 사이트의 GNB 링크는 이 퍼블리싱 상태를 유지합니다. 외부 살롱·카탈로그 주소에는 상태 파라미터를 추가하지 않습니다.
- 로고 → 메인, 고객명·마이페이지 아이콘 → 마이페이지, 컬렉션 아이콘 → 마이컬렉션, 로그인 문구/아이콘 → 로그인 화면입니다.
- 로그인 상태에서 로그아웃 아이콘 → `index.html?auth=logged-out` 또는 모바일 메인으로 이동합니다. 실제 세션 종료는 개발 API 연동 대상입니다.
- `mainAuthState.js`는 메인 본문의 회원 정보 표시만 처리합니다. GNB 링크를 별도로 덮어쓰지 않습니다.
- PC는 마우스오버와 키보드 포커스/아래 화살표로 서브메뉴를 열고 Escape 또는 영역 이탈로 닫습니다.
- 모바일은 하단 메뉴 버튼으로 전체 메뉴를 열고 메뉴 제목 클릭으로 아코디언을 전환합니다.

## 디자인 및 검수 범위

Figma `Yyqf90dqsQYqpGSPirrPgC`, 노드 `3815:96824`를 기준으로 서브메뉴를 구현했습니다. PC 호버 메뉴는 메인·서브에서 동일한 배경 `#FFFBF2`, 글자 `#222`, 선택/호버 `#F22C2D`, 16px/500 및 항목 간격 64px를 사용합니다. 콘텐츠 메뉴는 90px, 카탈로그 120px, 소개·안내는 68px입니다.

`gnb_*.svg`는 피그마 원본이며 분할 아이콘은 원본 치수를 유지해 24px 슬롯에 배치합니다. 메인에서는 같은 형태를 흰색으로 표시하고 스크롤 후 서브 색상으로 전환합니다.

아이콘 상태는 Figma 노드 `4022:87903` 기준입니다. 마이페이지·마이컬렉션·로그인/로그아웃 아이콘은 hover 및 키보드 포커스 시 원본 빨강(`#F22C2D`) SVG로 전환합니다. 메인의 흰색 필터는 hover SVG에 적용하지 않으며, 마이컬렉션 건수 배지는 유지합니다. 건수가 없는 컬렉션은 디자인의 별도 기본/hover 자산을 사용합니다.

브라우저 접근 제한으로 실제 렌더링 검수는 수행하지 못했습니다. 67개 파일의 마운트·링크·자산 참조, PC/MO 회원·비회원 상태, 메뉴·키보드·모바일 아코디언 동작을 DOM으로 검증했습니다. 기존 결제·자녀 팝업 동작 테스트도 통과했습니다. 1280·1920·3440px 정렬 계산은 모의 좌표로 확인했으며 실제 글줄·기기별 렌더링 검수와 구분합니다.
