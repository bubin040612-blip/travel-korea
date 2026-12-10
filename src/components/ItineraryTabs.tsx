"use client";

import { useState } from "react";
import type { Stop } from "@/data/destinations";

const TIME_EMOJI: Record<Stop["time"], string> = { 오전: "🌅", 점심: "🍚", 오후: "☀️", 저녁: "🌙" };

/** 1일차 / 2일차 탭으로 코스를 보여 줍니다. 방향키로도 탭을 옮길 수 있어요. */
export default function ItineraryTabs({ days }: { days: Stop[][] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-6">
      <div
        role="tablist"
        aria-label="일차 선택"
        className="inline-flex rounded-full border border-line bg-surface p-1"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            const next = (active + (e.key === "ArrowRight" ? 1 : -1) + days.length) % days.length;
            setActive(next);
            document.getElementById(`day-tab-${next}`)?.focus();
          }
        }}
      >
        {days.map((_, i) => (
          <button
            key={i}
            id={`day-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`day-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className="rounded-full px-5 py-2 text-sm font-black text-muted transition focus-visible:outline-2 focus-visible:outline-coral aria-selected:bg-ink aria-selected:text-white"
          >
            {i + 1}일차
          </button>
        ))}
      </div>

      {days.map((stops, i) => (
        <ol
          key={i}
          id={`day-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`day-tab-${i}`}
          hidden={active !== i}
          className="animate-rise relative mt-6 space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[1.35rem] before:w-0.5 before:bg-line"
        >
          {stops.map((s) => (
            <li key={s.time} className="relative flex gap-4">
              <span
                aria-hidden="true"
                className="z-10 grid size-11 shrink-0 place-items-center rounded-full border-4 border-paper bg-surface text-lg shadow"
              >
                {TIME_EMOJI[s.time]}
              </span>
              <div className="flex-1 rounded-2xl border border-line bg-surface px-5 py-4">
                <p className="text-xs font-black text-teal-ink">{s.time}</p>
                <p className="mt-0.5 text-lg font-black">{s.place}</p>
                <p className="mt-1 text-ink-soft">{s.note}</p>
              </div>
            </li>
          ))}
        </ol>
      ))}
    </div>
  );
}
