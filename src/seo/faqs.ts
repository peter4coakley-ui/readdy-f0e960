import { FAQS as FAQ_PAGE_ITEMS } from "@/pages/faq/page";
import { FAQS as OZARK_PAGE_ITEMS } from "@/pages/ozark-mo/page";
import { COMMERCIAL_FAQS as COMMERCIAL_PAGE_ITEMS } from "@/pages/commercial-window-cleaning-springfield-mo/page";

export type FaqItem = { q: string; a: string };

export const FAQ_ITEMS: FaqItem[] = FAQ_PAGE_ITEMS;

export const OZARK_FAQS: FaqItem[] = OZARK_PAGE_ITEMS;

export const COMMERCIAL_FAQS: FaqItem[] = COMMERCIAL_PAGE_ITEMS;