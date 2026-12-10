# ✈️ 트레블코리아 — 취향 테스트로 찾는 국내 여행지 추천

7개의 질문에 답하면 국내 여행지 20곳 중 나와 가장 잘 맞는 곳을 **매칭률(%)과 추천 이유**와 함께 알려 주고,
**1박 2일 코스 · 여행지 비교 · 예산 계산 · 준비물 체크리스트**까지 한 번에 준비할 수 있는 웹 서비스입니다.

- 배포 주소: https://travel-korea-two.vercel.app
- GitHub: https://github.com/bubin040612-blip/travel-korea
- 기획 문서: [PRD.md](PRD.md) · AI 개발 보고서: [AI_REPORT.md](AI_REPORT.md)

## 주요 기능

| 페이지 | 기능 |
|---|---|
| **홈** `/` | 서비스 소개, 이용 방법 3단계, 테마별 바로가기(바다·자연·역사·맛집 등 8개), 추천 여행지 |
| **취향 테스트** `/quiz` | 7문항을 한 단계씩 진행(진행 막대, 이전으로). 100점 만점 점수로 1~3위를 매칭률과 이유와 함께 보여 주고, 4~9위는 막대그래프로 표시 |
| **여행지 탐색** `/destinations` | 이름 검색, 권역·테마·계절·예산·대중교통 필터, 취향 매칭순·이름순·예산순 정렬. 홈의 테마 버튼을 누르면 필터가 걸린 채로 열림 |
| **여행지 상세** `/destinations/[slug]` | 20곳 각각의 소개, 꼭 가 볼 곳, 1박 2일 코스(1일차/2일차 탭), 대표 먹거리, 여행 정보, 비슷한 여행지 |
| **내 여행** `/my-trips` | 찜한 여행지 최대 3곳 비교표, 여행 계획(출발일·인원·숙소 유형별 예산 계산기, 준비물 체크리스트) |

- 찜 목록, 테스트 결과, 여행 계획은 **localStorage**에 저장되어 새로고침하거나 다시 접속해도 남아 있습니다.
- 모바일(375px)부터 PC까지 반응형이며, 키보드만으로도 모든 기능을 쓸 수 있습니다.

## 기술 스택

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (색상 토큰은 `src/app/globals.css`의 `@theme`)
- 글꼴: Noto Serif KR(제목), Noto Sans KR(본문) — `next/font/google`
- 배포: GitHub → **Vercel** (main 브랜치에 push하면 자동 배포)
- 외부 API, 로그인, 데이터베이스 없음. 여행지 사진 대신 CSS 그라데이션과 SVG 일러스트로 "엽서" 카드를 그림

## 로컬에서 실행하기

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

> Windows PowerShell에서 `npm.ps1을 로드할 수 없습니다` 오류가 나면 `npm` 대신 `npm.cmd`를 쓰세요.
> 예: `npm.cmd install`, `npm.cmd run dev`

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 (코드 수정 시 자동 새로고침) |
| `npm run build` | 배포용 빌드 (상세 페이지 20개 포함 28개 페이지를 미리 생성) |
| `npm run start` | 빌드한 결과를 실행 |
| `npm run lint` | 코드 검사 (ESLint) |
| `node scripts/build-pdf.mjs` | PRD.md + AI_REPORT.md를 제출용 PDF로 변환 (`submission/` 폴더) |

## 폴더 구조

```
src/
├─ app/                         페이지 (폴더 이름 = 주소)
│  ├─ layout.tsx                모든 페이지 공통: 글꼴, 내비게이션, 푸터, 메타데이터
│  ├─ page.tsx                  홈
│  ├─ quiz/page.tsx             취향 테스트
│  ├─ destinations/page.tsx     여행지 탐색
│  ├─ destinations/[slug]/      여행지 상세 (20개를 빌드 때 정적 생성)
│  ├─ my-trips/page.tsx         내 여행
│  ├─ not-found.tsx             404 페이지
│  └─ globals.css               색상·글꼴 토큰, 애니메이션
├─ components/                  화면 조각
│  ├─ NavBar.tsx                상단 메뉴 (현재 페이지 강조, 찜 개수 배지)
│  ├─ QuizFlow.tsx              테스트 진행과 결과 화면
│  ├─ Explorer.tsx              검색·필터·정렬
│  ├─ Postcard.tsx              여행지 "엽서" 그림 (그라데이션 + SVG)
│  ├─ DestinationCard.tsx       여행지 카드
│  ├─ ItineraryTabs.tsx         1박 2일 코스 탭
│  ├─ MyTrips.tsx               내 여행 탭 (찜·비교 / 여행 계획)
│  ├─ CompareTable.tsx          여행지 비교표
│  ├─ TripPlanner.tsx           예산 계산기 + 준비물 체크리스트
│  └─ SaveButton, PlanButton, MatchBadge
├─ data/destinations.ts         여행지 20곳 데이터
└─ lib/
   ├─ quiz.ts                   질문 목록과 매칭 점수 계산
   ├─ trip.ts                   여행 계획 타입, 예산 계산
   ├─ storage.ts                localStorage 저장·불러오기 (찜, 테스트 결과, 계획)
   └─ ui.ts                     버튼·카드 등 공통 스타일
scripts/build-pdf.mjs           제출용 PDF 만들기
```

## 코드 설명

### 1. 여행지 데이터 — `src/data/destinations.ts`
여행지 하나는 이름, 권역, 테마, 추천 계절, 어울리는 동행, 예산 수준(1~3), 대중교통 접근성(1~3), 여행 속도,
명소 4곳, 먹거리 3개, 1박 2일 코스, 팁, 엽서 색상으로 이루어진 객체입니다.
TypeScript 타입으로 테마·계절 값을 정해 두어서 오타가 있으면 빌드할 때 바로 오류가 납니다.

### 2. 추천 점수 — `src/lib/quiz.ts`
`scoreDestination(여행지, 답변)`이 7개 답변을 여행지 속성과 비교해 점수를 더합니다.

| 풍경 | 챙기고 싶은 것 | 스타일 | 계절 | 동행 | 예산 | 이동 |
|---|---|---|---|---|---|---|
| 25 | 20 | 15 | 15 | 10 | 10 | 5 |

테마 목록은 "가장 잘 어울리는 것부터" 적어 두고, 앞쪽에 있을수록 점수를 더 줍니다(예: 바다가 첫 번째 테마면 25점,
두 번째면 20점). 점수를 얻을 때마다 "바다 풍경" 같은 이유 문구도 함께 모아 결과 화면에 보여 줍니다.
`rankDestinations()`는 20곳을 점수순으로 정렬하고, 점수가 같으면 이름순으로 정렬해 항상 같은 결과가 나옵니다.

### 3. 브라우저 저장 — `src/lib/storage.ts`
`createLocalStore(키)`가 localStorage의 값을 읽고 쓰는 작은 저장소를 만들고,
React의 `useSyncExternalStore`로 화면과 연결합니다. 그래서 상세 페이지에서 찜하면 상단 메뉴의 찜 개수 배지가
바로 바뀌고, 다른 탭에서 바꾼 내용도 반영됩니다. `useSaved()`, `useQuizAnswers()`, `useTrips()` 세 가지 훅을 씁니다.

### 4. 예산 계산 — `src/lib/trip.ts`
`calcBudget(계획)`이 숙박비(게스트하우스는 1인 기준, 모텔·호텔은 2인 1실 기준 × 박 수),
식비·입장료(1인 하루 금액 × 인원 × 일수), 교통비(1인 왕복 × 인원)를 더해
총액과 1인당 금액을 계산합니다. 입력이 바뀔 때마다 다시 계산되어 막대그래프와 함께 바로 보입니다.

### 5. 페이지 생성 방식
- 상세 페이지는 `generateStaticParams()`로 20곳을 빌드할 때 미리 만들어 둡니다. 없는 주소는 `notFound()`로 404를 보여 줍니다.
- 검색·필터·찜처럼 사용자가 조작하는 부분은 `"use client"` 컴포넌트로 분리했습니다.
- 주소의 `?theme=바다`, `?sort=match`, `?trip=…` 값을 읽어 홈 → 탐색, 테스트 결과 → 탐색, 상세 → 내 여행으로 이어지게 했습니다.

## 데이터에 대해

여행지 정보는 일반적으로 알려진 내용을 바탕으로 직접 정리한 참고용 데이터입니다. 운영 시간, 요금, 교통편은
방문 전에 확인해야 합니다. 예산 계산기의 기본 금액도 예시이며 직접 바꿀 수 있습니다.
