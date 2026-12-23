const RAW_SITE_URL = (import.meta.env.VITE_SITE_URL || "").trim();

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");

export function getSiteOrigin(): string {
  if (SITE_URL) return SITE_URL;
  if (typeof window !== "undefined" && window.location.origin) {
    return window.location.origin;
  }
  return "";
}

export function absoluteUrl(path: string): string {
  const origin = getSiteOrigin();
  if (!path || path === "/") return `${origin}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${normalized.replace(/\/+$/, "")}`;
}

export const BUSINESS = {
  name: "Henry's Window Cleaning LLC",
  alternateName: "Henry's Window Cleaning & Pressure Washing",
  siteName: "Henry's Window Cleaning & Pressure Washing",
  telephone: "+1-417-247-0493",
  email: "dylanhenry399@gmail.com",
  description:
    "Locally owned exterior cleaning and holiday lighting crew based in Ozark, Missouri, serving Springfield, Nixa, Republic, Battlefield, Willard and Rogersville with window cleaning, soft-wash house washing, pressure washing, deck restoration and Christmas light installation.",
  address: {
    locality: "Ozark",
    region: "MO",
    regionName: "Missouri",
    country: "US",
  },
  areaServed: [
    "Springfield, MO",
    "Ozark, MO",
    "Nixa, MO",
    "Republic, MO",
    "Battlefield, MO",
    "Willard, MO",
    "Rogersville, MO",
  ],
  services: [
    "Residential window cleaning",
    "Soft-wash house washing",
    "Pressure washing",
    "Deck restoration",
    "Commercial pressure washing",
    "Christmas light installation",
  ],
} as const;

export const DEFAULT_OG_IMAGE =
  "https://static.readdy.ai/image/633ccc535a6901131efc564705fde891/c2d0feeb6e907287c6aac1411e013279.jpeg?ogv=1b49noa";

export const OG_IMAGE_WIDTH = "1200";
export const OG_IMAGE_HEIGHT = "630";

export const DEFAULT_OG_TITLE =
  "Henry's Window Cleaning & Pressure Washing — Springfield, MO";

export const DEFAULT_OG_DESCRIPTION =
  "Streak-free window cleaning and gentle soft-wash pressure washing across Springfield, Ozark, Nixa and the greater Ozarks. Free quote today.";

export const DEFAULT_OG_IMAGE_ALT =
  "Henry's Window Cleaning & Pressure Washing — Springfield, MO";

export const FAVICON_URL =
  "https://static.readdy.ai/image/633ccc535a6901131efc564705fde891/e602f0b977a4a927f8024bb115535dc5.png";