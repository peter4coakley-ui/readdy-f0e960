import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { buildSchema } from "@/seo/schema";

const SCRIPT_ID = "seo-structured-data";

export default function StructuredData() {
  const { pathname } = useLocation();

  useEffect(() => {
    const existing = document.getElementById(SCRIPT_ID);
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }

    const nodes = buildSchema(pathname);
    if (!nodes.length) return;

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = SCRIPT_ID;
    script.text = JSON.stringify(
      nodes.length === 1
        ? { "@context": "https://schema.org", ...nodes[0] }
        : { "@context": "https://schema.org", "@graph": nodes },
    );
    document.head.appendChild(script);

    return () => {
      const current = document.getElementById(SCRIPT_ID);
      if (current && current.parentNode) {
        current.parentNode.removeChild(current);
      }
    };
  }, [pathname]);

  return null;
}