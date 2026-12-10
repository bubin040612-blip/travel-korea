"use client";

import { Heart, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { useHydrated, useSaved } from "@/lib/storage";
import { container } from "@/lib/ui";

const LINKS = [
  { href: "/destinations", label: "여행지" },
  { href: "/quiz", label: "취향 테스트" },
  { href: "/my-trips", label: "내 여행" },
] as const;

/** 페이지를 조금이라도 내렸는지 (홈 첫 화면에서 메뉴를 투명하게 둘지 정할 때 사용) */
function useScrolled() {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("scroll", onChange, { passive: true });
      return () => window.removeEventListener("scroll", onChange);
    },
    () => window.scrollY > 24,
    () => false,
  );
}

export default function NavBar() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const { slugs } = useSaved();
  const scrolled = useScrolled();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname; // 다른 페이지로 이동하면 모바일 메뉴가 저절로 닫힘

  // 홈 첫 화면에서는 큰 사진 위에 메뉴를 투명하게 띄웁니다.
  const overPhoto = pathname === "/" && !scrolled && !open;
  const savedCount = hydrated ? slugs.length : 0;

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        overPhoto ? "border-b border-transparent bg-transparent text-white" : "border-b border-line bg-white/95 text-ink backdrop-blur"
      }`}
    >
      <div className={`${container} flex h-16 items-center gap-8`}>
        <Link href="/" className="flex items-center gap-2 text-[1.0625rem] font-bold tracking-tight" aria-label="트레블코리아 홈">
          <Logo light={overPhoto} />
          트레블코리아
        </Link>

        <nav aria-label="주요 메뉴" className="hidden md:block">
          <ul className="flex gap-7 text-[0.9375rem]">
            {LINKS.slice(0, 2).map((l) => (
              <li key={l.href}>
                <NavLink href={l.href} label={l.label} active={pathname.startsWith(l.href)} overPhoto={overPhoto} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Link
            href="/my-trips"
            aria-current={pathname.startsWith("/my-trips") ? "page" : undefined}
            className={`flex h-10 items-center gap-2 rounded-full px-3 text-[0.9375rem] font-medium transition-colors ${
              overPhoto ? "hover:bg-white/15" : "hover:bg-mist"
            }`}
          >
            <Heart className="size-[18px]" strokeWidth={2} aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">내 여행</span>
            {savedCount > 0 && (
              <span className="min-w-5 rounded-full bg-accent px-1.5 text-center text-[11px] leading-5 font-bold text-white">
                {savedCount}
                <span className="sr-only">곳 찜함</span>
              </span>
            )}
          </Link>
          <button
            type="button"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenPath(open ? null : pathname)}
            className={`grid size-10 place-items-center rounded-full md:hidden ${overPhoto ? "hover:bg-white/15" : "hover:bg-mist"}`}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="모바일 메뉴" className="border-t border-line bg-white md:hidden">
          <ul className={`${container} py-2`}>
            {[{ href: "/", label: "홈" }, ...LINKS].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className="block py-3 text-base font-medium text-ink-soft aria-[current=page]:font-semibold aria-[current=page]:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

function NavLink({ href, label, active, overPhoto }: { href: string; label: string; active: boolean; overPhoto: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative py-5 font-medium transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-current after:transition-opacity ${
        active ? "after:opacity-100" : "after:opacity-0"
      } ${overPhoto ? "text-white/85 hover:text-white" : active ? "text-ink" : "text-muted hover:text-ink"}`}
    >
      {label}
    </Link>
  );
}

/** 해와 물결을 단순하게 그린 로고 */
function Logo({ light }: { light: boolean }) {
  return (
    <svg viewBox="0 0 28 28" className="size-7" aria-hidden="true">
      <rect width="28" height="28" rx="8" className={light ? "fill-white" : "fill-ink"} />
      <circle cx="18.5" cy="10" r="3.2" className="fill-accent" />
      <path
        d="M5 18.5c2.2 0 2.2-1.8 4.5-1.8s2.3 1.8 4.5 1.8 2.3-1.8 4.5-1.8 2.3 1.8 4.5 1.8"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        className={light ? "stroke-ink" : "stroke-white"}
      />
    </svg>
  );
}
