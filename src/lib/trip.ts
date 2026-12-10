/* 여행 계획 데이터 모양과 예산 계산.
 * 금액 기본값은 대략적인 예시이며, 화면에서 사용자가 직접 바꿀 수 있습니다. */

import { DESTINATION_BY_SLUG } from "@/data/destinations";

export type Lodging = "guesthouse" | "motel" | "hotel";

export const LODGING: Record<Lodging, { label: string; price: number; perPerson: boolean; hint: string }> = {
  guesthouse: { label: "게스트하우스", price: 35000, perPerson: true, hint: "1인 1박 기준" },
  motel: { label: "모텔·펜션", price: 80000, perPerson: false, hint: "2인 1실, 1박 기준" },
  hotel: { label: "호텔", price: 150000, perPerson: false, hint: "2인 1실, 1박 기준" },
};

export type ChecklistItem = { id: string; text: string; done: boolean };

export type Trip = {
  id: string;
  slug: string;
  startDate: string; // "2026-12-20" 형식, 비어 있으면 미정
  nights: number; // 0 = 당일치기
  people: number;
  lodging: Lodging;
  foodPerDay: number; // 1인 1일 식비
  activityPerDay: number; // 1인 1일 입장료·체험비
  transportPerPerson: number; // 1인 왕복 교통비 (직접 입력)
  checklist: ChecklistItem[];
};

const DEFAULT_ITEMS = [
  "신분증",
  "교통편 예매",
  "숙소 예약",
  "휴대폰 충전기 · 보조배터리",
  "세면도구",
  "상비약",
  "날씨에 맞는 겉옷",
  "편한 신발",
];

export function defaultChecklist(): ChecklistItem[] {
  return DEFAULT_ITEMS.map((text, i) => ({ id: `default-${i}`, text, done: false }));
}

export type BudgetBreakdown = {
  lodging: number;
  food: number;
  activity: number;
  transport: number;
  total: number;
  perPerson: number;
};

/** 전체 일행 기준 예상 경비 */
export function calcBudget(t: Trip): BudgetBreakdown {
  const days = t.nights + 1;
  const people = Math.max(1, t.people);
  const l = LODGING[t.lodging];
  const rooms = Math.ceil(people / 2); // 모텔·호텔은 2인 1실로 계산
  const lodging = t.nights * (l.perPerson ? l.price * people : l.price * rooms);
  const food = t.foodPerDay * days * people;
  const activity = t.activityPerDay * days * people;
  const transport = t.transportPerPerson * people;
  const total = lodging + food + activity + transport;
  return { lodging, food, activity, transport, total, perPerson: Math.round(total / people) };
}

export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

/** 저장된 값이 올바른 여행 계획인지 확인 */
export function isTrip(v: unknown): v is Trip {
  if (typeof v !== "object" || v === null) return false;
  const t = v as Record<string, unknown>;
  return (
    typeof t.id === "string" &&
    typeof t.slug === "string" &&
    DESTINATION_BY_SLUG.has(t.slug) &&
    typeof t.startDate === "string" &&
    typeof t.nights === "number" &&
    typeof t.people === "number" &&
    typeof t.lodging === "string" &&
    t.lodging in LODGING &&
    typeof t.foodPerDay === "number" &&
    typeof t.activityPerDay === "number" &&
    typeof t.transportPerPerson === "number" &&
    Array.isArray(t.checklist)
  );
}
