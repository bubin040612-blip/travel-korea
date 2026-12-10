/* 여행지 데이터 — 서버나 DB 없이 이 파일 하나로 관리합니다.
 * 권역·테마·계절 등은 `as const` 배열에서 타입을 뽑아 쓰므로,
 * 데이터에 오타가 있으면 빌드(타입 검사)가 실패합니다. */

export const REGIONS = ["수도권", "강원", "충청", "전라", "경상", "제주"] as const;
export const THEMES = ["바다", "자연", "역사", "맛집", "감성", "야경", "액티비티", "힐링"] as const;
export const SEASONS = ["봄", "여름", "가을", "겨울"] as const;
export const COMPANIONS = ["혼자", "친구", "연인", "가족"] as const;

export type Region = (typeof REGIONS)[number];
export type Theme = (typeof THEMES)[number];
export type Season = (typeof SEASONS)[number];
export type Companion = (typeof COMPANIONS)[number];

/** 1 알뜰 · 2 보통 · 3 넉넉 */
export type Budget = 1 | 2 | 3;
/** 대중교통 접근성: 1 자동차 추천 · 2 보통 · 3 편리 */
export type Transit = 1 | 2 | 3;
/** 여유 = 쉬어 가는 여행, 알참 = 많이 보는 여행 */
export type Pace = "여유" | "알참";
/** 카드 일러스트 모양 */
export type Motif = "wave" | "mountain" | "hanok" | "city" | "forest";

export type Stop = {
  time: "오전" | "점심" | "오후" | "저녁";
  place: string;
  note: string;
};

export type Destination = {
  slug: string;
  name: string;
  region: Region;
  emoji: string;
  tagline: string;
  description: string;
  themes: Theme[];
  seasons: Season[];
  companions: Companion[];
  budget: Budget;
  transit: Transit;
  pace: Pace;
  access: string;
  highlights: { name: string; desc: string }[];
  foods: string[];
  itinerary: [Stop[], Stop[]];
  tip: string;
  colors: [string, string];
  motif: Motif;
};

export const BUDGET_LABELS: Record<Budget, string> = { 1: "알뜰", 2: "보통", 3: "넉넉" };
export const TRANSIT_LABELS: Record<Transit, string> = {
  1: "자동차 추천",
  2: "대중교통 보통",
  3: "대중교통 편리",
};

export const THEME_EMOJI: Record<Theme, string> = {
  바다: "🌊",
  자연: "🌿",
  역사: "🏛️",
  맛집: "🍜",
  감성: "📸",
  야경: "🌃",
  액티비티: "🏄",
  힐링: "🍃",
};

export const DESTINATIONS: Destination[] = [
  {
    slug: "busan",
    name: "부산",
    region: "경상",
    emoji: "🌊",
    tagline: "바다와 야경, 맛집이 한 번에",
    description:
      "해운대와 광안리의 바다, 광안대교 야경, 시장 먹거리까지 1박 2일이 모자란 도시예요. KTX로 가기 편하고 지하철이 잘 되어 있어 차 없이 여행하기 좋아요.",
    themes: ["바다", "야경", "맛집", "감성"],
    seasons: ["봄", "여름", "가을"],
    companions: ["친구", "연인", "혼자", "가족"],
    budget: 2,
    transit: 3,
    pace: "알참",
    access: "KTX·SRT로 부산역 도착, 시내는 지하철과 버스로 이동",
    highlights: [
      { name: "해운대해수욕장", desc: "부산을 대표하는 해변. 동백섬 산책로와 해변열차도 가까워요." },
      { name: "광안리해수욕장", desc: "밤이면 광안대교 조명이 켜지는 야경 명소예요." },
      { name: "감천문화마을", desc: "산비탈을 따라 알록달록한 집이 계단처럼 이어진 마을이에요." },
      { name: "자갈치시장", desc: "싱싱한 해산물과 항구의 활기를 느낄 수 있는 수산시장이에요." },
    ],
    foods: ["돼지국밥", "밀면", "씨앗호떡"],
    itinerary: [
      [
        { time: "오전", place: "감천문화마을", note: "부산역에 도착해 버스로 이동, 골목 전망대에서 사진 찍기" },
        { time: "점심", place: "남포동 돼지국밥", note: "뽀얀 국물에 부추와 새우젓을 곁들여 한 그릇" },
        { time: "오후", place: "자갈치시장 · BIFF광장", note: "시장 구경 후 씨앗호떡으로 디저트" },
        { time: "저녁", place: "광안리해수욕장", note: "해변에 앉아 광안대교 야경 감상" },
      ],
      [
        { time: "오전", place: "해운대 · 동백섬", note: "해변을 걷고 동백섬 산책로 한 바퀴" },
        { time: "점심", place: "밀면", note: "새콤하고 시원한 부산식 냉면" },
        { time: "오후", place: "해변열차 · 청사포", note: "바다를 따라 달리는 열차를 타고 청사포 등대 구경" },
        { time: "저녁", place: "부산역", note: "기념품을 사서 귀가" },
      ],
    ],
    tip: "광안대교 조명은 해가 진 뒤에 켜지니 저녁 일정은 광안리에 맞춰 보세요.",
    colors: ["#38bdf8", "#1e3a8a"],
    motif: "wave",
  },
  {
    slug: "gangneung",
    name: "강릉",
    region: "강원",
    emoji: "☕",
    tagline: "바다 보며 커피 한 잔",
    description:
      "안목해변 커피거리와 경포 바다, 오죽헌 같은 역사 명소가 가까이 모여 있는 동해안 도시예요. KTX 강릉선 덕분에 서울에서 당일치기도 가능해요.",
    themes: ["바다", "감성", "맛집", "힐링"],
    seasons: ["봄", "여름", "겨울"],
    companions: ["연인", "친구", "혼자"],
    budget: 2,
    transit: 3,
    pace: "여유",
    access: "KTX로 강릉역 도착, 시내버스·택시로 해변 이동",
    highlights: [
      { name: "안목해변 커피거리", desc: "바다를 마주한 카페들이 줄지어 있는 거리예요." },
      { name: "경포해변 · 경포호", desc: "넓은 백사장과 호수를 한 바퀴 도는 산책로가 있어요." },
      { name: "오죽헌", desc: "신사임당과 율곡 이이가 태어난 조선 시대 집이에요." },
      { name: "주문진 수산시장", desc: "동해 해산물을 맛볼 수 있는 항구 시장이에요." },
    ],
    foods: ["초당순두부", "장칼국수", "감자옹심이"],
    itinerary: [
      [
        { time: "오전", place: "오죽헌", note: "강릉역에서 버스로 이동, 검은 대나무 숲 산책" },
        { time: "점심", place: "초당순두부마을", note: "바닷물로 간을 맞춘 부드러운 순두부" },
        { time: "오후", place: "경포호 · 경포해변", note: "호수 산책로를 걷다가 해변으로" },
        { time: "저녁", place: "강릉중앙시장", note: "시장 먹거리로 저녁 해결" },
      ],
      [
        { time: "오전", place: "안목해변 커피거리", note: "창가 자리에서 바다 보며 커피 한 잔" },
        { time: "점심", place: "장칼국수", note: "고추장을 풀어 칼칼한 강릉식 칼국수" },
        { time: "오후", place: "주문진 수산시장", note: "해산물 구경과 건어물 쇼핑" },
        { time: "저녁", place: "강릉역", note: "KTX로 귀가" },
      ],
    ],
    tip: "동해 일출을 보고 싶다면 해 뜨는 시각을 미리 확인하고 해변으로 나가 보세요.",
    colors: ["#67e8f9", "#0f766e"],
    motif: "wave",
  },
  {
    slug: "gyeongju",
    name: "경주",
    region: "경상",
    emoji: "🏯",
    tagline: "도시 전체가 지붕 없는 박물관",
    description:
      "신라 천년의 수도예요. 불국사와 석굴암, 대릉원과 첨성대가 가까이 있고, 밤에는 동궁과 월지의 야경이 아름다워요. 황리단길에서는 한옥 카페와 맛집을 즐길 수 있어요.",
    themes: ["역사", "야경", "감성", "맛집"],
    seasons: ["봄", "가을"],
    companions: ["친구", "연인", "가족", "혼자"],
    budget: 1,
    transit: 2,
    pace: "알참",
    access: "KTX로 신경주역 도착, 시내버스로 유적지 이동 (자전거 대여도 인기)",
    highlights: [
      { name: "불국사 · 석굴암", desc: "유네스코 세계유산으로 지정된 신라 불교 예술의 대표작이에요." },
      { name: "대릉원 · 첨성대", desc: "거대한 신라 고분과 천문 관측대로 알려진 첨성대가 모여 있어요." },
      { name: "동궁과 월지", desc: "연못에 비친 전각이 아름다운 경주 대표 야경 명소예요." },
      { name: "황리단길", desc: "한옥을 고친 카페와 식당이 모인 거리예요." },
    ],
    foods: ["경주빵", "쌈밥", "찰보리빵"],
    itinerary: [
      [
        { time: "오전", place: "불국사 · 석굴암", note: "신경주역에서 버스로 이동, 다보탑과 석가탑 보기" },
        { time: "점심", place: "대릉원 근처 쌈밥", note: "여러 가지 쌈 채소와 제육을 푸짐하게" },
        { time: "오후", place: "대릉원 · 첨성대", note: "고분 사이 산책로를 걷고 첨성대까지" },
        { time: "저녁", place: "동궁과 월지", note: "조명이 켜진 뒤 연못에 비친 야경 감상" },
      ],
      [
        { time: "오전", place: "황리단길", note: "한옥 카페에서 느긋한 브런치" },
        { time: "점심", place: "황리단길 맛집", note: "골목 맛집 탐방" },
        { time: "오후", place: "국립경주박물관", note: "신라 금관과 성덕대왕신종 보기" },
        { time: "저녁", place: "신경주역", note: "경주빵을 사 들고 귀가" },
      ],
    ],
    tip: "시내 유적지는 평지에 모여 있어 자전거나 걸어서 둘러보기 좋아요.",
    colors: ["#fbbf24", "#9a3412"],
    motif: "hanok",
  },
  {
    slug: "jeonju",
    name: "전주",
    region: "전라",
    emoji: "🥢",
    tagline: "한옥 골목에서 맛보는 진짜 한식",
    description:
      "수백 채의 한옥이 모인 전주한옥마을과 경기전, 전동성당이 걸어서 닿는 거리에 있어요. 비빔밥과 콩나물국밥으로 유명한 맛의 도시라 먹방 여행지로 인기예요.",
    themes: ["역사", "맛집", "감성"],
    seasons: ["봄", "가을", "겨울"],
    companions: ["친구", "연인", "혼자", "가족"],
    budget: 1,
    transit: 3,
    pace: "여유",
    access: "KTX로 전주역 도착, 버스로 한옥마을까지 이동",
    highlights: [
      { name: "전주한옥마을", desc: "한옥 골목을 걸으며 한복 체험과 길거리 음식을 즐기는 곳이에요." },
      { name: "경기전", desc: "조선 태조 이성계의 어진(초상화)을 모신 곳이에요." },
      { name: "전동성당", desc: "한옥마을 입구에 있는 아름다운 붉은 벽돌 성당이에요." },
      { name: "남부시장 야시장", desc: "주말 저녁에 열리는 먹거리 야시장이에요." },
    ],
    foods: ["전주비빔밥", "콩나물국밥", "수제 초코파이"],
    itinerary: [
      [
        { time: "오전", place: "경기전", note: "전주역에서 버스로 한옥마을 도착, 대나무 숲길 산책" },
        { time: "점심", place: "전주비빔밥", note: "놋그릇에 담긴 정갈한 비빔밥" },
        { time: "오후", place: "한옥마을 골목 · 전동성당", note: "한복을 빌려 입고 골목 사진 찍기" },
        { time: "저녁", place: "남부시장 야시장", note: "주말이라면 야시장 먹거리 탐방" },
      ],
      [
        { time: "오전", place: "오목대", note: "언덕에 올라 한옥 지붕이 펼쳐진 풍경 보기" },
        { time: "점심", place: "콩나물국밥", note: "수란을 곁들인 시원한 국밥" },
        { time: "오후", place: "전주향교", note: "오래된 은행나무 아래에서 쉬어 가기" },
        { time: "저녁", place: "전주역", note: "수제 초코파이를 사서 귀가" },
      ],
    ],
    tip: "남부시장 야시장은 주로 주말 저녁에 열려요. 방문 전 운영 일정을 확인해 보세요.",
    colors: ["#fdba74", "#9a3412"],
    motif: "hanok",
  },
  {
    slug: "yeosu",
    name: "여수",
    region: "전라",
    emoji: "🌙",
    tagline: "노래 속 그 밤바다",
    description:
      "해상케이블카와 돌산대교 조명으로 '여수 밤바다'라는 말이 생긴 항구 도시예요. 동백꽃 섬 오동도와 바다 절벽 위 향일암도 꼭 들를 만해요.",
    themes: ["바다", "야경", "맛집", "감성"],
    seasons: ["봄", "여름", "가을"],
    companions: ["연인", "친구", "가족"],
    budget: 2,
    transit: 2,
    pace: "알참",
    access: "KTX로 여수엑스포역 도착, 시내버스·택시로 이동",
    highlights: [
      { name: "오동도", desc: "동백나무 숲길이 이어진 바다 위 작은 섬이에요." },
      { name: "여수해상케이블카", desc: "바다 위를 건너며 여수 시내와 돌산을 내려다봐요." },
      { name: "향일암", desc: "바다를 향한 절벽에 자리 잡은 일출 명소예요." },
      { name: "이순신광장", desc: "해산물 맛집과 카페가 모인 여수 원도심의 중심이에요." },
    ],
    foods: ["돌게장", "갓김치", "서대회"],
    itinerary: [
      [
        { time: "오전", place: "오동도", note: "여수엑스포역에서 가까워 걸어서 방파제를 건너요" },
        { time: "점심", place: "게장 백반", note: "밥도둑 돌게장 정식" },
        { time: "오후", place: "여수해상케이블카", note: "크리스털 캐빈(바닥이 투명한 칸)도 선택 가능" },
        { time: "저녁", place: "돌산대교 · 여수 밤바다", note: "조명이 켜진 다리와 바다 야경" },
      ],
      [
        { time: "오전", place: "향일암", note: "돌산도 끝까지 가서 바다 전망 감상" },
        { time: "점심", place: "서대회무침", note: "새콤달콤하게 무친 여수 향토 음식" },
        { time: "오후", place: "이순신광장", note: "카페에 들르고 갓김치 쇼핑" },
        { time: "저녁", place: "여수엑스포역", note: "KTX로 귀가" },
      ],
    ],
    tip: "향일암 일출을 보려면 숙소를 돌산 쪽에 잡는 것이 편해요.",
    colors: ["#818cf8", "#0f172a"],
    motif: "wave",
  },
  {
    slug: "jeju",
    name: "제주",
    region: "제주",
    emoji: "🍊",
    tagline: "비행기 타고 떠나는 섬 여행",
    description:
      "한라산과 오름, 에메랄드빛 바다, 돌담길까지 육지와 다른 풍경을 가진 섬이에요. 볼거리가 넓게 흩어져 있어 렌터카로 다니면 훨씬 편해요.",
    themes: ["바다", "자연", "힐링", "액티비티", "감성"],
    seasons: ["봄", "여름", "가을", "겨울"],
    companions: ["연인", "가족", "친구", "혼자"],
    budget: 3,
    transit: 1,
    pace: "여유",
    access: "비행기로 제주국제공항 도착, 렌터카 이용 추천",
    highlights: [
      { name: "성산일출봉", desc: "바다에서 솟아오른 분화구로, 유네스코 세계자연유산이에요." },
      { name: "협재해수욕장", desc: "에메랄드빛 바다 너머로 비양도가 보이는 해변이에요." },
      { name: "우도", desc: "성산항에서 배를 타고 들어가는 작은 섬이에요." },
      { name: "한라산", desc: "남한에서 가장 높은 산. 계절마다 다른 풍경을 보여 줘요." },
    ],
    foods: ["흑돼지 구이", "고기국수", "갈치조림"],
    itinerary: [
      [
        { time: "오전", place: "협재해수욕장", note: "공항에서 렌터카로 서쪽 해안을 따라 이동" },
        { time: "점심", place: "고기국수", note: "돼지고기 수육을 올린 진한 국수" },
        { time: "오후", place: "애월 해안도로", note: "바다 전망 카페에서 쉬어 가기" },
        { time: "저녁", place: "흑돼지 구이", note: "두툼한 흑돼지를 멜젓에 찍어서" },
      ],
      [
        { time: "오전", place: "성산일출봉", note: "동쪽으로 이동해 분화구 정상까지 오르기" },
        { time: "점심", place: "갈치조림", note: "통통한 제주 갈치를 매콤하게" },
        { time: "오후", place: "사려니숲길", note: "삼나무 숲길을 걸으며 공항 방향으로" },
        { time: "저녁", place: "제주국제공항", note: "렌터카 반납 후 귀가" },
      ],
    ],
    tip: "볼거리가 섬 전체에 흩어져 있어요. 하루는 서쪽, 하루는 동쪽처럼 권역을 나눠 다니면 이동 시간이 줄어요.",
    colors: ["#4ade80", "#0e7490"],
    motif: "mountain",
  },
  {
    slug: "tongyeong",
    name: "통영",
    region: "경상",
    emoji: "⛵",
    tagline: "한려수도의 섬들을 내려다보는 항구",
    description:
      "섬이 많은 다도해와 벽화 마을, 케이블카와 루지까지 볼거리와 놀거리가 고루 있는 남해안 항구 도시예요. 충무김밥과 꿀빵의 고향이기도 해요.",
    themes: ["바다", "액티비티", "맛집", "감성"],
    seasons: ["봄", "여름", "가을"],
    companions: ["친구", "가족", "연인"],
    budget: 2,
    transit: 2,
    pace: "알참",
    access: "고속버스로 통영종합버스터미널 도착, 시내버스·택시로 이동",
    highlights: [
      { name: "동피랑 벽화마을", desc: "언덕 위 벽화 골목에서 강구안 항구가 내려다보여요." },
      { name: "통영케이블카", desc: "미륵산에 올라 한려수도의 섬들을 한눈에 볼 수 있어요." },
      { name: "스카이라인 루지", desc: "언덕을 따라 굽이굽이 내려오는 썰매 체험이에요." },
      { name: "통영중앙시장", desc: "싱싱한 회와 건어물이 가득한 활기찬 시장이에요." },
    ],
    foods: ["충무김밥", "꿀빵", "굴 요리"],
    itinerary: [
      [
        { time: "오전", place: "동피랑 벽화마을", note: "언덕 꼭대기에서 항구 전망 감상" },
        { time: "점심", place: "충무김밥", note: "강구안 앞에서 오징어무침과 섞박지를 곁들여" },
        { time: "오후", place: "통영중앙시장", note: "시장 구경과 해산물 간식" },
        { time: "저녁", place: "강구안 항구", note: "불 켜진 항구를 산책하며 꿀빵 한 봉지" },
      ],
      [
        { time: "오전", place: "통영케이블카", note: "미륵산 정상 전망대까지 올라가기" },
        { time: "점심", place: "굴 요리", note: "굴밥이나 굴국밥으로 든든하게" },
        { time: "오후", place: "스카이라인 루지", note: "케이블카 바로 옆이라 이어서 즐기기 좋아요" },
        { time: "저녁", place: "통영종합버스터미널", note: "고속버스로 귀가" },
      ],
    ],
    tip: "케이블카와 루지는 같은 동네에 있어 묶어서 가면 편해요. 주말에는 대기 줄이 길 수 있어요.",
    colors: ["#2dd4bf", "#1e40af"],
    motif: "wave",
  },
  {
    slug: "sokcho",
    name: "속초",
    region: "강원",
    emoji: "🏔️",
    tagline: "설악산과 동해를 하루에",
    description:
      "설악산 국립공원과 동해 바다가 맞닿은 도시예요. 관광수산시장의 닭강정, 아바이마을의 순대처럼 먹거리도 풍부해 산과 바다, 맛집을 함께 즐길 수 있어요.",
    themes: ["자연", "바다", "맛집", "액티비티"],
    seasons: ["여름", "가을", "겨울"],
    companions: ["친구", "가족", "연인", "혼자"],
    budget: 2,
    transit: 2,
    pace: "알참",
    access: "고속버스로 속초고속버스터미널 도착, 시내버스로 이동",
    highlights: [
      { name: "설악산 국립공원", desc: "가을 단풍으로 유명한 명산. 케이블카로 권금성까지 오를 수 있어요." },
      { name: "속초관광수산시장", desc: "닭강정과 오징어순대 등 먹거리가 가득한 시장이에요." },
      { name: "아바이마을", desc: "줄을 당겨 움직이는 갯배를 타고 건너는 실향민 마을이에요." },
      { name: "영금정", desc: "바위 위 정자에서 파도와 동해 일출을 볼 수 있어요." },
    ],
    foods: ["닭강정", "오징어순대", "물회"],
    itinerary: [
      [
        { time: "오전", place: "설악산 국립공원", note: "케이블카를 타고 권금성에 올라 설악 풍경 보기" },
        { time: "점심", place: "설악동 산채비빔밥", note: "산나물을 듬뿍 넣은 비빔밥" },
        { time: "오후", place: "속초해수욕장", note: "시내로 돌아와 해변 산책" },
        { time: "저녁", place: "속초관광수산시장", note: "닭강정을 포장해 숙소에서 야식으로" },
      ],
      [
        { time: "오전", place: "영금정", note: "아침 바다와 파도 소리 즐기기" },
        { time: "점심", place: "물회", note: "얼음 동동 띄운 새콤한 물회" },
        { time: "오후", place: "아바이마을", note: "갯배 체험 후 오징어순대 맛보기" },
        { time: "저녁", place: "속초고속버스터미널", note: "고속버스로 귀가" },
      ],
    ],
    tip: "단풍철 설악산은 매우 붐비니 아침 일찍 출발하세요.",
    colors: ["#38bdf8", "#166534"],
    motif: "mountain",
  },
  {
    slug: "andong",
    name: "안동",
    region: "경상",
    emoji: "🎭",
    tagline: "선비의 고장에서 만나는 전통",
    description:
      "유네스코 세계유산 하회마을과 도산서원이 있는 전통문화의 도시예요. 안동찜닭과 간고등어로 유명하고, 밤에는 월영교 조명이 운치를 더해요.",
    themes: ["역사", "맛집", "힐링", "야경"],
    seasons: ["봄", "가을"],
    companions: ["가족", "혼자", "친구", "연인"],
    budget: 1,
    transit: 2,
    pace: "여유",
    access: "KTX-이음으로 안동역 도착, 시내버스로 하회마을 이동",
    highlights: [
      { name: "하회마을", desc: "강이 마을을 휘감아 흐르는 전통 마을로, 유네스코 세계유산이에요." },
      { name: "도산서원", desc: "퇴계 이황을 기리며 세운 서원이에요." },
      { name: "월영교", desc: "강 위를 가로지르는 나무다리로, 밤 조명이 아름다워요." },
      { name: "안동 찜닭골목", desc: "안동찜닭 식당이 모여 있는 구시장 골목이에요." },
    ],
    foods: ["안동찜닭", "간고등어", "헛제삿밥"],
    itinerary: [
      [
        { time: "오전", place: "하회마을", note: "안동역에서 버스로 이동, 초가와 기와집 골목 걷기" },
        { time: "점심", place: "간고등어 정식", note: "짭조름하게 구운 안동 간고등어" },
        { time: "오후", place: "부용대", note: "강 건너 절벽에 올라 하회마을 전체를 내려다보기" },
        { time: "저녁", place: "구시장 찜닭골목", note: "당면이 듬뿍 들어간 안동찜닭" },
      ],
      [
        { time: "오전", place: "도산서원", note: "고즈넉한 서원과 강변 풍경" },
        { time: "점심", place: "헛제삿밥", note: "제사 음식처럼 차린 안동 향토 음식" },
        { time: "오후", place: "월영교 · 안동민속박물관", note: "다리를 건너 강변 산책" },
        { time: "저녁", place: "월영교 야경", note: "조명이 켜진 다리를 보고 귀가" },
      ],
    ],
    tip: "하회마을에서는 탈춤 공연이 열리는 날이 있어요. 공연 일정을 미리 확인해 보세요.",
    colors: ["#d9a441", "#3f6212"],
    motif: "hanok",
  },
  {
    slug: "damyang",
    name: "담양",
    region: "전라",
    emoji: "🎋",
    tagline: "대나무 숲에서 쉬어 가는 하루",
    description:
      "하늘 높이 뻗은 대나무 숲 죽녹원과 메타세쿼이아 가로수길로 유명한 초록빛 고장이에요. 떡갈비와 대통밥을 맛보며 천천히 쉬어 가기 좋아요.",
    themes: ["자연", "힐링", "감성", "맛집"],
    seasons: ["봄", "여름", "가을"],
    companions: ["연인", "가족", "혼자"],
    budget: 1,
    transit: 2,
    pace: "여유",
    access: "광주종합버스터미널에서 담양행 버스 이용",
    highlights: [
      { name: "죽녹원", desc: "울창한 대나무 숲 사이로 산책로가 이어져요." },
      { name: "메타세쿼이아길", desc: "키 큰 나무가 줄지어 선 초록 터널 같은 가로수길이에요." },
      { name: "관방제림", desc: "오래된 나무가 늘어선 강변 제방 숲길이에요." },
      { name: "소쇄원", desc: "조선 시대 선비가 자연을 살려 만든 정원이에요." },
    ],
    foods: ["떡갈비", "대통밥", "멸치국수"],
    itinerary: [
      [
        { time: "오전", place: "죽녹원", note: "대나무 숲길을 천천히 걷기" },
        { time: "점심", place: "떡갈비", note: "갈빗살을 곱게 다져 구운 담양식 떡갈비" },
        { time: "오후", place: "관방제림 · 국수거리", note: "강변 숲길을 걷다 국수 한 그릇" },
        { time: "저녁", place: "담양 읍내", note: "카페에서 쉬고 숙소로" },
      ],
      [
        { time: "오전", place: "메타세쿼이아길", note: "아침 햇살이 드는 가로수길 산책" },
        { time: "점심", place: "대통밥", note: "대나무 통에 지은 향긋한 밥" },
        { time: "오후", place: "소쇄원", note: "계곡과 어우러진 옛 정원 둘러보기" },
        { time: "저녁", place: "광주 경유 귀가", note: "버스로 광주로 나와 귀가" },
      ],
    ],
    tip: "죽녹원, 관방제림, 국수거리는 걸어서 이어지니 첫날은 걸어서 둘러보세요.",
    colors: ["#86efac", "#14532d"],
    motif: "forest",
  },
  {
    slug: "suncheon",
    name: "순천",
    region: "전라",
    emoji: "🌾",
    tagline: "갈대와 정원이 있는 생태 도시",
    description:
      "끝없이 펼쳐진 갈대밭의 순천만습지와 넓은 순천만국가정원이 있는 생태 도시예요. 조선 시대 마을이 그대로 남은 낙안읍성도 가까워요.",
    themes: ["자연", "힐링", "역사", "감성"],
    seasons: ["봄", "가을"],
    companions: ["가족", "연인", "혼자", "친구"],
    budget: 1,
    transit: 3,
    pace: "여유",
    access: "KTX로 순천역 도착, 시내버스로 순천만 이동",
    highlights: [
      { name: "순천만습지", desc: "가을이면 황금빛 갈대밭이 펼쳐지는 바닷가 습지예요." },
      { name: "순천만국가정원", desc: "세계 여러 나라의 정원을 꾸며 놓은 대한민국 제1호 국가정원이에요." },
      { name: "낙안읍성", desc: "지금도 사람이 사는 조선 시대 성곽 마을이에요." },
      { name: "선암사", desc: "고즈넉한 산사와 무지개 모양 돌다리가 있는 절이에요." },
    ],
    foods: ["꼬막정식", "짱뚱어탕", "남도 한정식"],
    itinerary: [
      [
        { time: "오전", place: "순천만국가정원", note: "순천역에서 버스로 이동, 세계 정원 산책" },
        { time: "점심", place: "꼬막정식", note: "꼬막무침, 꼬막전 등 꼬막 한 상" },
        { time: "오후", place: "순천만습지", note: "갈대밭 사이 나무 데크길 걷기" },
        { time: "저녁", place: "용산전망대", note: "S자 물길 위로 지는 노을 감상" },
      ],
      [
        { time: "오전", place: "낙안읍성", note: "초가집 골목과 성곽길 걷기" },
        { time: "점심", place: "남도 한정식", note: "반찬이 한 상 가득한 남도 밥상" },
        { time: "오후", place: "선암사", note: "숲길을 따라 오래된 절까지 산책" },
        { time: "저녁", place: "순천역", note: "KTX로 귀가" },
      ],
    ],
    tip: "순천만습지 용산전망대는 해 질 녘 풍경이 유명해요. 오후 늦게 올라가 보세요.",
    colors: ["#bef264", "#a16207"],
    motif: "forest",
  },
  {
    slug: "namhae",
    name: "남해",
    region: "경상",
    emoji: "🏝️",
    tagline: "드라이브로 즐기는 보물섬",
    description:
      "계단식 논이 바다로 이어지는 다랭이마을, 이국적인 독일마을, 금산 보리암의 절경까지 있는 섬이에요. 해안도로를 따라 섬을 한 바퀴 도는 드라이브 여행지예요.",
    themes: ["바다", "자연", "힐링", "감성"],
    seasons: ["봄", "여름", "가을"],
    companions: ["연인", "가족", "친구"],
    budget: 2,
    transit: 1,
    pace: "여유",
    access: "자동차 이용 추천 (남해공용터미널까지 고속버스 운행)",
    highlights: [
      { name: "다랭이마을", desc: "바다를 향해 계단처럼 층층이 쌓인 논이 있는 마을이에요." },
      { name: "독일마을", desc: "주황색 지붕의 독일식 주택이 모여 있는 이국적인 마을이에요." },
      { name: "보리암", desc: "금산 꼭대기 근처에서 남해 바다를 내려다보는 암자예요." },
      { name: "상주은모래비치", desc: "고운 모래와 잔잔한 물결의 해수욕장이에요." },
    ],
    foods: ["멸치쌈밥", "마늘 요리", "해산물"],
    itinerary: [
      [
        { time: "오전", place: "독일마을", note: "해안도로 드라이브 후 마을 산책" },
        { time: "점심", place: "멸치쌈밥", note: "큼직한 멸치를 조려 쌈에 싸 먹는 남해 음식" },
        { time: "오후", place: "상주은모래비치", note: "모래사장에서 여유롭게 쉬기" },
        { time: "저녁", place: "바다 전망 숙소", note: "노을 보며 휴식" },
      ],
      [
        { time: "오전", place: "보리암", note: "아침 일찍 올라 탁 트인 바다 전망 감상" },
        { time: "점심", place: "마늘 요리", note: "남해 특산물 마늘을 넣은 음식" },
        { time: "오후", place: "다랭이마을", note: "바다로 이어지는 논길 따라 걷기" },
        { time: "저녁", place: "남해대교", note: "다리를 건너 귀가" },
      ],
    ],
    tip: "대중교통으로는 돌아보기 어려워요. 자동차 여행을 추천해요.",
    colors: ["#5eead4", "#0369a1"],
    motif: "wave",
  },
  {
    slug: "gunsan",
    name: "군산",
    region: "전라",
    emoji: "📷",
    tagline: "시간이 멈춘 듯한 근대 골목",
    description:
      "일제강점기 근대 건축물이 남은 원도심과 영화 촬영지, 철길마을을 걸으며 옛 시간을 여행하는 도시예요. 오래된 빵집과 짬뽕 맛집도 유명해요.",
    themes: ["역사", "감성", "맛집"],
    seasons: ["봄", "가을", "겨울"],
    companions: ["친구", "연인", "혼자"],
    budget: 1,
    transit: 2,
    pace: "여유",
    access: "고속버스로 군산고속버스터미널 도착, 원도심은 걸어서 이동",
    highlights: [
      { name: "군산근대역사박물관", desc: "개항기 군산의 모습과 역사를 보여 주는 박물관이에요." },
      { name: "초원사진관", desc: "영화 「8월의 크리스마스」의 촬영지예요." },
      { name: "경암동 철길마을", desc: "기찻길 양옆으로 집과 가게가 늘어선 골목이에요." },
      { name: "선유도", desc: "다리로 이어진 고군산군도의 섬으로, 해변과 전망대가 있어요." },
    ],
    foods: ["짬뽕", "단팥빵", "박대구이"],
    itinerary: [
      [
        { time: "오전", place: "군산근대역사박물관", note: "옛 군산세관 등 근대 건축물 거리 걷기" },
        { time: "점심", place: "짬뽕", note: "해산물이 듬뿍 들어간 군산 짬뽕" },
        { time: "오후", place: "초원사진관 · 신흥동 일본식 가옥", note: "영화 속 골목과 옛 가옥 둘러보기" },
        { time: "저녁", place: "경암동 철길마을", note: "철길 따라 추억의 간식과 사진" },
      ],
      [
        { time: "오전", place: "선유도", note: "버스나 자동차로 섬에 들어가 해변 산책" },
        { time: "점심", place: "박대구이", note: "꾸덕하게 말린 생선을 구운 군산 밥상" },
        { time: "오후", place: "은파호수공원", note: "호수 위 다리를 건너며 산책" },
        { time: "저녁", place: "원도심 빵집", note: "단팥빵을 사서 귀가" },
      ],
    ],
    tip: "원도심 명소는 걸어서 10~20분 거리에 모여 있어요. 편한 신발을 챙기세요.",
    colors: ["#fda4af", "#7f1d1d"],
    motif: "city",
  },
  {
    slug: "chuncheon",
    name: "춘천",
    region: "강원",
    emoji: "🚲",
    tagline: "호수와 닭갈비의 도시",
    description:
      "호수로 둘러싸인 낭만 도시예요. 레일바이크와 소양강스카이워크를 즐기고 닭갈비와 막국수로 마무리해요. ITX-청춘으로 서울에서 1시간 남짓이라 가볍게 떠나기 좋아요.",
    themes: ["자연", "액티비티", "맛집", "감성"],
    seasons: ["봄", "여름", "가을"],
    companions: ["친구", "연인", "가족"],
    budget: 1,
    transit: 3,
    pace: "알참",
    access: "ITX-청춘이나 경춘선 전철로 춘천역·남춘천역 도착",
    highlights: [
      { name: "김유정 레일바이크", desc: "옛 경춘선 철길을 따라 달리는 레일바이크예요." },
      { name: "소양강스카이워크", desc: "강 위로 뻗은 유리 바닥 전망대예요." },
      { name: "남이섬", desc: "나무 가로수길과 강변 산책로가 있는 섬이에요. 배는 가평 선착장에서 타요." },
      { name: "명동 닭갈비골목", desc: "춘천닭갈비 식당이 모여 있는 골목이에요." },
    ],
    foods: ["춘천닭갈비", "막국수", "감자빵"],
    itinerary: [
      [
        { time: "오전", place: "김유정 레일바이크", note: "김유정역에서 출발해 강변 철길 달리기" },
        { time: "점심", place: "막국수", note: "메밀 향이 살아 있는 춘천 막국수" },
        { time: "오후", place: "소양강스카이워크", note: "투명 유리 바닥 위를 걸으며 강 구경" },
        { time: "저녁", place: "명동 닭갈비골목", note: "철판 닭갈비 후 볶음밥으로 마무리" },
      ],
      [
        { time: "오전", place: "남이섬", note: "경춘선으로 가평역에 가서 배 타고 입도" },
        { time: "점심", place: "남이섬", note: "섬 안 식당에서 점심" },
        { time: "오후", place: "의암호 호숫가", note: "춘천으로 돌아와 호수 전망 카페" },
        { time: "저녁", place: "춘천역", note: "ITX-청춘으로 귀가" },
      ],
    ],
    tip: "남이섬은 춘천시에 속하지만 배는 가평 선착장에서 타요. 경춘선 가평역에서 가까워요.",
    colors: ["#93c5fd", "#065f46"],
    motif: "forest",
  },
  {
    slug: "danyang",
    name: "단양",
    region: "충청",
    emoji: "🪂",
    tagline: "하늘을 나는 강변 마을",
    description:
      "남한강 위에 솟은 도담삼봉과 절벽 위 스카이워크, 패러글라이딩까지 즐길 수 있는 액티비티 여행지예요. 석회암 동굴과 마늘 요리도 유명해요.",
    themes: ["자연", "액티비티", "힐링"],
    seasons: ["봄", "여름", "가을"],
    companions: ["친구", "연인", "가족"],
    budget: 2,
    transit: 2,
    pace: "알참",
    access: "KTX-이음으로 단양역 도착, 시내버스·택시로 이동",
    highlights: [
      { name: "도담삼봉", desc: "강 한가운데 솟은 세 개의 봉우리예요." },
      { name: "만천하스카이워크", desc: "남한강 절벽 위에 세운 전망대예요." },
      { name: "패러글라이딩", desc: "산 위 활공장에서 강과 마을을 내려다보며 날아요." },
      { name: "고수동굴", desc: "종유석과 석순이 가득한 석회암 동굴이에요." },
    ],
    foods: ["마늘 정식", "마늘닭강정", "쏘가리 매운탕"],
    itinerary: [
      [
        { time: "오전", place: "도담삼봉", note: "단양역에서 가까워 아침 강 풍경 감상" },
        { time: "점심", place: "마늘 정식", note: "단양 마늘을 듬뿍 넣은 한 상" },
        { time: "오후", place: "만천하스카이워크", note: "전망대에서 남한강 굽이 내려다보기" },
        { time: "저녁", place: "구경시장", note: "마늘닭강정으로 저녁 겸 간식" },
      ],
      [
        { time: "오전", place: "패러글라이딩", note: "미리 예약하고 하늘에서 단양 보기" },
        { time: "점심", place: "쏘가리 매운탕", note: "민물 생선으로 끓인 얼큰한 탕" },
        { time: "오후", place: "고수동굴", note: "시원한 동굴 탐험" },
        { time: "저녁", place: "단양역", note: "기차로 귀가" },
      ],
    ],
    tip: "패러글라이딩은 날씨 영향을 많이 받아요. 일정에 여유를 두고 예약하세요.",
    colors: ["#6ee7b7", "#1e3a8a"],
    motif: "mountain",
  },
  {
    slug: "mokpo",
    name: "목포",
    region: "전라",
    emoji: "🚡",
    tagline: "바다를 건너는 케이블카와 근대 골목",
    description:
      "유달산을 지나 바다 건너 고하도까지 이어지는 해상케이블카와 근대 건축물이 남은 원도심이 있는 항구 도시예요. 세발낙지와 민어 등 남도 음식의 본고장이에요.",
    themes: ["바다", "역사", "맛집", "야경"],
    seasons: ["봄", "여름", "가을"],
    companions: ["가족", "친구", "연인"],
    budget: 1,
    transit: 3,
    pace: "알참",
    access: "KTX로 목포역 도착, 원도심은 걸어서, 케이블카는 버스로 이동",
    highlights: [
      { name: "목포해상케이블카", desc: "유달산을 지나 바다 건너 고하도까지 이어지는 긴 케이블카예요." },
      { name: "유달산", desc: "목포 시내와 다도해가 내려다보이는 바위산이에요." },
      { name: "목포근대역사관", desc: "옛 일본영사관 건물을 활용한 역사관이에요." },
      { name: "갓바위", desc: "바람과 파도가 깎아 만든 사람 얼굴 모양의 바위예요." },
    ],
    foods: ["세발낙지", "민어회", "홍어삼합"],
    itinerary: [
      [
        { time: "오전", place: "목포근대역사관 · 원도심", note: "목포역에서 걸어서 근대 골목 산책" },
        { time: "점심", place: "세발낙지", note: "낙지비빔밥이나 연포탕으로" },
        { time: "오후", place: "유달산", note: "바위길을 올라 다도해 전망 감상" },
        { time: "저녁", place: "목포해상케이블카", note: "노을 지는 바다 위를 건너기" },
      ],
      [
        { time: "오전", place: "갓바위", note: "바다 위 보행교를 따라 기암 감상" },
        { time: "점심", place: "민어회", note: "목포를 대표하는 여름 보양 생선" },
        { time: "오후", place: "평화광장", note: "바닷가 산책로 따라 걷기" },
        { time: "저녁", place: "목포역", note: "KTX로 귀가" },
      ],
    ],
    tip: "케이블카는 해 질 무렵 타면 다도해 노을을 볼 수 있어요.",
    colors: ["#fb923c", "#1e3a8a"],
    motif: "wave",
  },
  {
    slug: "geoje",
    name: "거제",
    region: "경상",
    emoji: "🌬️",
    tagline: "바람의 언덕에서 바라본 남해",
    description:
      "풍차가 서 있는 바람의 언덕, 유람선으로 가는 정원 섬 외도, 몽돌이 구르는 해변까지 남해안의 절경이 모인 섬이에요. 해안도로를 따라 드라이브하기 좋아요.",
    themes: ["바다", "자연", "감성", "힐링"],
    seasons: ["봄", "여름", "가을"],
    companions: ["연인", "가족", "친구"],
    budget: 2,
    transit: 1,
    pace: "여유",
    access: "자동차 이용 추천 (고현버스터미널까지 고속버스 운행)",
    highlights: [
      { name: "바람의 언덕", desc: "언덕 위 풍차와 탁 트인 바다 전망이 있어요." },
      { name: "외도 보타니아", desc: "유람선을 타고 가는 바다 위 식물원이에요." },
      { name: "학동흑진주몽돌해변", desc: "검은 몽돌이 파도에 구르며 소리를 내는 해변이에요." },
      { name: "신선대", desc: "바다를 향해 넓게 펼쳐진 바위 전망대예요." },
    ],
    foods: ["멍게비빔밥", "굴 요리", "대구탕"],
    itinerary: [
      [
        { time: "오전", place: "해안도로 드라이브", note: "섬 남쪽 해안선을 따라 이동" },
        { time: "점심", place: "멍게비빔밥", note: "향긋한 멍게를 듬뿍 올린 비빔밥" },
        { time: "오후", place: "바람의 언덕 · 신선대", note: "가까이 붙어 있어 함께 둘러보기" },
        { time: "저녁", place: "학동흑진주몽돌해변", note: "몽돌 구르는 파도 소리 듣기" },
      ],
      [
        { time: "오전", place: "외도 보타니아", note: "유람선을 타고 정원 섬 탐방" },
        { time: "점심", place: "해물 요리", note: "항구 근처 해산물 식당" },
        { time: "오후", place: "거제포로수용소유적공원", note: "전쟁의 역사를 돌아보는 시간" },
        { time: "저녁", place: "거가대교", note: "부산 방향으로 귀가" },
      ],
    ],
    tip: "외도 유람선은 날씨에 따라 운항하지 않을 수 있어요. 출발 전 운항 여부를 확인하세요.",
    colors: ["#f9a8d4", "#0e7490"],
    motif: "wave",
  },
  {
    slug: "gongju-buyeo",
    name: "공주·부여",
    region: "충청",
    emoji: "👑",
    tagline: "백제의 숨결을 따라가는 여행",
    description:
      "백제의 두 번째, 세 번째 도읍이었던 곳이에요. 공산성과 무령왕릉, 부여의 정림사지와 궁남지 등 유네스코 세계유산 '백제역사유적지구'를 둘러보는 역사 여행지예요.",
    themes: ["역사", "자연", "힐링", "야경"],
    seasons: ["봄", "여름", "가을"],
    companions: ["가족", "혼자", "연인"],
    budget: 1,
    transit: 2,
    pace: "여유",
    access: "고속버스로 공주·부여 터미널 도착, 두 도시 사이는 시외버스로 이동",
    highlights: [
      { name: "공산성", desc: "금강을 따라 이어진 백제 시대 산성이에요." },
      { name: "무령왕릉과 왕릉원", desc: "백제 무령왕의 무덤이 발견된 고분군이에요." },
      { name: "정림사지", desc: "백제 시대 오층석탑이 남아 있는 절터예요." },
      { name: "궁남지", desc: "여름이면 연꽃이 가득 피는 백제의 정원 연못이에요." },
    ],
    foods: ["알밤 디저트", "연잎밥", "한정식"],
    itinerary: [
      [
        { time: "오전", place: "공산성", note: "성곽길을 걸으며 금강 내려다보기" },
        { time: "점심", place: "한정식", note: "공주 원도심에서 든든한 한 상" },
        { time: "오후", place: "무령왕릉과 왕릉원", note: "전시관에서 출토 유물 보기" },
        { time: "저녁", place: "공산성 야경", note: "조명이 켜진 성곽과 금강" },
      ],
      [
        { time: "오전", place: "정림사지", note: "부여로 이동해 오층석탑 보기" },
        { time: "점심", place: "연잎밥", note: "연잎에 싸서 찐 향긋한 밥" },
        { time: "오후", place: "궁남지", note: "연못 가운데 정자까지 산책" },
        { time: "저녁", place: "부여 터미널", note: "알밤 디저트를 사서 귀가" },
      ],
    ],
    tip: "7월 전후에는 궁남지 연꽃이 한창이에요.",
    colors: ["#fde047", "#713f12"],
    motif: "hanok",
  },
  {
    slug: "incheon",
    name: "인천",
    region: "수도권",
    emoji: "🥟",
    tagline: "지하철로 떠나는 개항장 여행",
    description:
      "개항 이후 들어온 근대 문화가 남아 있는 차이나타운과 개항장 거리, 동화마을, 월미도까지 지하철로 갈 수 있는 가까운 여행지예요. 당일치기로도 충분해요.",
    themes: ["역사", "맛집", "바다", "감성"],
    seasons: ["봄", "여름", "가을", "겨울"],
    companions: ["친구", "가족", "혼자", "연인"],
    budget: 1,
    transit: 3,
    pace: "알참",
    access: "수도권 전철 1호선 인천역 하차, 차이나타운이 바로 앞",
    highlights: [
      { name: "차이나타운", desc: "짜장면이 처음 만들어졌다고 알려진 거리로, 짜장면박물관이 있어요." },
      { name: "송월동 동화마을", desc: "동화 속 장면으로 벽과 골목을 꾸민 마을이에요." },
      { name: "개항장 거리", desc: "근대 건축물을 고친 카페와 전시관이 모인 거리예요." },
      { name: "월미도", desc: "바다를 보며 산책하고 월미바다열차를 탈 수 있어요." },
    ],
    foods: ["짜장면", "공갈빵", "닭강정"],
    itinerary: [
      [
        { time: "오전", place: "차이나타운 · 짜장면박물관", note: "인천역에서 내려 바로 시작" },
        { time: "점심", place: "짜장면", note: "짜장면의 고향에서 먹는 한 그릇" },
        { time: "오후", place: "송월동 동화마을 · 개항장 거리", note: "골목 사진 찍고 근대 건축 카페" },
        { time: "저녁", place: "신포국제시장", note: "닭강정과 시장 먹거리" },
      ],
      [
        { time: "오전", place: "월미바다열차", note: "바다를 내려다보며 월미도 한 바퀴" },
        { time: "점심", place: "월미도", note: "바다 앞 식당에서 해산물" },
        { time: "오후", place: "송도 센트럴파크", note: "고층 빌딩 사이 수로 공원 산책" },
        { time: "저녁", place: "송도 야경", note: "빌딩 불빛을 보고 지하철로 귀가" },
      ],
    ],
    tip: "1호선 인천역에서 내리면 차이나타운이 바로 앞이에요.",
    colors: ["#f87171", "#1e293b"],
    motif: "city",
  },
  {
    slug: "yangyang",
    name: "양양",
    region: "강원",
    emoji: "🏄",
    tagline: "서핑 성지에서 즐기는 여름",
    description:
      "죽도·인구해변을 중심으로 서핑 숍과 감성 카페가 모여 '서핑 성지'로 불리는 바닷가예요. 바다 절벽 위 낙산사와 하조대에서 동해 풍경도 즐길 수 있어요.",
    themes: ["바다", "액티비티", "감성", "힐링"],
    seasons: ["여름", "가을"],
    companions: ["친구", "연인", "혼자"],
    budget: 2,
    transit: 2,
    pace: "알참",
    access: "고속버스로 양양종합여객터미널 도착, 해변까지 버스·택시 이용",
    highlights: [
      { name: "죽도해변 · 인구해변", desc: "서핑 강습과 장비 대여가 쉬운 서핑 해변이에요." },
      { name: "낙산사", desc: "동해 바다를 내려다보는 절로, 바닷가 암자 홍련암이 유명해요." },
      { name: "하조대", desc: "바다 위 기암절벽과 정자가 어우러진 명소예요." },
      { name: "서피비치", desc: "서핑과 해변 라운지를 함께 즐길 수 있는 해변이에요." },
    ],
    foods: ["섭국", "물회", "송이 요리"],
    itinerary: [
      [
        { time: "오전", place: "죽도해변", note: "서핑 강습 받고 첫 파도 타기" },
        { time: "점심", place: "섭국", note: "자연산 홍합(섭)으로 끓인 얼큰한 국" },
        { time: "오후", place: "인구해변", note: "해변 카페거리에서 쉬기" },
        { time: "저녁", place: "인구해변 산책", note: "노을 지는 해변 걷기" },
      ],
      [
        { time: "오전", place: "낙산사", note: "바닷가 홍련암까지 산책" },
        { time: "점심", place: "물회", note: "시원한 동해식 물회" },
        { time: "오후", place: "하조대", note: "정자에서 바다 절벽 감상" },
        { time: "저녁", place: "양양종합여객터미널", note: "고속버스로 귀가" },
      ],
    ],
    tip: "서핑 강습은 대부분 장비 대여가 포함돼 있어요. 수영복과 갈아입을 옷만 챙기면 돼요.",
    colors: ["#22d3ee", "#f59e0b"],
    motif: "wave",
  },
];

export const DESTINATION_BY_SLUG = new Map(DESTINATIONS.map((d) => [d.slug, d]));

/** 테마가 많이 겹치는 순서로 비슷한 여행지를 고릅니다. */
export function similarDestinations(target: Destination, count = 3): Destination[] {
  return DESTINATIONS.filter((d) => d.slug !== target.slug)
    .map((d) => ({
      d,
      overlap: d.themes.filter((t) => target.themes.includes(t)).length + (d.region === target.region ? 0.5 : 0),
    }))
    .sort((a, b) => b.overlap - a.overlap || a.d.name.localeCompare(b.d.name, "ko"))
    .slice(0, count)
    .map((x) => x.d);
}
