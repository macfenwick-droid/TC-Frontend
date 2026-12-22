import { siteConfig } from "@/config/site";
import type { Faq } from "@/content/faqs";

/** Renders schema.org data as a JSON-LD script. `<` is escaped so the payload can't close the tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Stable ids so other schema (Service, AboutPage, WebSite) can point at the one Organization. */
const organizationId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;

const absolute = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;

export function organizationJsonLd() {
  const { url, name, logo, shareImage, description, contact, trustpilot, social } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name,
    url,
    logo: `${url}${logo}`,
    image: `${url}${shareImage}`,
    description,
    email: contact.generalEmail,
    telephone: "+1-253-213-0319",
    address: { "@type": "PostalAddress", addressLocality: "Seattle", addressRegion: "WA", addressCountry: "US" },
    // Live support hours, as on /contact and the FAQ (9am – 9pm PT, every day).
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: "+1-253-213-0319",
      email: contact.generalEmail,
      areaServed: "US",
      availableLanguage: "English",
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "09:00",
        closes: "21:00",
      },
    },
    // Official profiles: tells Google these accounts and the site are the same company (brand search).
    sameAs: [...Object.values(social), trustpilot.url],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: { "@id": organizationId },
  };
}

/** The ticket-buying service a page offers. */
export function serviceJsonLd({ name, serviceType, description, path }: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: absolute(path),
    provider: { "@id": organizationId },
    areaServed: { "@type": "Country", name: "United States" },
  };
}

/** Home › [parent ›] page breadcrumb for an inner page. */
export function breadcrumbJsonLd(name: string, path: string, parent?: { name: string; path: string }) {
  const trail = [{ name: "Home", path: "/" }, ...(parent ? [parent] : []), { name, path }];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absolute(c.path) })),
  };
}

export function aboutPageJsonLd(path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: absolute(path),
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
  };
}

export function faqPageJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
