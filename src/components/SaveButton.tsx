"use client";

import { Heart } from "lucide-react";
import { useHydrated, useSaved } from "@/lib/storage";
import { btnOutline } from "@/lib/ui";

type Props = { slug: string; name: string; variant?: "icon" | "label" };

/** 찜하기 토글. 아이콘형은 사진 위에, 라벨형은 상세 페이지에 씁니다. */
export default function SaveButton({ slug, name, variant = "icon" }: Props) {
  const { has, toggle } = useSaved();
  const hydrated = useHydrated();
  const saved = hydrated && has(slug);
  const icon = (
    <Heart
      aria-hidden="true"
      strokeWidth={2}
      className={`size-[18px] transition-colors ${saved ? "fill-accent text-accent" : ""}`}
    />
  );

  if (variant === "label") {
    return (
      <button type="button" onClick={() => toggle(slug)} aria-pressed={saved} className={btnOutline}>
        {icon}
        {saved ? "찜한 여행지" : "찜하기"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={saved}
      aria-label={saved ? `${name} 찜 해제` : `${name} 찜하기`}
      className="grid size-9 place-items-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-95"
    >
      {icon}
    </button>
  );
}
