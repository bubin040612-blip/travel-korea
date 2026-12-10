"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useHydrated, useSaved } from "@/lib/storage";

const LINKS = [
  { href: "/", label: "홈", emoji: "🏠" },
  { href: "/quiz", label: "취향 테스트", emoji: "🧭" },
  { href: "/destinations", label: "여행지", emoji: "🗺️" },
  { href: "/my-trips", label: "내 여행", emoji: "🎒" },
] as const;

export default function NavBar() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const { slugs } = useSaved();

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:flex-nowrap sm:px-6">
        <Link
          href="/"
          className="group mr-auto flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-2xl bg-ink text-lg text-white shadow-md transition group-hover:-rotate-12"
          >
            ✈️
          </span>
          <span className="font-serif text-xl font-black tracking-tight">
            트레블<span className="text-coral-ink">코리아</span>
          </span>
        </Link>

        <nav aria-label="주요 메뉴" className="w-full sm:w-auto">
          <ul className="grid grid-cols-4 gap-1 sm:flex">
            {LINKS.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              const count = link.href === "/my-trips" && hydrated ? slugs.length : 0;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex flex-col items-center gap-0.5 rounded-2xl px-3 py-1.5 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-coral sm:flex-row sm:gap-1.5 sm:rounded-full sm:py-2 sm:text-sm ${
                      active ? "bg-ink text-white" : "text-muted hover:bg-sand hover:text-ink"
                    }`}
                  >
                    <span aria-hidden="true" className="text-base sm:text-sm">
                      {link.emoji}
                    </span>
                    {link.label}
                    {count > 0 && (
                      <span className="absolute top-0.5 right-1.5 min-w-5 rounded-full bg-coral px-1.5 text-center text-[10px] leading-5 font-black text-ink sm:static sm:text-[11px]">
                        {count}
                        <span className="sr-only">곳 찜함</span>
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
