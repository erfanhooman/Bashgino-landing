import {
  BRAND_IMAGE_ALT,
  BRAND_IMAGE_HEIGHT,
  BRAND_IMAGE_URL,
  BRAND_IMAGE_WIDTH,
  BRAND_LOGO_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_NAME_ALT,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/seo";
import { FAQ_ITEMS } from "@/lib/faq";

/**
 * Technical SEO JSON-LD Structured Data.
 *
 * Two blocks, because they belong to different scopes:
 *  - `JsonLd` (default) — Organization + WebSite. Rendered in the root layout,
 *    so it ships on every page. `WebSite.name` / `alternateName` is the site
 *    name preference Google Search reads for the whole host.
 *  - `HomeJsonLd` — WebPage + SoftwareApplication + FAQPage. Rendered by the
 *    home page only: Google requires FAQ markup to describe content that is
 *    actually on the page, and `primaryImageOfPage` is a home-page signal.
 *
 * Every URL is absolute and derived from the canonical home page (trailing
 * slash included), matching `<link rel="canonical">` exactly.
 *
 * Security note: Data structure is fully static and safely serialized via
 * JSON.stringify without external/user input.
 */

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}#organization`,
        name: SITE_NAME,
        alternateName: SITE_NAME_ALT,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}#logo`,
          url: BRAND_LOGO_URL,
          contentUrl: BRAND_LOGO_URL,
          width: 512,
          height: 512,
          caption: SITE_NAME,
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+98-21-56076451",
          contactType: "customer service",
          areaServed: "IR",
          availableLanguage: ["Persian", "fa"],
        },
        email: "support@bashgino.ir",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        // Canonical home page of the domain, with the trailing slash Google's
        // site-name documentation asks for. Without it Google can keep showing
        // the bare hostname instead of the brand name.
        url: SITE_URL,
        name: SITE_NAME,
        // Google reads `alternateName` for site names too; the Latin spelling
        // covers queries that mix scripts without duplicating the primary name.
        alternateName: [SITE_NAME_ALT],
        description: SITE_DESCRIPTION,
        inLanguage: "fa-IR",
        publisher: {
          "@id": `${SITE_URL}#organization`,
        },
      },
    ],
  };

  return <JsonLdScript data={data} />;
}

export function HomeJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}#webpage`,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}#website` },
        about: { "@id": `${SITE_URL}#software` },
        inLanguage: "fa-IR",
        // The documented way to state a preferred preview image. Google's own
        // selection stays automated, but this gives it the brand card instead
        // of whichever in-product screenshot happens to be largest on the page.
        primaryImageOfPage: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}#primaryimage`,
          url: BRAND_IMAGE_URL,
          contentUrl: BRAND_IMAGE_URL,
          width: BRAND_IMAGE_WIDTH,
          height: BRAND_IMAGE_HEIGHT,
          caption: BRAND_IMAGE_ALT,
        },
        image: { "@id": `${SITE_URL}#primaryimage` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}#software`,
        name: SITE_NAME,
        url: SITE_URL,
        operatingSystem: "Web, iOS, Android (PWA)",
        applicationCategory: "HealthAndFitnessApplication",
        description: SITE_DESCRIPTION,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "IRR",
          description: "۳۰ روز رایگان تا ۳ کاربر",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}#faq`,
        isPartOf: { "@id": `${SITE_URL}#webpage` },
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return <JsonLdScript data={data} />;
}
