/* 사진 대신 쓰는 "엽서" 그림. 여행지별 그라데이션 색 + 풍경 모양(SVG) + 이모지로 만듭니다.
 * 서버 컴포넌트라 브라우저로 자바스크립트를 보내지 않습니다. */

import type { Destination, Motif } from "@/data/destinations";

type Props = {
  destination: Destination;
  size?: "card" | "hero" | "thumb";
  showName?: boolean;
  className?: string;
};

export default function Postcard({ destination: d, size = "card", showName = true, className = "" }: Props) {
  const [from, to] = d.colors;
  const isHero = size === "hero";
  const isThumb = size === "thumb";

  return (
    <div
      className={`postcard-glow relative isolate overflow-hidden text-white ${className}`}
      style={{ backgroundColor: to, backgroundImage: `linear-gradient(135deg, ${from} 0%, ${to} 100%)` }}
      aria-hidden={!showName || undefined}
    >
      {/* 해·달 */}
      <span
        className={`absolute rounded-full bg-white/25 ${isHero ? "top-8 right-10 size-28" : isThumb ? "top-2 right-2 size-6" : "top-7 right-[28%] size-12"}`}
      />
      <MotifArt motif={d.motif} className="absolute inset-x-0 bottom-0 h-[55%] w-full" />

      {!isThumb && (
        <span
          className={`absolute ${isHero ? "top-6 left-6 text-xs sm:top-8 sm:left-8" : "top-4 left-4 text-[11px]"} rounded-full bg-white/20 px-2.5 py-1 font-bold tracking-wide backdrop-blur-sm`}
        >
          {d.region}
        </span>
      )}

      <span
        className={`absolute drop-shadow-lg ${
          isHero
            ? "right-8 bottom-8 text-7xl sm:right-12 sm:text-8xl"
            : isThumb
              ? "inset-0 grid place-items-center text-2xl"
              : "right-5 bottom-4 text-5xl"
        }`}
        aria-hidden="true"
      >
        {d.emoji}
      </span>

      {showName && !isThumb && (
        <div className={`absolute ${isHero ? "bottom-8 left-6 sm:left-8" : "bottom-4 left-4"} pr-20`}>
          <p
            className={`font-serif font-black tracking-tight drop-shadow-md ${isHero ? "text-5xl sm:text-7xl" : "text-3xl"}`}
          >
            {d.name}
          </p>
          {isHero && <p className="mt-2 text-base font-semibold text-white/90 sm:text-lg">{d.tagline}</p>}
        </div>
      )}
    </div>
  );
}

/* ---------- 풍경 모양 ---------- */

const CITY = [
  [0, 70, 34],
  [38, 48, 26],
  [68, 82, 30],
  [102, 36, 22],
  [128, 60, 34],
  [166, 90, 24],
  [194, 30, 28],
  [226, 66, 32],
  [262, 52, 24],
  [290, 84, 30],
  [324, 40, 26],
  [354, 72, 46],
] as const;

function MotifArt({ motif, className }: { motif: Motif; className?: string }) {
  return (
    <svg viewBox="0 0 400 120" preserveAspectRatio="none" className={className} aria-hidden="true">
      {motif === "wave" && (
        <>
          <path d="M0 62 Q50 40 100 62 T200 62 T300 62 T400 62 V120 H0Z" fill="white" fillOpacity="0.18" />
          <path d="M0 82 Q50 62 100 82 T200 82 T300 82 T400 82 V120 H0Z" fill="white" fillOpacity="0.22" />
          <path d="M0 100 Q50 86 100 100 T200 100 T300 100 T400 100 V120 H0Z" fill="white" fillOpacity="0.28" />
        </>
      )}
      {motif === "mountain" && (
        <>
          <path d="M0 120 L70 46 L118 88 L188 22 L258 92 L318 56 L400 104 V120Z" fill="white" fillOpacity="0.2" />
          <path d="M188 22 L170 40 L182 44 L196 34 L206 42 Z" fill="white" fillOpacity="0.45" />
          <path d="M0 120 L64 82 L132 108 L214 66 L292 110 L352 84 L400 112 V120Z" fill="white" fillOpacity="0.28" />
        </>
      )}
      {motif === "hanok" && (
        <>
          <path
            d="M30 74 C90 60 150 54 200 54 C250 54 310 60 370 74 L350 80 C300 70 250 68 200 68 C150 68 100 70 50 80Z"
            fill="white"
            fillOpacity="0.4"
          />
          <rect x="80" y="80" width="240" height="40" fill="white" fillOpacity="0.18" />
          {[96, 146, 196, 246, 296].map((x) => (
            <rect key={x} x={x} y="80" width="8" height="40" fill="white" fillOpacity="0.3" />
          ))}
          <rect x="0" y="112" width="400" height="8" fill="white" fillOpacity="0.25" />
        </>
      )}
      {motif === "city" && (
        <>
          {CITY.map(([x, y, w]) => (
            <rect key={x} x={x} y={y} width={w} height={120 - y} fill="white" fillOpacity="0.22" />
          ))}
          {CITY.filter((_, i) => i % 2 === 0).map(([x, y]) => (
            <rect key={`w${x}`} x={x + 8} y={y + 10} width="6" height="6" fill="white" fillOpacity="0.55" />
          ))}
        </>
      )}
      {motif === "forest" && (
        <>
          {[
            [10, 44],
            [52, 28],
            [96, 50],
            [140, 20],
            [186, 40],
            [232, 26],
            [276, 48],
            [320, 24],
            [364, 42],
          ].map(([x, top]) => (
            <path key={x} d={`M${x} 120 L${x + 22} ${top} L${x + 44} 120Z`} fill="white" fillOpacity="0.22" />
          ))}
          <rect x="0" y="108" width="400" height="12" fill="white" fillOpacity="0.28" />
        </>
      )}
    </svg>
  );
}
