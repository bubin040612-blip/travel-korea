"use client";

import { Moon, Sun, Sunrise, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { useState } from "react";
import type { Stop } from "@/data/destinations";

const TIME_ICON: Record<Stop["time"], LucideIcon> = { 오전: Sunrise, 점심: UtensilsCrossed, 오후: Sun, 저녁: Moon };

/** 1일차 / 2일차 탭으로 코스를 보여 줍니다. 방향키로도 탭을 옮길 수 있어요. */
export default function ItineraryTabs({ days }: { days: Stop[][] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-6">
      <div
        role="tablist"
        aria-label="일차 선택"
        className="flex gap-6 border-b border-line"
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
            className="-mb-px border-b-2 border-transparent pb-3 text-[15px] font-semibold text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-ink aria-selected:border-ink aria-selected:text-ink"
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
          className="animate-fade-up mt-2"
        >
          {stops.map((s, j) => {
            const Icon = TIME_ICON[s.time];
            return (
              <li key={s.time} className="relative flex gap-5 pt-6">
                {/* 시간대를 잇는 세로선 */}
                {j < stops.length - 1 && (
                  <span aria-hidden="true" className="absolute top-[3.75rem] bottom-[-1.5rem] left-[1.1875rem] w-px bg-line" />
                )}
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-canvas text-ink-soft"
                >
                  <Icon className="size-[18px]" strokeWidth={1.75} />
                </span>
                <div className="flex-1 pt-0.5">
                  <p className="text-[13px] font-semibold text-muted">{s.time}</p>
                  <p className="mt-0.5 text-[17px] font-bold">{s.place}</p>
                  <p className="mt-1 leading-relaxed text-ink-soft">{s.note}</p>
                </div>
              </li>
            );
          })}
        </ol>
      ))}
    </div>
  );
}
