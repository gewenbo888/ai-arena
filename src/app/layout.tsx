import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arena.psyverse.fun"),
  title: "AI Model Arena · Compare & Rank Frontier Models | AI 模型竞技场",
  description:
    "31 frontier AI models ranked across 8 dimensions — reasoning, coding, math, multimodal, speed, cost, context, safety. Side-by-side comparison, sortable table, dark mode, bilingual EN/中文.",
  keywords: ["AI model ranking", "LLM comparison", "GPT-5", "Claude Opus", "Gemini 2.5", "DeepSeek", "Grok", "Llama", "model arena", "AI模型排行", "LLM对比"],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "AI Model Arena · Compare & Rank Frontier Models" }],
    title: "AI Model Arena · Compare & Rank Frontier Models",
    description: "31 frontier AI models scored across 8 dimensions. Side-by-side comparison and dynamic ranking. Bilingual EN/中文.",
    url: "https://arena.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "AI Model Arena · Compare & Rank Frontier Models",
    description: "31 frontier AI models scored on 8 dimensions — Claude, GPT-5, Gemini, DeepSeek, Grok, Llama and more.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#09090b" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  );
}
