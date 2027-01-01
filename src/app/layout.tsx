import type { Metadata, Viewport } from "next";
import { APP_URL, MARKETING_URL } from "@/lib/links";
import {
  BRAND_IMAGE_ALT,
  BRAND_IMAGE_HEIGHT,
  BRAND_IMAGE_PATH,
  BRAND_IMAGE_WIDTH,
  BRAND_LOGO_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
} from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "باشگینو",
    "مدیریت باشگاه",
    "برنامه تمرینی",
    "مربیگری آنلاین",
    "طراحی تمرین بدنسازی",
    "پیگیری شاگرد",
    "PWA ورزشی",
  ],
  metadataBase: MARKETING_URL ? new URL(MARKETING_URL) : undefined,
  alternates: MARKETING_URL ? { canonical: "/" } : undefined,
  // Explicit, sized icon set: Google Search only shows a favicon once it has
  // crawled a square icon it trusts (>=48x48), and browsers pick the best match
  // from these declarations. /favicon.ico stays as the legacy fallback. SVG is
  // declared for browsers only — Google Search does not accept image/svg+xml,
  // which is why the PNG/ICO entries must stay in this list.
  icons: {
    icon: [
      // Google Search supports ICO/PNG/JPEG but not SVG, and it reads the
      // first icon it can use — so the supported, sized files lead and the SVG
      // stays for browsers only.
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/icons/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
  // Google reads the manifest `name`/`short_name` as an additional site-name
  // signal, alongside the WebSite JSON-LD and og:site_name.
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "fa_IR",
    url: MARKETING_URL ? "/" : undefined,
    images: [
      {
        url: BRAND_IMAGE_PATH,
        width: BRAND_IMAGE_WIDTH,
        height: BRAND_IMAGE_HEIGHT,
        type: "image/png",
        alt: BRAND_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: BRAND_IMAGE_PATH, alt: BRAND_IMAGE_ALT }],
  },
  // `max-image-preview:large` is what allows Google to show a full-size image
  // preview (the search-result thumbnail) instead of a small one. Without it
  // the preferred-image hints below are capped at a thumbnail.
  robots: MARKETING_URL
    ? {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      }
    : { index: false, follow: false },
  category: "productivity",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#B91C1C",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV !== "production" && !APP_URL) {
    console.warn(
      "[landing] NEXT_PUBLIC_APP_URL is not set — CTA links into the app are disabled. " +
        "Copy .env.example to .env.local and set it."
    );
  }

  if (process.env.NODE_ENV === "production" && !MARKETING_URL) {
    console.warn(
      "[landing] NEXT_PUBLIC_MARKETING_URL is empty — canonical and Open Graph URLs are omitted " +
        "and robots is noindex. Set it to the public landing origin (https://bashgino.ir) before release."
    );
  }

  return (
    <html lang="fa" dir="rtl">
      <head>
        <JsonLd />
        {/* Open Graph structured property (ogp.me/#structured): the brand logo,
            separate from the 1200x630 og:image card. */}
        <meta property="og:logo" content={BRAND_LOGO_URL} />
      </head>
      <body className="min-h-dvh bg-app font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
