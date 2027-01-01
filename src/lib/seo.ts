import type { Metadata } from "next";
import { MARKETING_URL } from "@/lib/links";

/**
 * Single source of truth for the landing's brand and search metadata.
 *
 * Google's site-name system cross-checks several signals on the home page: the
 * `WebSite` JSON-LD `name`, `og:site_name`, the leading brand in `<title>`, the
 * web manifest `name`, and visible page text. When those drift apart (or only
 * some of them exist) Google falls back to the bare hostname — `bashgino.ir` —
 * in search results. Every signal therefore reads from this file so a copy edit
 * can never desynchronise them again.
 *
 * `url` values are absolute and end with `/`: Google's site-name documentation
 * requires `url` to be the canonical home page (`https://example.com/`), not the
 * origin without a slash.
 */

/** Persian brand name — the preferred site name in Google Search. */
export const SITE_NAME = "باشگینو";

/** Latin spelling, offered to Google as `alternateName`. */
export const SITE_NAME_ALT = "Bashgino";

/** Short positioning line reused in the brand image alt text. */
export const SITE_TAGLINE = "فضای کاری مربی و باشگاه";

/**
 * Public origin of the landing. `NEXT_PUBLIC_MARKETING_URL` is baked in at
 * build time; the apex is the fallback for local/preview builds, which stay
 * `noindex` (see `layout.tsx`).
 */
export const SITE_ORIGIN = (MARKETING_URL ?? "https://bashgino.ir").replace(/\/+$/, "");

/** Canonical home page — absolute, with the trailing slash Google expects. */
export const SITE_URL = `${SITE_ORIGIN}/`;

// Persian SERP target: 50-60 characters (actual: 54).
export const SITE_TITLE = "باشگینو | مدیریت تمرین و شاگرد برای مربیان و باشگاه‌ها";

// Persian SERP target: 130-155 characters (actual: 152).
export const SITE_DESCRIPTION =
  "برنامه تمرینی بساز، راهنمای هر حرکت را به شاگردت بده و پیشرفتش را ببین. باشگینو فضای کاری مربیان و باشگاه‌ها برای طراحی تمرین و پیگیری پیشرفت شاگرد است.";

/**
 * Dedicated 1200x630 brand card (logo + wordmark + positioning line).
 * It is the single image offered to Open Graph, Twitter, and Google's
 * `primaryImageOfPage`, so the search preview never falls back to one of the
 * in-product screenshots further down the page.
 */
export const BRAND_IMAGE_PATH = "/og.png";
export const BRAND_IMAGE_URL = `${SITE_ORIGIN}${BRAND_IMAGE_PATH}`;
export const BRAND_IMAGE_WIDTH = 1200;
export const BRAND_IMAGE_HEIGHT = 630;
export const BRAND_IMAGE_ALT = `${SITE_NAME}؛ ${SITE_TAGLINE} برای ساخت برنامه تمرینی و پیگیری شاگرد`;

/** Brand logo used by `Organization.logo` and `og:logo`. */
export const BRAND_LOGO_PATH = "/icons/icon-512.png";
export const BRAND_LOGO_URL = `${SITE_ORIGIN}${BRAND_LOGO_PATH}`;

/**
 * Metadata for secondary legal pages.
 *
 * The root layout declares the homepage canonical. Without an explicit
 * override, `/privacy/` and `/terms/` would inherit it and tell search engines
 * they are duplicates of `/`, so every non-home page must set its own canonical
 * and Open Graph URL.
 */
export function legalPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: `/${string}/`;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "fa_IR",
      title,
      description,
      url: path,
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
      title,
      description,
      images: [{ url: BRAND_IMAGE_PATH, alt: BRAND_IMAGE_ALT }],
    },
  };
}
