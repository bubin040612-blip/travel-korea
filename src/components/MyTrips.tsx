"use client";

import { CalendarPlus, Check, Heart, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import CompareTable from "@/components/CompareTable";
import DestinationCard from "@/components/DestinationCard";
import TripPlanner from "@/components/TripPlanner";
import { DESTINATION_BY_SLUG } from "@/data/destinations";
import { useHydrated, useSaved, useTrips } from "@/lib/storage";
import { btnOutline, btnPrimary } from "@/lib/ui";

type Tab = "saved" | "plans";

export default function MyTrips() {
  const hydrated = useHydrated();

  // 저장된 데이터는 브라우저에만 있으므로, 브라우저에서 준비된 뒤에 그립니다.
  if (!hydrated) return <MyTripsSkeleton />;
  return <MyTripsContent />;
}

export function MyTripsSkeleton() {
  return (
    <div className="mt-10 animate-pulse" aria-hidden="true">
      <div className="h-10 w-64 border-b border-line" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="aspect-[4/3] rounded-xl bg-mist" />
        ))}
      </div>
    </div>
  );
}

function MyTripsContent() {
  const { slugs } = useSaved();
  const { trips } = useTrips();
  const [tab, setTab] = useState<Tab>("saved");

  // "여행 계획 만들기"를 누르면 /my-trips?trip=새계획id 로 이동합니다.
  // 새 id가 들어오면 '여행 계획' 탭을 열고 그 계획으로 스크롤합니다.
  const focusTrip = useSearchParams().get("trip");
  const [seenTrip, setSeenTrip] = useState<string | null>(null);
  if (focusTrip !== seenTrip) {
    setSeenTrip(focusTrip);
    if (focusTrip) setTab("plans");
  }

  useEffect(() => {
    if (focusTrip) document.getElementById(focusTrip)?.scrollIntoView({ block: "start" });
  }, [focusTrip]);

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "saved", label: "찜한 여행지", count: slugs.length },
    { id: "plans", label: "여행 계획", count: trips.length },
  ];

  return (
    <>
      <div role="tablist" aria-label="내 여행 보기" className="mt-10 flex gap-8 border-b border-line">
        {tabs.map((t) => (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => setTab(t.id)}
            className="-mb-px flex items-center gap-2 border-b-2 border-transparent pb-3.5 text-[17px] font-semibold text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-ink aria-selected:border-ink aria-selected:text-ink"
          >
            {t.label}
            <span className="text-[15px] font-medium text-muted tabular-nums">{t.count}</span>
          </button>
        ))}
      </div>

      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-8">
        {tab === "saved" ? <SavedPanel slugs={slugs} /> : <PlansPanel />}
      </div>
    </>
  );
}

/* ---------- 찜한 여행지 + 비교 ---------- */

const MAX_COMPARE = 3;

function SavedPanel({ slugs }: { slugs: string[] }) {
  const [picked, setPicked] = useState<string[]>([]);
  const selected = picked.filter((s) => slugs.includes(s)); // 찜 해제된 곳은 비교에서 빼기

  if (slugs.length === 0) {
    return (
      <Empty
        icon={Heart}
        title="아직 찜한 여행지가 없어요"
        body="여행지 사진의 하트를 누르면 여기에 모여요. 2곳 이상 찜하면 나란히 비교할 수 있어요."
      />
    );
  }

  function togglePick(slug: string) {
    setPicked((prev) => {
      const current = prev.filter((s) => slugs.includes(s));
      if (current.includes(slug)) return current.filter((s) => s !== slug);
      return current.length < MAX_COMPARE ? [...current, slug] : current;
    });
  }

  return (
    <>
      <p className="text-[15px] text-ink-soft">
        비교하고 싶은 여행지를 2~{MAX_COMPARE}곳 골라 보세요.{" "}
        <span className="text-muted tabular-nums">
          ({selected.length}/{MAX_COMPARE})
        </span>
      </p>

      <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {slugs.map((slug) => {
          const d = DESTINATION_BY_SLUG.get(slug)!;
          const isPicked = selected.includes(slug);
          const full = !isPicked && selected.length >= MAX_COMPARE;
          return (
            <div key={slug}>
              <DestinationCard destination={d} />
              <label
                className={`mt-4 flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-ink ${
                  isPicked ? "border-ink bg-ink text-white" : "border-line hover:border-ink"
                } ${full ? "cursor-not-allowed opacity-40" : ""}`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={isPicked}
                  disabled={full}
                  onChange={() => togglePick(slug)}
                />
                {isPicked && <Check aria-hidden="true" className="size-4" />}
                {isPicked ? "비교 중" : `${d.name} 비교에 추가`}
              </label>
            </div>
          );
        })}
      </div>

      {selected.length >= 2 && (
        <section aria-labelledby="compare-title" className="animate-fade-up mt-16">
          <h2 id="compare-title" className="text-2xl font-bold">
            한눈에 비교하기
          </h2>
          <CompareTable slugs={selected} />
        </section>
      )}
    </>
  );
}

/* ---------- 여행 계획 ---------- */

function PlansPanel() {
  const { trips } = useTrips();

  if (trips.length === 0) {
    return (
      <Empty
        icon={CalendarPlus}
        title="아직 여행 계획이 없어요"
        body="여행지 상세 페이지나 비교표에서 '여행 계획 만들기'를 누르면 예산 계산기와 준비물 체크리스트가 생겨요."
      />
    );
  }

  return (
    <div className="space-y-10">
      {trips.map((t) => (
        <TripPlanner key={t.id} trip={t} />
      ))}
    </div>
  );
}

function Empty({ icon: Icon, title, body }: { icon: LucideIcon; title: string; body: string }) {
  return (
    <div className="rounded-xl bg-mist px-6 py-20 text-center">
      <Icon aria-hidden="true" className="mx-auto size-8 text-muted" strokeWidth={1.5} />
      <p className="mt-4 text-xl font-bold">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-ink-soft">{body}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/quiz" className={btnPrimary}>
          취향 테스트 하기
        </Link>
        <Link href="/destinations" className={btnOutline}>
          여행지 둘러보기
        </Link>
      </div>
    </div>
  );
}
