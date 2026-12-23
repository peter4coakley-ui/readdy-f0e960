import { useEffect, useState } from "react";
import { GALLERY_PROJECTS } from "@/mocks/images";

const FILTERS = [
  { key: "all", label: "All Projects" },
  { key: "lighting", label: "Holiday Lighting" },
  { key: "windows", label: "Window Cleaning" },
  { key: "commercial", label: "Commercial" },
  { key: "washing", label: "Exterior Washing" },
];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const projects =
    filter === "all"
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    if (openIndex === null) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex((i) => (i === null ? null : (i + 1) % projects.length));
      if (e.key === "ArrowLeft")
        setOpenIndex((i) => (i === null ? null : (i - 1 + projects.length) % projects.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, projects.length]);

  const active = openIndex === null ? null : projects[openIndex];

  return (
    <section id="gallery" className="bg-background-50 py-16 md:py-[90px] px-5 md:px-[7vw] scroll-mt-24">
      <span id="before-after" aria-hidden="true" />
      <div className="w-full">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-6 md:mb-7">
          <div>
            <div className="eyebrow">The portfolio</div>
            <h2 className="mt-3 font-heading text-[clamp(32px,5vw,66px)] leading-[1.07] tracking-[-0.025em] text-foreground-950">
              Our Work.
            </h2>
          </div>
          <p className="text-foreground-600 leading-[1.6] max-w-[400px] text-sm md:text-[15px]">
            Real projects, honestly photographed. Browse by service and tap any
            image to view it full size.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => {
                setFilter(f.key);
                setOpenIndex(null);
              }}
              className={`px-3.5 py-2.5 text-[12px] tracking-[0.1em] uppercase border transition-colors whitespace-nowrap cursor-pointer ${
                filter === f.key
                  ? "bg-accent-500 border-accent-500 text-primary-950"
                  : "border-background-400 text-foreground-700 hover:border-accent-500 hover:text-foreground-950"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
          {projects.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setOpenIndex(i)}
              className={`relative overflow-hidden bg-background-200 text-left cursor-zoom-in group ${
                i % 7 === 0
                  ? "sm:col-span-2 md:col-span-2 md:aspect-[16/9] aspect-[16/10]"
                  : "aspect-[4/3]"
              }`}
            >
              <img
                src={p.src}
                alt={p.alt}
                className="w-full h-full object-cover object-center transition-transform duration-[400ms] group-hover:scale-[1.04]"
              />
              <span className="absolute inset-x-0 bottom-0 px-4 md:px-[18px] pt-9 pb-4 md:pb-[18px] bg-[linear-gradient(transparent,rgba(0,0,0,0.78))] text-[12px] md:text-[13px] tracking-[0.06em] text-foreground-950">
                {p.caption}
              </span>
            </button>
          ))}
        </div>
      </div>

      {active ? (
        <div
          role="dialog"
          aria-label="Project photo"
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpenIndex(null);
          }}
        >
          <button
            type="button"
            aria-label="Close photo"
            onClick={() => setOpenIndex(null)}
            className="absolute top-4 right-4 md:top-5 md:right-5 w-11 h-11 flex items-center justify-center border border-foreground-600 text-foreground-950 hover:bg-foreground-950 hover:text-primary-950 transition-colors cursor-pointer"
          >
            <i className="ri-close-line text-[20px]" />
          </button>

          <button
            type="button"
            aria-label="Previous photo"
            onClick={() =>
              setOpenIndex((idx) => (idx === null ? null : (idx - 1 + projects.length) % projects.length))
            }
            className="absolute left-2 md:left-6 w-11 h-11 flex items-center justify-center text-foreground-950 hover:text-accent-500 cursor-pointer"
          >
            <i className="ri-arrow-left-s-line text-[28px]" />
          </button>

          <figure className="max-w-[1100px] w-full flex flex-col items-center">
            <img
              src={active.src}
              alt={active.alt}
              className="max-h-[78vh] w-auto max-w-full object-contain"
            />
            <figcaption className="mt-4 text-center">
              <div className="text-[10px] tracking-[0.22em] uppercase text-accent-500">
                {active.categoryLabel}
              </div>
              <div className="mt-2 text-sm text-foreground-800">{active.caption}</div>
            </figcaption>
          </figure>

          <button
            type="button"
            aria-label="Next photo"
            onClick={() => setOpenIndex((idx) => (idx === null ? null : (idx + 1) % projects.length))}
            className="absolute right-2 md:right-6 w-11 h-11 flex items-center justify-center text-foreground-950 hover:text-accent-500 cursor-pointer"
          >
            <i className="ri-arrow-right-s-line text-[28px]" />
          </button>
        </div>
      ) : null}
    </section>
  );
}