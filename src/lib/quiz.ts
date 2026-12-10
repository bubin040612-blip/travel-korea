/* 여행 취향 테스트 질문과 매칭 점수 계산.
 * 화면(QuizFlow)과 분리해 두어, 점수 규칙만 따로 읽고 고칠 수 있습니다. */

import {
  DESTINATIONS,
  type Budget,
  type Companion,
  type Destination,
  type Season,
  type Theme,
} from "@/data/destinations";

export type Answers = {
  companion: Companion;
  season: Season;
  scenery: Theme; // 바다 · 자연 · 역사 · 야경
  style: "여유" | "알참" | "액티비티";
  priority: Theme; // 맛집 · 감성 · 액티비티 · 힐링
  budget: Budget;
  transport: "대중교통" | "자동차";
};

export type QuestionKey = keyof Answers;

type Option<K extends QuestionKey> = {
  value: Answers[K];
  label: string;
  hint?: string;
  /** 보기 옆에 보여 줄 사진 (여행지 slug) */
  photo?: string;
};

export type Question<K extends QuestionKey = QuestionKey> = {
  key: K;
  title: string;
  options: Option<K>[];
};

export const QUESTIONS: Question[] = [
  {
    key: "companion",
    title: "누구와 떠나나요?",
    options: [
      { value: "혼자", label: "혼자", hint: "내 속도대로" },
      { value: "친구", label: "친구와", hint: "함께라서 신나게" },
      { value: "연인", label: "연인과", hint: "둘만의 추억" },
      { value: "가족", label: "가족과", hint: "모두가 편하게" },
    ],
  },
  {
    key: "season",
    title: "언제 떠날 예정인가요?",
    options: [
      { value: "봄", label: "봄", hint: "3~5월" },
      { value: "여름", label: "여름", hint: "6~8월" },
      { value: "가을", label: "가을", hint: "9~11월" },
      { value: "겨울", label: "겨울", hint: "12~2월" },
    ],
  },
  {
    key: "scenery",
    title: "가장 끌리는 풍경은?",
    options: [
      { value: "바다", label: "탁 트인 바다", hint: "해변 산책과 바다 전망", photo: "geoje" },
      { value: "자연", label: "산과 숲", hint: "등산과 숲길 걷기", photo: "sokcho" },
      { value: "역사", label: "오래된 거리와 유적", hint: "한옥, 고궁, 옛 마을", photo: "andong" },
      { value: "야경", label: "반짝이는 야경", hint: "다리 조명과 밤바다", photo: "busan" },
    ],
  },
  {
    key: "style",
    title: "나의 여행 스타일은?",
    options: [
      { value: "여유", label: "여유롭게 쉬기", hint: "한두 곳만 천천히" },
      { value: "알참", label: "알차게 둘러보기", hint: "명소는 다 가 봐야지" },
      { value: "액티비티", label: "몸으로 즐기기", hint: "체험이 최고" },
    ],
  },
  {
    key: "priority",
    title: "이번 여행에서 꼭 챙기고 싶은 것은?",
    options: [
      { value: "맛집", label: "맛집 탐방", hint: "그 지역 대표 음식", photo: "jeonju" },
      { value: "감성", label: "사진 남기기", hint: "예쁜 마을과 포토 스폿", photo: "namhae" },
      { value: "액티비티", label: "새로운 체험", hint: "케이블카, 서핑 같은 체험", photo: "mokpo" },
      { value: "힐링", label: "조용한 휴식", hint: "숲과 바다에서 쉬어 가기", photo: "damyang" },
    ],
  },
  {
    key: "budget",
    title: "1인 예산은 어느 정도인가요?",
    options: [
      { value: 1, label: "알뜰하게", hint: "1박 2일 15만 원 안팎" },
      { value: 2, label: "적당하게", hint: "1박 2일 25만 원 안팎" },
      { value: 3, label: "넉넉하게", hint: "비행기 여행도 OK" },
    ],
  },
  {
    key: "transport",
    title: "이동은 어떻게 하나요?",
    options: [
      { value: "대중교통", label: "기차·버스로", hint: "차가 없어요" },
      { value: "자동차", label: "자동차로", hint: "운전할 수 있어요" },
    ],
  },
] as Question[];

/* ---------- 점수 계산 (100점 만점) ---------- */

export const WEIGHTS = {
  scenery: 25,
  priority: 20,
  style: 15,
  season: 15,
  companion: 10,
  budget: 10,
  transport: 5,
} as const;

export type MatchResult = {
  destination: Destination;
  score: number; // 0 ~ 100
  reasons: string[]; // 일치한 조건 (화면에 "추천 이유"로 표시)
};

export function scoreDestination(d: Destination, a: Answers): MatchResult {
  let score = 0;
  const reasons: string[] = [];

  // 테마·동행 배열은 "가장 잘 어울리는 것"부터 적어 두었습니다.
  // 앞쪽에 있을수록 점수를 더 줘서, 비슷한 여행지 사이에도 순위가 갈리게 합니다.
  const sceneryRank = d.themes.indexOf(a.scenery);
  if (sceneryRank >= 0) {
    score += WEIGHTS.scenery * (sceneryRank === 0 ? 1 : sceneryRank === 1 ? 0.8 : 0.5);
    reasons.push(`${a.scenery === "자연" ? "산과 숲" : a.scenery} 풍경`);
  }

  const priorityRank = d.themes.indexOf(a.priority);
  if (priorityRank >= 0) {
    score += WEIGHTS.priority * (priorityRank <= 1 ? 1 : priorityRank === 2 ? 0.8 : 0.6);
    reasons.push(PRIORITY_REASON[a.priority] ?? a.priority);
  }

  // 스타일: '액티비티'는 테마로, '여유/알참'은 여행 속도로 비교
  const styleMatch = a.style === "액티비티" ? d.themes.includes("액티비티") : d.pace === a.style;
  if (styleMatch) {
    score += WEIGHTS.style;
    reasons.push(a.style === "액티비티" ? "즐길 거리가 많음" : a.style === "여유" ? "여유로운 일정" : "볼거리가 많음");
  }

  if (d.seasons.includes(a.season)) {
    score += WEIGHTS.season;
    reasons.push(`${a.season}에 가기 좋음`);
  }

  const companionRank = d.companions.indexOf(a.companion);
  if (companionRank >= 0) {
    score += companionRank === 0 ? WEIGHTS.companion : companionRank === 1 ? WEIGHTS.companion * 0.7 : WEIGHTS.companion * 0.5;
    reasons.push(COMPANION_REASON[a.companion]);
  }

  // 예산: 내 예산 이하면 만점, 한 단계 넘으면 절반
  if (d.budget <= a.budget) {
    score += WEIGHTS.budget;
    if (a.budget < 3) reasons.push("예산 안에서 가능");
  } else if (d.budget - a.budget === 1) {
    score += WEIGHTS.budget / 2;
  }

  // 이동: 자동차면 어디든 만점, 대중교통이면 접근성에 따라
  if (a.transport === "자동차") {
    score += WEIGHTS.transport;
  } else if (d.transit === 3) {
    score += WEIGHTS.transport;
    reasons.push("대중교통으로 가기 편함");
  } else if (d.transit === 2) {
    score += WEIGHTS.transport * 0.6;
  }

  return { destination: d, score: Math.round(score), reasons };
}

const COMPANION_REASON: Record<Companion, string> = {
  혼자: "혼자 가기 좋음",
  친구: "친구와 함께",
  연인: "연인과 함께",
  가족: "가족과 함께",
};

const PRIORITY_REASON: Partial<Record<Theme, string>> = {
  맛집: "맛집 탐방",
  감성: "사진 명소",
  액티비티: "체험 거리",
  힐링: "조용한 휴식",
};

/** 모든 여행지를 점수순으로 정렬. 점수가 같으면 이름순 (매번 같은 결과). */
export function rankDestinations(a: Answers): MatchResult[] {
  return DESTINATIONS.map((d) => scoreDestination(d, a)).sort(
    (x, y) => y.score - x.score || x.destination.name.localeCompare(y.destination.name, "ko"),
  );
}

/** 저장된 값이 올바른 답변인지 확인 (localStorage 값이 깨졌을 때 대비) */
export function isAnswers(value: unknown): value is Answers {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return QUESTIONS.every((q) => q.options.some((o) => o.value === v[q.key]));
}
