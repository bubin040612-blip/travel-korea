"use client";

/* localStorage 저장소.
 * React의 useSyncExternalStore로 감싸서, 어느 컴포넌트에서 값을 바꿔도
 * 같은 값을 쓰는 모든 화면(예: 내비게이션의 찜 개수)이 함께 갱신됩니다.
 * 서버 렌더링 때는 빈 값(fallback)을 쓰고 브라우저에서 실제 값으로 바뀝니다. */

import { useCallback, useSyncExternalStore } from "react";
import { DESTINATION_BY_SLUG } from "@/data/destinations";
import { isAnswers, type Answers } from "@/lib/quiz";
import { defaultChecklist, isTrip, type Trip } from "@/lib/trip";

type Listener = () => void;

function createLocalStore<T>(key: string, fallback: T, parse: (value: unknown) => T) {
  const listeners = new Set<Listener>();
  let cachedRaw: string | null | undefined;
  let cachedValue: T = fallback;

  function getSnapshot(): T {
    let raw: string | null;
    try {
      raw = window.localStorage.getItem(key);
    } catch {
      return cachedValue;
    }
    if (raw === cachedRaw) return cachedValue; // 같은 문자열이면 같은 객체를 돌려줘 불필요한 렌더링 방지
    cachedRaw = raw;
    try {
      cachedValue = raw ? parse(JSON.parse(raw)) : fallback;
    } catch {
      cachedValue = fallback;
    }
    return cachedValue;
  }

  function set(update: (prev: T) => T) {
    const next = update(getSnapshot());
    const raw = JSON.stringify(next);
    cachedRaw = raw;
    cachedValue = next;
    try {
      window.localStorage.setItem(key, raw);
    } catch {
      // 저장 공간이 가득 찼거나 막혀 있으면 메모리 값만 유지
    }
    listeners.forEach((l) => l());
  }

  function subscribe(listener: Listener) {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key === key || e.key === null) listener(); // 다른 탭에서 바꾼 값도 반영
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  return { getSnapshot, getServerSnapshot: () => fallback, set, subscribe };
}

function useStore<T>(store: ReturnType<typeof createLocalStore<T>>) {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
}

/* ---------- 찜한 여행지 ---------- */

const EMPTY_SLUGS: string[] = [];
const savedStore = createLocalStore<string[]>("wtg:saved", EMPTY_SLUGS, (v) =>
  Array.isArray(v) ? v.filter((s): s is string => typeof s === "string" && DESTINATION_BY_SLUG.has(s)) : EMPTY_SLUGS,
);

export function useSaved() {
  const slugs = useStore(savedStore);
  const toggle = useCallback((slug: string) => {
    savedStore.set((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [slug, ...prev]));
  }, []);
  const remove = useCallback((slug: string) => {
    savedStore.set((prev) => prev.filter((s) => s !== slug));
  }, []);
  return { slugs, has: (slug: string) => slugs.includes(slug), toggle, remove };
}

/* ---------- 취향 테스트 답변 ---------- */

const quizStore = createLocalStore<Answers | null>("wtg:quiz", null, (v) => (isAnswers(v) ? v : null));

export function useQuizAnswers() {
  const answers = useStore(quizStore);
  const save = useCallback((a: Answers) => quizStore.set(() => a), []);
  const clear = useCallback(() => quizStore.set(() => null), []);
  return { answers, save, clear };
}

/* ---------- 여행 계획 ---------- */

const EMPTY_TRIPS: Trip[] = [];
const tripsStore = createLocalStore<Trip[]>("wtg:trips", EMPTY_TRIPS, (v) =>
  Array.isArray(v) ? v.filter(isTrip) : EMPTY_TRIPS,
);

export function useTrips() {
  const trips = useStore(tripsStore);

  /** 새 계획을 만들고 id를 돌려줍니다. (버튼 클릭 같은 이벤트 안에서만 호출) */
  const create = useCallback((slug: string) => {
    const id = `trip-${Date.now().toString(36)}`;
    const trip: Trip = {
      id,
      slug,
      startDate: "",
      nights: 1,
      people: 2,
      lodging: "motel",
      foodPerDay: 35000,
      activityPerDay: 20000,
      transportPerPerson: 0,
      checklist: defaultChecklist(),
    };
    tripsStore.set((prev) => [trip, ...prev]);
    return id;
  }, []);

  const update = useCallback((id: string, patch: Partial<Trip>) => {
    tripsStore.set((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }, []);

  const remove = useCallback((id: string) => {
    tripsStore.set((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { trips, create, update, remove };
}

/* ---------- 하이드레이션 여부 ---------- */

const noopSubscribe = () => () => {};

/** 서버 렌더링·하이드레이션 중에는 false, 그 뒤에는 true */
export function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
