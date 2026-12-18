import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { MotionProvider } from "@/components/motion-provider";
import { RailPulse } from "@/components/motion";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/data/site";
import { themeScript } from "@/lib/theme";

const manrope = localFont({ src: "./fonts/manrope-latin-wght-normal.woff2", variable: "--f-manrope", display: "swap", weight: "200 800", adjustFontFallback: "Arial" });
const geistMono = localFont({ src: "./fonts/geist-mono-latin-wght-normal.woff2", variable: "--f-mono", display: "swap", weight: "100 900", adjustFontFallback: false });
const inter = localFont({ src: "./fonts/inter-latin-wght-normal.woff2", variable: "--f-inter", display: "swap", weight: "100 900", adjustFontFallback: "Arial" });
// Only the quote uses the handwriting font, so it is not preloaded.
const caveat = localFont({ src: "./fonts/caveat-latin-wght-normal.woff2", variable: "--f-caveat", display: "swap", weight: "400 700", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Yash Gawade — Frontend Developer",
    template: "%s — Yash Gawade",
  },
  description:
    "I design and build thoughtful digital experiences. Frontend and full-stack developer based in Pune, India.",
  keywords: ["Yash Gawade", "frontend developer", "full-stack developer", "design engineer", "React", "Next.js", "portfolio", "Pune"],
  authors: [{ name: "Yash Gawade", url: site.url }],
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { type: "website", siteName: "Yash Gawade", locale: "en_IN" },
  twitter: { card: "summary_large_image", creator: "@Y_ash_tweets" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${geistMono.variable} ${inter.variable} ${caveat.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="relative flex min-h-dvh flex-col bg-background text-foreground">
        {/* A thin light runs down the dashed rails now and then. */}
        <a
          href="#main"
          className="sr-only z-50 bg-background px-4 py-2 font-mono text-xs focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:border focus:border-dashed focus:border-foreground"
        >
          Skip to content
        </a>
        <RailPulse />
        <SmoothScroll />
        <MotionProvider>
          <SiteHeader />
          <div id="main" className="flex-1">{children}</div>
          <SiteFooter />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
