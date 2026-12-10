/* 여러 화면에서 같이 쓰는 Tailwind 클래스 모음 — 버튼·칩·카드 모양을 통일합니다. */

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral";

export const btnBase = `inline-flex items-center justify-center gap-2 rounded-full font-bold transition active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 ${focus}`;

export const btnPrimary = `${btnBase} bg-ink px-5 py-3 text-white shadow-lg shadow-ink/15 hover:bg-ink-soft`;
export const btnAccent = `${btnBase} bg-coral px-6 py-3.5 text-ink shadow-lg shadow-coral/30 hover:brightness-105`;
export const btnSecondary = `${btnBase} border border-line bg-surface px-5 py-3 text-ink hover:border-ink/30 hover:bg-sand/60`;
export const btnGhost = `${btnBase} px-3 py-2 text-sm text-muted hover:bg-sand hover:text-ink`;
export const btnSmall = `${btnBase} border border-line bg-surface px-3.5 py-2 text-sm text-ink hover:border-ink/30`;

/** aria-pressed 값에 따라 선택 스타일이 바뀌는 칩 버튼 */
export const chip = `inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition ${focus}
  border-line bg-surface text-ink-soft hover:border-ink/30
  aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white`;

export const card = "rounded-3xl border border-line bg-surface";

export const tag = "inline-flex items-center gap-1 rounded-full bg-sand px-2.5 py-1 text-xs font-semibold text-ink-soft";

export const sectionTitle = "font-serif text-2xl font-bold tracking-tight sm:text-3xl";

export const eyebrow = "text-xs font-bold uppercase tracking-[0.2em] text-coral-ink";

export const input = `w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-muted/70 ${focus}`;
