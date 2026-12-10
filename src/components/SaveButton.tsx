"use client";

import { useHydrated, useSaved } from "@/lib/storage";
import { btnSecondary } from "@/lib/ui";

type Props = { slug: string; name: string; variant?: "icon" | "label" };

/** 찜하기 토글. 아이콘형은 카드 위에, 라벨형은 상세 페이지에 씁니다. */
export default function SaveButton({ slug, name, variant = "icon" }: Props) {
  const { has, toggle } = useSaved();
  const hydrated = useHydrated();
  const saved = hydrated && has(slug);

  if (variant === "label") {
    return (
      <button
        type="button"
        onClick={() => toggle(slug)}
        aria-pressed={saved}
        className={`${btnSecondary} ${saved ? "border-coral bg-coral-soft text-coral-ink hover:bg-coral-soft" : ""}`}
      >
        <span aria-hidden="true">{saved ? "❤️" : "🤍"}</span>
        {saved ? "찜했어요" : "찜하기"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={saved}
      aria-label={saved ? `${name} 찜 해제` : `${name} 찜하기`}
      className="grid size-10 place-items-center rounded-full bg-white/90 text-lg shadow-md backdrop-blur transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral active:scale-95"
    >
      <span aria-hidden="true">{saved ? "❤️" : "🤍"}</span>
    </button>
  );
}
