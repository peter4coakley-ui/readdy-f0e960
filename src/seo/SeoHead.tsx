import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getRouteSeo, normalizePath } from "@/seo/routes";
import {
  BUSINESS,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  absoluteUrl,
} from "@/seo/business";

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  if (typeof document === "undefined") return;
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  if (typeof document === "undefined") return;
  let element = document.head.querySelector<HTMLLinkElement>(
    `link[rel="${rel}"]`,
  );
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getRouteSeo(pathname);
    const canonical = absoluteUrl(normalizePath(pathname));

    document.title = seo.title;

    upsertMeta("name", "description", seo.description);
    upsertMeta("name", "keywords", seo.keywords);
    upsertMeta(
      "name",
      "robots",
      seo.indexable ? "index, follow" : "noindex, nofollow",
    );

    upsertLink("canonical", canonical);

    upsertMeta("property", "og:title", seo.ogTitle);
    upsertMeta("property", "og:description", seo.ogDescription);
    upsertMeta("property", "og:type", seo.ogType);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:site_name", BUSINESS.siteName);
    upsertMeta("property", "og:locale", "en_US");
    upsertMeta("property", "og:image", seo.ogImage);
    upsertMeta("property", "og:image:alt", seo.ogImageAlt);
    upsertMeta("property", "og:image:width", OG_IMAGE_WIDTH);
    upsertMeta("property", "og:image:height", OG_IMAGE_HEIGHT);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", seo.ogTitle);
    upsertMeta("name", "twitter:description", seo.ogDescription);
    upsertMeta("name", "twitter:image", seo.ogImage);
    upsertMeta("name", "twitter:image:alt", seo.ogImageAlt);

    if (!seo.indexable) {
      upsertMeta("name", "googlebot", "noindex, nofollow");
    } else {
      upsertMeta("name", "googlebot", "index, follow");
    }
  }, [pathname]);

  return null;
}

export { absoluteUrl };