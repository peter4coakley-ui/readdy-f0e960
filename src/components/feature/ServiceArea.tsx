const CITIES = [
  "Springfield",
  "Ozark",
  "Nixa",
  "Republic",
  "Battlefield",
  "Willard",
  "Rogersville",
  "Strafford",
  "Fair Grove",
  "Clever",
  "Billings",
  "Highlandville",
];

export default function ServiceArea() {
  return (
    <section id="area" className="bg-background-50 py-16 md:py-[90px] px-5 md:px-[7vw] scroll-mt-24">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-7">
          <div className="eyebrow">Service area</div>
          <h2 className="mt-3 font-heading text-[clamp(30px,4.6vw,58px)] leading-[1.08] tracking-[-0.025em] text-foreground-950">
            We show up all across the Ozarks.
          </h2>
          <p className="mt-5 text-foreground-600 text-[15px] md:text-base leading-[1.7] max-w-[520px]">
            Based in Ozark, Missouri with free travel within 25 miles.
            If you're in one of these towns, we're already in the neighborhood.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {CITIES.map((c) => (
              <span
                key={c}
                className="px-3.5 py-2 border border-background-300 text-[11px] tracking-[0.08em] text-foreground-700"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 lg:pl-10 lg:border-l lg:border-background-200">
          <div className="text-[10px] tracking-[0.24em] uppercase text-foreground-500">
            Direct line
          </div>
          <a
            href="tel:+14172470493"
            className="mt-2 block font-heading text-[clamp(26px,3.4vw,36px)] text-foreground-950 hover:text-accent-500 transition-colors whitespace-nowrap cursor-pointer"
          >
            (417) 247-0493
          </a>
          <div className="mt-5 space-y-2.5 text-[13px] md:text-sm text-foreground-600">
            <div className="flex items-baseline gap-3">
              <span className="text-[9px] tracking-[0.2em] uppercase text-foreground-500 w-20 shrink-0">
                Based
              </span>
              Ozark, Missouri
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-[9px] tracking-[0.2em] uppercase text-foreground-500 w-20 shrink-0">
                Hours
              </span>
              Always open · text-friendly
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-[9px] tracking-[0.2em] uppercase text-foreground-500 w-20 shrink-0">
                Email
              </span>
              <a
                href="mailto:dylanhenry399@gmail.com"
                className="hover:text-accent-500 break-all cursor-pointer"
              >
                dylanhenry399@gmail.com
              </a>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-[9px] tracking-[0.2em] uppercase text-foreground-500 w-20 shrink-0">
                Owner
              </span>
              Dylan Henry · locally owned
            </div>
          </div>
          <p className="mt-6 text-xs text-foreground-500 leading-relaxed">
            Family operated and fully insured. Estimates are free, given on-site
            or from a couple of photos, and honored for 30 days.
          </p>
        </div>
      </div>
    </section>
  );
}