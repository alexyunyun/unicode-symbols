import type { Metadata, Viewport } from "next";
import './globals.css';
import { ToastProvider } from '@/contexts/ToastContext';
import { ToastContainer } from '@/components/Toast';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

// 优先使用环境变量，其次使用 Vercel 动态域名，最后回退到本地开发端口
const siteUrl = (() => {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (envUrl) return envUrl;
  const vercel = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined;
  return vercel || "http://localhost:3004";
})();

export const metadata: Metadata = {
  title: {
    default: "SymbolKit",
    template: "%s · SymbolKit",
  },
  description:
    "Browse and copy Unicode symbols fast — 12+ formats, multilingual search, favorites, batch actions. | 快速查找与复制 Unicode 符号，支持多种复制格式、搜索与收藏。",
  keywords: [
    "Unicode",
    "Symbols",
    "Special Characters",
    "Text Symbols",
    "HTML Entities",
    "ASCII",
    "Emoji",
    "Copy",
    "Bulk Copy",
    "Favorites",
    "Multilingual Search",
    // 中文关键词
    "符号",
    "特殊字符",
    "文本符号",
    "HTML 实体",
    "批量复制",
    "收藏",
    "多语言搜索",
  ],
  authors: [{ name: "SymbolKit" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      zh: siteUrl,
      en: siteUrl,
      ja: siteUrl,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
  applicationName: "SymbolKit",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "SymbolKit",
    description:
      "Browse and copy Unicode symbols — 12+ formats, multilingual search, favorites. | 快速复制 Unicode 符号，支持多格式与收藏管理。",
    locale: "en_US",
    alternateLocale: ["zh_CN", "ja_JP"],
    images: [
      {
        url: "/icon.svg",
        width: 512,
        height: 512,
        alt: "SymbolKit Logo",
      },
    ],
    siteName: "SymbolKit",
  },
  twitter: {
    card: "summary",
    title: "SymbolKit",
    description:
      "Find and copy Unicode symbols fast — 12+ formats, search, favorites. | 快速复制 Unicode 符号，支持多格式与收藏。",
    images: ["/icon.svg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0EA5E9",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ToastProvider>
          {children}
          <ToastContainer />
          <Analytics />
          <SpeedInsights />
        </ToastProvider>
      </body>
    </html>
  );
}