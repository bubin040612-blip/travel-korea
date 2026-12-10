/* 여러 화면에서 같이 쓰는 Tailwind 클래스 모음 — 버튼·칩·입력창 모양을 통일합니다. */

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/** 페이지 공통 가로 폭과 여백 */
export const container = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";

export const btnBase = `inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-40 ${focus}`;

/** 검은 기본 버튼 */
export const btnPrimary = `${btnBase} h-12 bg-ink px-6 text-white hover:bg-black`;
/** 테두리만 있는 버튼 */
export const btnOutline = `${btnBase} h-12 border border-line bg-canvas px-6 text-ink hover:border-ink`;
/** 사진 위에 올리는 흰 버튼 */
export const btnLight = `${btnBase} h-12 bg-white px-6 text-ink hover:bg-white/90`;
/** 작은 버튼 */
export const btnSmall = `${btnBase} h-9 border border-line bg-canvas px-3.5 text-sm text-ink hover:border-ink`;
/** 글자만 있는 버튼 */
export const btnText = `${btnBase} h-9 px-2 text-sm text-muted hover:text-ink`;

/** aria-pressed 값에 따라 선택 스타일이 바뀌는 필터 칩 */
export const chip = `inline-flex h-9 shrink-0 items-center rounded-full border px-4 text-sm font-medium transition-colors ${focus}
  border-line bg-canvas text-ink-soft hover:border-ink
  aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white`;

export const input = `h-12 w-full rounded-lg border border-line bg-canvas px-4 text-base text-ink placeholder:text-muted/80 transition-colors hover:border-ink-soft ${focus}`;

export const sectionTitle = "text-[22px] font-bold sm:text-[1.75rem]";

/** 섹션 제목 위의 작은 안내 문구 */
export const kicker = "text-sm font-semibold text-accent";
