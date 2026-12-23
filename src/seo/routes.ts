import { ARTICLES, ARTICLE_BY_PATH } from "@/seo/articles";
import {
  DEFAULT_OG_DESCRIPTION,
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_TITLE,
} from "@/seo/business";

export type RouteSeo = {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageAlt: string;
  ogType: "website" | "article";
  indexable: boolean;
  inSitemap: boolean;
  lastmod?: string;
};

const LEGAL_KEYWORDS =
  "Henry's Window Cleaning LLC, privacy policy, terms of service, cookie policy, Ozark Missouri";

const HOME_SEO: RouteSeo = {
  path: "/",
  title: "Window Cleaning & Pressure Washing | Springfield, MO",
  description:
    "Henry's Window Cleaning & Pressure Washing handles windows, siding, concrete and holiday lighting across Springfield, Ozark and Nixa, MO. Free estimates.",
  keywords:
    "christmas light installation Springfield MO, holiday lighting Springfield Missouri, window cleaning Springfield MO, pressure washing Springfield Missouri, Henry's Window Cleaning",
  ogTitle: DEFAULT_OG_TITLE,
  ogDescription: DEFAULT_OG_DESCRIPTION,
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: DEFAULT_OG_IMAGE_ALT,
  ogType: "website",
  indexable: true,
  inSitemap: true,
};

const STATIC_SEO: RouteSeo[] = [
  {
    path: "/ozark-mo",
    title: "Window Cleaning & Pressure Washing in Ozark, MO | Henry's",
    description:
      "Henry's Window Cleaning & Pressure Washing serves Ozark, MO with streak-free window cleaning, soft-wash house washing, deck restoration, commercial pressure washing & Christmas lights. Call (417) 247-0493.",
    keywords:
      "window cleaning Ozark MO, pressure washing Ozark Missouri, soft wash house washing Ozark, deck restoration Ozark MO, christmas light installation Ozark",
    ogTitle: "Window Cleaning & Pressure Washing in Ozark, MO",
    ogDescription:
      "Locally owned in Ozark, Missouri — streak-free windows, soft-wash house washing, deck restoration and Christmas lighting across the greater Ozarks.",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Window cleaning and pressure washing services in Ozark, Missouri",
    ogType: "website",
    indexable: true,
    inSitemap: true,
  },
  {
    path: "/faq",
    title:
      "Window Cleaning & Pressure Washing FAQs | Henry's Window Cleaning — Springfield, MO",
    description:
      "Answers to common window cleaning and pressure washing questions from Henry's Window Cleaning & Pressure Washing in Springfield, MO. Serving Springfield, Ozark, Nixa and the Ozarks.",
    keywords:
      "window cleaning FAQ Springfield MO, pressure washing questions, soft washing FAQ, window cleaning cost Springfield Missouri",
    ogTitle: "Window Cleaning & Pressure Washing FAQs — Springfield, MO",
    ogDescription:
      "Straight answers on pricing, scheduling, soft washing and window care from Henry's crew in Springfield and Ozark, Missouri.",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Frequently asked questions about window cleaning and pressure washing",
    ogType: "website",
    indexable: true,
    inSitemap: true,
  },
  {
    path: "/blog",
    title: "Journal | Henry's Window Cleaning & Pressure Washing — Springfield, MO",
    description:
      "Field notes from Henry's crew on window care, exterior washing, concrete cleaning and holiday lighting across Springfield, Ozark, Nixa and the Ozarks.",
    keywords:
      "window cleaning blog Springfield MO, pressure washing guides, exterior cleaning tips Ozarks, holiday lighting guide Springfield",
    ogTitle: "The Journal | Henry's Window Cleaning & Pressure Washing",
    ogDescription:
      "Straight answers on window care, exterior washing, concrete and holiday lighting — written by the crew doing the work in the 417.",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Henry's Window Cleaning journal of exterior care guides",
    ogType: "website",
    indexable: true,
    inSitemap: true,
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | Henry's Window Cleaning — Springfield, MO",
    description:
      "How Henry's Window Cleaning LLC collects, uses and protects the information you share through our quote form, phone and email in Ozark, Missouri.",
    keywords: LEGAL_KEYWORDS,
    ogTitle: "Privacy Policy | Henry's Window Cleaning LLC",
    ogDescription:
      "What information Henry's Window Cleaning LLC collects, why we collect it, and the choices you have.",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Henry's Window Cleaning LLC privacy policy",
    ogType: "website",
    indexable: true,
    inSitemap: true,
    lastmod: "2026-11-13",
  },
  {
    path: "/terms-of-service",
    title: "Terms of Service | Henry's Window Cleaning — Springfield, MO",
    description:
      "The terms that apply to quotes, scheduling, exterior cleaning and holiday lighting work performed by Henry's Window Cleaning LLC in Ozark, Missouri.",
    keywords: LEGAL_KEYWORDS,
    ogTitle: "Terms of Service | Henry's Window Cleaning LLC",
    ogDescription:
      "The terms covering estimates, scheduling, weather delays and the work we perform in and around Springfield, Missouri.",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Henry's Window Cleaning LLC terms of service",
    ogType: "website",
    indexable: true,
    inSitemap: true,
    lastmod: "2026-11-13",
  },
  {
    path: "/cookie-policy",
    title: "Cookie Policy | Henry's Window Cleaning — Springfield, MO",
    description:
      "What this website stores in your browser, why, and how to clear it. Henry's Window Cleaning LLC, Ozark, Missouri.",
    keywords: LEGAL_KEYWORDS,
    ogTitle: "Cookie Policy | Henry's Window Cleaning LLC",
    ogDescription:
      "A short, plain explanation of what this website stores in your browser and what it deliberately does not do.",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Henry's Window Cleaning LLC cookie policy",
    ogType: "website",
    indexable: true,
    inSitemap: true,
    lastmod: "2026-11-13",
  },
  {
    path: "/commercial-window-cleaning-springfield-mo",
    title: "Commercial Window Cleaning Springfield MO | Henry's",
    description:
      "Storefront, bank and hotel glass cleaned inside and out by Henry's window cleaning crew - fully insured, locally owned in Ozark, MO. Free estimates.",
    keywords:
      "commercial window cleaning Springfield MO, storefront window cleaning Springfield, bank and hotel glass cleaning Ozark MO, commercial glass cleaning 417",
    ogTitle: "Commercial Window Cleaning in Springfield, MO",
    ogDescription:
      "Storefronts, bank branches, hotels, offices and large glass facades cleaned inside and out across Springfield, Ozark and the greater Ozarks.",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Commercial window cleaning services in Springfield, Missouri",
    ogType: "website",
    indexable: true,
    inSitemap: true,
  },
];

const ARTICLE_SEO: RouteSeo[] = ARTICLES.map((article) => ({
  path: article.path,
  title: article.title,
  description: article.description,
  keywords: article.keywords,
  ogTitle: article.headline,
  ogDescription: article.description,
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: DEFAULT_OG_IMAGE_ALT,
  ogType: "article" as const,
  indexable: true,
  inSitemap: true,
  lastmod: article.dateModified,
}));

export const ROUTE_SEO: RouteSeo[] = [HOME_SEO, ...STATIC_SEO, ...ARTICLE_SEO];

export const ROUTE_SEO_BY_PATH: Record<string, RouteSeo> = ROUTE_SEO.reduce(
  (acc, entry) => {
    acc[entry.path] = entry;
    return acc;
  },
  {} as Record<string, RouteSeo>,
);

export const NOT_FOUND_SEO: RouteSeo = {
  path: "/404",
  title: "Page Not Found | Henry's Window Cleaning — Springfield, MO",
  description:
    "That page is not on this site. Head back to Henry's Window Cleaning & Pressure Washing for window cleaning, pressure washing and holiday lighting in the Ozarks.",
  keywords: "Henry's Window Cleaning, page not found",
  ogTitle: "Page Not Found | Henry's Window Cleaning",
  ogDescription:
    "That page is not on this site. Head back to the homepage for windows, pressure washing and holiday lighting in the Ozarks.",
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: DEFAULT_OG_IMAGE_ALT,
  ogType: "website",
  indexable: false,
  inSitemap: false,
};

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const clean = pathname.split("?")[0].split("#")[0];
  return clean.replace(/\/+$/, "") || "/";
}

export function getRouteSeo(pathname: string): RouteSeo {
  const path = normalizePath(pathname);
  return ROUTE_SEO_BY_PATH[path] || NOT_FOUND_SEO;
}

export const SITEMAP_ENTRIES = ROUTE_SEO.filter(
  (entry) => entry.indexable && entry.inSitemap,
);

export { ARTICLE_BY_PATH };