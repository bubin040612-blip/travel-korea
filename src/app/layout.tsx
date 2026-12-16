import type { Metadata, Viewport } from "next";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import { container } from "@/lib/ui";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "트레블코리아 — 취향 테스트로 찾는 국내 여행지",
    template: "%s | 트레블코리아",
  },
  description:
    "7개 질문에 답하면 국내 여행지 20곳 중 나와 가장 잘 맞는 곳을 매칭률과 이유와 함께 추천해 드려요. 1박 2일 코스, 예산 계산기, 준비물 체크리스트까지.",
  applicationName: "트레블코리아",
  keywords: ["국내 여행 추천", "여행지 추천", "1박 2일 여행", "여행 취향 테스트", "대학생 여행"],
  openGraph: {
    title: "트레블코리아 — 취향 테스트로 찾는 국내 여행지",
    description: "7개 질문이면 충분해요. 나에게 맞는 국내 여행지를 찾아보세요.",
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const FOOTER_LINKS = [
  {
    title: "서비스",
    links: [
      { href: "/quiz", label: "여행 취향 테스트" },
      { href: "/destinations", label: "여행지 둘러보기" },
      { href: "/my-trips", label: "내 여행" },
    ],
  },
  {
    title: "안내",
    links: [{ href: "/credits", label: "사진 출처" }],
  },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full">
      <head>
        {/* 본문 글꼴: Pretendard (SIL 오픈 폰트 라이선스). 페이지에 쓰인 글자만 나눠 받아 빠르게 불러옵니다. */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only rounded-lg bg-ink px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          본문으로 건너뛰기
        </a>
        <NavBar />
        <main id="main" className="w-full flex-1">
          {children}
        </main>
        <footer className="mt-24 border-t border-line bg-mist">
          <div className={`${container} grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]`}>
            <div>
              <p className="text-lg font-bold">트레블코리아</p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                취향 테스트로 찾는 국내 여행지 추천 서비스. 여행지 20곳의 1박 2일 코스와 예산 계산기를 제공합니다.
              </p>
            </div>
            {FOOTER_LINKS.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-semibold">{group.title}</p>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="-my-1 inline-block py-1 hover:text-ink">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-line">
            <p className={`${container} py-5 text-xs leading-relaxed text-muted`}>
              © 2026 트레블코리아 · 여행지 정보는 참고용이며 운영 시간과 요금은 방문 전에 확인하세요. 찜과 여행 계획은
              이 브라우저에만 저장됩니다.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
