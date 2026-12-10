"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import Postcard from "@/components/Postcard";
import { DESTINATION_BY_SLUG } from "@/data/destinations";
import { useTrips } from "@/lib/storage";
import { calcBudget, LODGING, won, type Lodging, type Trip } from "@/lib/trip";
import { btnGhost, btnPrimary, card, input } from "@/lib/ui";

/** 여행 계획 하나: 기본 정보 + 예산 계산기 + 준비물 체크리스트 */
export default function TripPlanner({ trip }: { trip: Trip }) {
  const { update, remove } = useTrips();
  const d = DESTINATION_BY_SLUG.get(trip.slug)!;
  const set = (patch: Partial<Trip>) => update(trip.id, patch);

  return (
    <article id={trip.id} className={`${card} scroll-mt-24 overflow-hidden`} aria-label={`${d.name} 여행 계획`}>
      <header className="flex flex-wrap items-center gap-4 border-b border-line p-5 sm:p-6">
        <Postcard destination={d} size="thumb" className="size-16 shrink-0 rounded-2xl" />
        <div className="mr-auto">
          <p className="text-xs font-black text-muted">여행 계획</p>
          <Link href={`/destinations/${d.slug}`} className="font-serif text-2xl font-black hover:underline">
            {d.name} {trip.nights === 0 ? "당일치기" : `${trip.nights}박 ${trip.nights + 1}일`}
          </Link>
        </div>
        <button
          type="button"
          onClick={() => {
            if (window.confirm(`${d.name} 여행 계획을 삭제할까요?`)) remove(trip.id);
          }}
          className={`${btnGhost} text-coral-ink`}
        >
          🗑️ 계획 삭제
        </button>
      </header>

      <div className="grid gap-0 lg:grid-cols-2">
        <div className="space-y-6 border-b border-line p-5 sm:p-6 lg:border-r lg:border-b-0">
          <BasicInfo trip={trip} set={set} />
          <BudgetCalculator trip={trip} set={set} />
        </div>
        <div className="p-5 sm:p-6">
          <Checklist trip={trip} set={set} />
        </div>
      </div>
    </article>
  );
}

type SetTrip = (patch: Partial<Trip>) => void;

/* ---------- 기본 정보 ---------- */

function BasicInfo({ trip, set }: { trip: Trip; set: SetTrip }) {
  const id = useId();
  return (
    <section aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`} className="text-lg font-black">
        📌 기본 정보
      </h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Field label="출발일" htmlFor={`${id}-date`}>
          <input
            id={`${id}-date`}
            type="date"
            value={trip.startDate}
            onChange={(e) => set({ startDate: e.target.value })}
            className={`${input} py-2.5`}
          />
        </Field>
        <Field label="일정" htmlFor={`${id}-nights`}>
          <select
            id={`${id}-nights`}
            value={trip.nights}
            onChange={(e) => set({ nights: Number(e.target.value) })}
            className={`${input} py-2.5`}
          >
            <option value={0}>당일치기</option>
            <option value={1}>1박 2일</option>
            <option value={2}>2박 3일</option>
            <option value={3}>3박 4일</option>
          </select>
        </Field>
        <Field label="인원">
          <div className="flex items-center justify-between rounded-2xl border border-line bg-surface p-1">
            <StepButton label="인원 줄이기" onClick={() => set({ people: Math.max(1, trip.people - 1) })} disabled={trip.people <= 1}>
              −
            </StepButton>
            <span className="font-black" aria-live="polite">
              {trip.people}명
            </span>
            <StepButton label="인원 늘리기" onClick={() => set({ people: Math.min(10, trip.people + 1) })} disabled={trip.people >= 10}>
              +
            </StepButton>
          </div>
        </Field>
      </div>
    </section>
  );
}

/* ---------- 예산 계산기 ---------- */

function BudgetCalculator({ trip, set }: { trip: Trip; set: SetTrip }) {
  const id = useId();
  const b = calcBudget(trip);
  const parts = [
    { key: "lodging", label: "숙박", value: b.lodging, color: "bg-ink" },
    { key: "food", label: "식비", value: b.food, color: "bg-coral" },
    { key: "activity", label: "입장·체험", value: b.activity, color: "bg-gold" },
    { key: "transport", label: "교통", value: b.transport, color: "bg-teal" },
  ];

  return (
    <section aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`} className="text-lg font-black">
        💰 예산 계산기
      </h3>

      <fieldset className="mt-4" disabled={trip.nights === 0}>
        <legend className="text-sm font-bold text-muted">숙소 유형 {trip.nights === 0 && "(당일치기는 숙박비 없음)"}</legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {(Object.keys(LODGING) as Lodging[]).map((key) => {
            const l = LODGING[key];
            return (
              <label
                key={key}
                className={`cursor-pointer rounded-2xl border-2 p-3 text-center transition has-checked:border-ink has-checked:bg-paper has-focus-visible:outline-2 has-focus-visible:outline-coral has-disabled:cursor-not-allowed has-disabled:opacity-50 ${"border-line"}`}
              >
                <input
                  type="radio"
                  name={`${id}-lodging`}
                  value={key}
                  checked={trip.lodging === key}
                  onChange={() => set({ lodging: key })}
                  className="sr-only"
                />
                <span className="block text-sm font-black">{l.label}</span>
                <span className="mt-0.5 block text-xs text-muted">{won(l.price)}</span>
                <span className="block text-[10px] text-muted">{l.hint}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <MoneyField label="1인 하루 식비" value={trip.foodPerDay} onChange={(v) => set({ foodPerDay: v })} />
        <MoneyField label="1인 하루 입장·체험비" value={trip.activityPerDay} onChange={(v) => set({ activityPerDay: v })} />
        <MoneyField
          label="1인 왕복 교통비"
          value={trip.transportPerPerson}
          onChange={(v) => set({ transportPerPerson: v })}
          hint="기차·버스 요금을 검색해 입력"
        />
      </div>

      <div className="mt-5 rounded-2xl bg-ink p-5 text-white" aria-live="polite">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-white/70">1인당 예상 경비</p>
            <p className="font-serif text-3xl font-black">{won(b.perPerson)}</p>
          </div>
          <p className="text-sm text-white/80">
            {trip.people}명 합계 <strong className="text-white">{won(b.total)}</strong>
          </p>
        </div>
        {b.total > 0 && (
          <>
            <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
              {parts.map((p) => (
                <span key={p.key} className={`${p.color} h-full`} style={{ width: `${(p.value / b.total) * 100}%` }} />
              ))}
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs sm:grid-cols-4">
              {parts.map((p) => (
                <li key={p.key} className="flex items-center gap-1.5">
                  <span className={`${p.color} size-2.5 rounded-full ring-1 ring-white/40`} aria-hidden="true" />
                  {p.label} {won(p.value)}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      <p className="mt-2 text-xs text-muted">기본 금액은 대략적인 예시예요. 실제 요금에 맞게 바꿔 보세요.</p>
    </section>
  );
}

/* ---------- 준비물 체크리스트 ---------- */

function Checklist({ trip, set }: { trip: Trip; set: SetTrip }) {
  const id = useId();
  const [text, setText] = useState("");
  const items = trip.checklist;
  const done = items.filter((i) => i.done).length;
  const percent = items.length ? Math.round((done / items.length) * 100) : 0;

  function add() {
    const value = text.trim();
    if (!value) return;
    set({ checklist: [...items, { id: `item-${Date.now().toString(36)}`, text: value, done: false }] });
    setText("");
  }

  return (
    <section aria-labelledby={`${id}-title`}>
      <div className="flex items-center justify-between gap-2">
        <h3 id={`${id}-title`} className="text-lg font-black">
          ✅ 준비물 체크리스트
        </h3>
        <span className="text-sm font-black text-teal-ink">
          {done}/{items.length} 완료
        </span>
      </div>

      <div
        role="progressbar"
        aria-label="준비 진행률"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="mt-3 h-2.5 overflow-hidden rounded-full bg-sand"
      >
        <div className="h-full rounded-full bg-teal transition-all duration-500" style={{ width: `${percent}%` }} />
      </div>
      {percent === 100 && <p className="mt-2 text-sm font-black text-teal-ink">🎉 준비 완료! 즐거운 여행 되세요.</p>}

      <ul className="mt-4 space-y-1.5">
        {items.map((item) => (
          <li key={item.id} className="group flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-paper">
            <label className="flex flex-1 cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={item.done}
                onChange={() =>
                  set({ checklist: items.map((i) => (i.id === item.id ? { ...i, done: !i.done } : i)) })
                }
                className="size-5 shrink-0 accent-teal"
              />
              <span className={item.done ? "text-muted line-through" : "font-semibold"}>{item.text}</span>
            </label>
            <button
              type="button"
              onClick={() => set({ checklist: items.filter((i) => i.id !== item.id) })}
              aria-label={`${item.text} 삭제`}
              className="rounded-full px-2 text-muted opacity-60 transition group-hover:opacity-100 hover:text-coral-ink focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-coral"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <form
        className="mt-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          add();
        }}
      >
        <label className="flex-1">
          <span className="sr-only">준비물 추가</span>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="예: 수영복, 카메라"
            maxLength={40}
            className={`${input} py-2.5`}
          />
        </label>
        <button type="submit" className={`${btnPrimary} px-4 py-2.5`} disabled={!text.trim()}>
          추가
        </button>
      </form>
    </section>
  );
}

/* ---------- 작은 입력 부품 ---------- */

function Field({ label, htmlFor, children }: { label: string; htmlFor?: string; children: ReactNode }) {
  return (
    <div>
      {htmlFor ? (
        <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-bold text-muted">
          {label}
        </label>
      ) : (
        <p className="mb-1.5 text-sm font-bold text-muted">{label}</p>
      )}
      {children}
    </div>
  );
}

function StepButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid size-9 place-items-center rounded-xl text-lg font-black transition hover:bg-sand focus-visible:outline-2 focus-visible:outline-coral disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function MoneyField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  hint?: string;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold text-muted">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={0}
          step={5000}
          value={value}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
          className={`${input} py-2.5 pr-9`}
        />
        <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm text-muted">원</span>
      </div>
      {hint && <p className="mt-1 text-[11px] text-muted">{hint}</p>}
    </div>
  );
}
