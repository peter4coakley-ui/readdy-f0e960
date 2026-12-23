import { Link } from "react-router-dom";

const SERVICES = [
  {
    title: "Window Cleaning",
    desc: "Residential and commercial glass, hand-cleaned with pure-water systems and squeegees. Frames, sills, screens and track vacuuming are part of the job, inside and out.",
    to: "/#quote",
  },
  {
    title: "Exterior Washing",
    desc: "Soft-wash house washing, concrete and driveways, decks, patios and fences. Low pressure where the surface needs it, hot water where the red clay doesn't let go.",
    to: "/#quote",
  },
  {
    title: "Holiday Lighting",
    desc: "Custom seasonal installations clipped straight to the roofline, with timers, weatherproof connections and January take-down included.",
    to: "/#christmas-lights",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-background-100 py-16 md:py-[90px] px-5 md:px-[7vw] scroll-mt-24"
    >
      <div className="w-full">
        <div className="eyebrow">What we do</div>
        <h2 className="mt-3 font-heading text-[clamp(32px,5vw,66px)] leading-[1.07] tracking-[-0.025em] text-foreground-950">
          Elevated Property Care.
        </h2>

        <div className="mt-8 md:mt-11 grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {SERVICES.map((s) => (
            <Link
              key={s.title}
              to={s.to}
              className="group bg-background-200 p-7 md:px-7 md:py-9 flex flex-col min-h-[190px] md:min-h-[220px] cursor-pointer transition-colors hover:bg-background-300/70"
            >
              <h3 className="font-heading text-[26px] md:text-[28px] leading-[1.15] text-foreground-950">
                {s.title}
              </h3>
              <p className="mt-3 text-foreground-600 text-sm leading-[1.65]">
                {s.desc}
              </p>
              <span className="mt-auto pt-6 inline-flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase text-accent-500 group-hover:text-accent-300 transition-colors whitespace-nowrap">
                Request a quote
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line text-[13px]" />
                </span>
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-6 text-xs md:text-[13px] text-foreground-500 leading-relaxed max-w-[720px]">
          Bundles start at $189 for exterior window cleaning and $429 for a
          1,800 sq ft home with a driveway. Gutter face brightening comes with
          the house wash. Every estimate is free, given on-site or from a couple
          of photos, and honored for 30 days.
        </p>
      </div>
    </section>
  );
}