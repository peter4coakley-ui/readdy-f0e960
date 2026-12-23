import { absoluteUrl, BUSINESS, DEFAULT_OG_IMAGE } from "@/seo/business";
import { ARTICLE_BY_PATH } from "@/seo/articles";
import { FAQ_ITEMS, OZARK_FAQS, COMMERCIAL_FAQS } from "@/seo/faqs";
import { normalizePath } from "@/seo/routes";

type SchemaNode = Record<string, unknown>;

const BUSINESS_ID = `${absoluteUrl("/")}#business`;

function postalAddress() {
  return {
    "@type": "PostalAddress",
    addressLocality: BUSINESS.address.locality,
    addressRegion: BUSINESS.address.region,
    addressCountry: BUSINESS.address.country,
  };
}

function organizationRef() {
  return {
    "@type": "Organization",
    "@id": BUSINESS_ID,
    name: BUSINESS.name,
    url: absoluteUrl("/"),
  };
}

function localBusinessNode(): SchemaNode {
  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: BUSINESS.name,
    alternateName: BUSINESS.alternateName,
    url: absoluteUrl("/"),
    image: DEFAULT_OG_IMAGE,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    description: BUSINESS.description,
    address: postalAddress(),
    areaServed: BUSINESS.areaServed.map((city) => ({
      "@type": "City",
      name: city,
    })),
    knowsAbout: [...BUSINESS.services],
  };
}

function websiteNode(): SchemaNode {
  return {
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}#website`,
    url: absoluteUrl("/"),
    name: BUSINESS.siteName,
    description: BUSINESS.description,
    inLanguage: "en-US",
    publisher: { "@id": BUSINESS_ID },
  };
}

function homeServiceNodes(): SchemaNode[] {
  const services = [
    {
      name: "Window Cleaning",
      description:
        "Residential and commercial window cleaning with pure-water systems and squeegees, including frames, sills, screens and track vacuuming, inside and out.",
    },
    {
      name: "Exterior Washing",
      description:
        "Soft-wash house washing plus concrete, driveway, deck, patio and fence cleaning — low pressure where surfaces need it and hot water for red clay.",
    },
    {
      name: "Holiday Lighting",
      description:
        "Custom seasonal lighting installations clipped to the roofline, with timers, weatherproof connections and January take-down included.",
    },
  ];

  return services.map((service, index) => ({
    "@type": "Service",
    "@id": `${absoluteUrl("/")}#service-${index + 1}`,
    name: service.name,
    description: service.description,
    serviceType: service.name,
    provider: { "@id": BUSINESS_ID },
    areaServed: BUSINESS.areaServed.map((city) => ({
      "@type": "City",
      name: city,
    })),
  }));
}

function faqPageNode(
  items: { q: string; a: string }[],
  path: string,
): SchemaNode {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    url: absoluteUrl(path),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

function ozarkServiceNode(): SchemaNode {
  return {
    "@type": "Service",
    name: "Window Cleaning & Pressure Washing in Ozark, MO",
    serviceType: "Window cleaning, pressure washing and exterior cleaning",
    description:
      "Henry's Window Cleaning & Pressure Washing provides streak-free window cleaning, soft-wash house washing, deck restoration, commercial pressure washing and Christmas light installation to Ozark, MO and the greater Ozarks.",
    url: absoluteUrl("/ozark-mo"),
    areaServed: {
      "@type": "City",
      name: "Ozark, Missouri",
    },
    provider: {
      "@type": "LocalBusiness",
      "@id": BUSINESS_ID,
      name: BUSINESS.name,
      url: absoluteUrl("/"),
      telephone: BUSINESS.telephone,
      address: postalAddress(),
    },
  };
}

function commercialServiceNode(): SchemaNode {
  const path = "/commercial-window-cleaning-springfield-mo";
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name: "Commercial Window Cleaning",
    serviceType: "Commercial window cleaning",
    description:
      "Commercial window cleaning for retail storefronts, bank branches, hotels, offices and large glass facades — interior and exterior glass, frames, sills, screens and track vacuuming, hand-cleaned with pure-water systems and squeegees across Springfield, Missouri and the surrounding Ozarks.",
    url: absoluteUrl(path),
    areaServed: {
      "@type": "City",
      name: "Springfield, Missouri",
    },
    provider: {
      "@type": "LocalBusiness",
      "@id": BUSINESS_ID,
      name: BUSINESS.name,
      url: absoluteUrl("/"),
      telephone: BUSINESS.telephone,
      email: BUSINESS.email,
      address: postalAddress(),
    },
  };
}

function blogIndexNode(): SchemaNode {
  return {
    "@type": "Blog",
    "@id": `${absoluteUrl("/blog")}#blog`,
    url: absoluteUrl("/blog"),
    name: "The Journal — Henry's Window Cleaning & Pressure Washing",
    description:
      "Field notes on window care, exterior washing, concrete cleaning and holiday lighting across Springfield, Ozark, Nixa and the Ozarks.",
    inLanguage: "en-US",
    publisher: organizationRef(),
  };
}

function blogPostingNode(path: string): SchemaNode | null {
  const article = ARTICLE_BY_PATH[path];
  if (!article) return null;
  const url = absoluteUrl(path);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: article.headline,
    description: article.description,
    image: DEFAULT_OG_IMAGE,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: organizationRef(),
    publisher: organizationRef(),
    inLanguage: "en-US",
  };
}

export function buildSchema(pathname: string): SchemaNode[] {
  const path = normalizePath(pathname);

  if (path === "/") {
    return [localBusinessNode(), websiteNode(), ...homeServiceNodes()];
  }

  if (path === "/ozark-mo") {
    return [
      ozarkServiceNode(),
      faqPageNode(OZARK_FAQS, "/ozark-mo"),
    ];
  }

  if (path === "/faq") {
    return [faqPageNode(FAQ_ITEMS, "/faq")];
  }

  if (path === "/commercial-window-cleaning-springfield-mo") {
    return [
      localBusinessNode(),
      commercialServiceNode(),
      faqPageNode(COMMERCIAL_FAQS, "/commercial-window-cleaning-springfield-mo"),
    ];
  }

  if (path === "/blog") {
    return [blogIndexNode()];
  }

  const articleNode = blogPostingNode(path);
  if (articleNode) return [articleNode];

  return [];
}