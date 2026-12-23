const STEPS = [
  {
    n: "01",
    title: "Text or call for a quote",
    desc: "Ping us at (417) 247-0493 with a couple photos and your zip code. We reply the same day with a firm estimate — no pressure, no gimmicks.",
    icon: "ri-chat-smile-2-line",
  },
  {
    n: "02",
    title: "We schedule around your day",
    desc: "Pick a window that works for you. Residential visits average 90 minutes; commercial jobs can be done overnight or before you open.",
    icon: "ri-calendar-check-line",
  },
  {
    n: "03",
    title: "Arrive, protect, clean",
    desc: "We shoe-cover, cover landscaping, and use the right chemistry for your surface. You get texts when we're on the way and when we're done.",
    icon: "ri-shield-star-line",
  },
  {
    n: "04",
    title: "Walk-through & pay in-app",
    desc: "We walk every window and every square foot together. Pay by tap, card or cash — receipt in your inbox before we pull away.",
    icon: "ri-hand-heart-line",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative bg-primary-950 text-background-50 py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,oklch(var(--secondary-500)/0.16),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,oklch(var(--accent-500)/0.14),transparent_55%)]" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-3 text-xs tracking-[0.24em] uppercase text-accent-300 font-semibold">
              <span className="w-8 h-px bg-accent-400" />
              How It Works
            </div>
            <h2 className="mt-6 font-heading text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight text-background-50">
              A stress-free wash —{" "}
              <span className="italic text-accent-300">start to finish.</span>
            </h2>
          </div>
          <p className="lg:col-span-4 text-background-100/80 text-base md:text-lg leading-relaxed">
            You'll never wonder where the truck is or what's happening at your
            home. We text every step, from booking to the final walk-through.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="relative bg-primary-900/60 backdrop-blur border border-primary-800/70 rounded-3xl p-7 h-full flex flex-col"
            >
              <div className="flex items-start justify-between">
                <div className="font-heading text-5xl md:text-6xl font-semibold text-accent-400/90 leading-none">
                  {s.n}
                </div>
                <div className="w-11 h-11 rounded-full bg-background-50/8 border border-background-50/20 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center text-accent-300">
                    <i className={`${s.icon} text-[19px]`} />
                  </span>
                </div>
              </div>
              <h4 className="mt-8 font-heading text-xl md:text-2xl font-semibold text-background-50 leading-tight">
                <a href="#quote" className="hover:text-accent-200 cursor-pointer">
                  {s.title}
                </a>
              </h4>
              <p className="mt-3 text-background-100/80 text-sm leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-center gap-6 md:gap-8 justify-between bg-background-50/6 backdrop-blur border border-background-50/15 rounded-3xl p-8 md:p-10">
          <div>
            <div className="font-heading text-2xl md:text-3xl font-semibold text-background-50 leading-tight">
              Ready when you are. Free quotes, always open.
            </div>
            <div className="text-background-100/80 text-sm mt-2">
              Text photos to (417) 247-0493 for the fastest turnaround.
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-foreground-950 font-semibold text-sm px-6 py-3 rounded-full whitespace-nowrap cursor-pointer"
            >
              Get my free quote
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-arrow-right-line text-[14px]" />
              </span>
            </a>
            <a
              href="tel:+14172470493"
              className="inline-flex items-center justify-center gap-2 border border-background-50/40 text-background-50 hover:bg-background-50/10 font-semibold text-sm px-6 py-3 rounded-full whitespace-nowrap cursor-pointer"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-phone-fill text-[14px]" />
              </span>
              Call now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}