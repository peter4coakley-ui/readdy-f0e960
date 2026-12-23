import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/0356b7dc-285e-4c88-8f1b-9e7ba389b3ed_compressed_Screenshot-2026-08-01-at-7.38.04PM.webp";

const CAUSES = [
  {
    icon: "ri-drop-line",
    title: "The wrong cleaner",
    body:
      "Ammonia-heavy glass sprays, dish soap, and all-purpose kitchen cleaners leave a film behind. That film dries unevenly and reads as streaks the moment sun hits the glass.",
  },
  {
    icon: "ri-sun-line",
    title: "Cleaning in direct sun",
    body:
      "When glass is hot, your cleaning solution flashes dry before you can wipe it off. The residue cooks onto the pane, and no amount of buffing gets it fully clear.",
  },
  {
    icon: "ri-water-percent-line",
    title: "Dirty water and dirty rags",
    body:
      "A bucket or spray bottle full of grimy water just spreads dirt around. Reused towels hold grit and oils that smear more with every pass.",
  },
  {
    icon: "ri-file-paper-line",
    title: "Paper towels and lint",
    body:
      "Paper towels shed fibers and can't hold enough liquid to lift grime cleanly. They push dirt into the glass and leave a lint trail behind.",
  },
  {
    icon: "ri-contrast-drop-line",
    title: "Hard water and mineral spots",
    body:
      "Springfield and Ozarks water is mineral-heavy. When it dries on glass, it leaves calcium and lime deposits that streak — and over time, etch into the surface.",
  },
];

const STEPS = [
  {
    icon: "ri-sun-cloudy-line",
    title: "Work in the shade",
    body:
      "Clean early morning, late evening, or on a cloudy day. Never clean glass that's warm to the touch — cool glass is the single biggest factor in a streak-free finish.",
  },
  {
    icon: "ri-brush-2-line",
    title: "Dust and rinse first",
    body:
      "Brush or rinse away loose dirt, pollen, and cobwebs before you touch the glass. Wiping a dusty pane just grinds grit into the surface.",
  },
  {
    icon: "ri-drop-line",
    title: "Use the right solution",
    body:
      "A simple mix of a few drops of dish soap in clean water, or a dedicated professional glass cleaner, works far better than harsh sprays. Less product is more.",
  },
  {
    icon: "ri-layout-column-line",
    title: "Wipe in an S-pattern",
    body:
      "Use a microfiber cloth or a squeegee and pull in smooth, overlapping strokes. An S-pattern or top-to-bottom pull avoids the swirl marks that show up in sunlight.",
  },
  {
    icon: "ri-check-double-line",
    title: "Buff the edges dry",
    body:
      "Finish with a dry lint-free cloth around the frame and corners. The edges and sills are where water pools and dries into the streaks you notice most.",
  },
];

const PRO_SIGNS = [
  "Your windows have stubborn hard water spots that won't wipe off.",
  "The glass is old, etched, or has a cloudy haze that stays after cleaning.",
  "You have second-story windows, skylights, or hard-to-reach glass.",
  "You want an even, streak-free result across the whole house in one pass.",
  "You'd rather skip the ladders, the hose, and the risk entirely.",
];

const FAQS = [
  {
    q: "Why are my windows still streaky after I clean them?",
    a: "The most common culprits are cleaning in direct sun (the solution dries before you can wipe it), using the wrong cleaner or a dirty cloth, and leaving water to air-dry on the glass. Hard water spots can also look like streaks and won't come off with a normal wipe because the minerals have bonded to the glass. Fix the conditions — shade, the right solution, clean tools, and a dry buff — and most streaking disappears.",
  },
  {
    q: "Can I clean windows with just vinegar and water?",
    a: "Yes, a diluted mix of white vinegar and water can work well on lightly soiled glass and is a good DIY option. Just keep it mild, avoid letting it dry in the sun, and finish with a dry lint-free cloth. Vinegar won't remove heavy hard water or mineral etching, though — for those, it's time for a professional-grade process.",
  },
  {
    q: "How often should I have my windows professionally cleaned in Springfield MO?",
    a: "Most Springfield-area homes do well with a professional cleaning two to four times a year. Spring is key to clear the heavy Ozarks pollen, and a fall cleaning preps the glass for the holidays. Homes near busy roads, in tree-heavy shade, or with lots of glass may benefit from more frequent visits.",
  },
  {
    q: "Will a professional really get windows streak-free?",
    a: "That's the whole point of going pro. We use filtered pure-water systems and proper technique — no tap water minerals, no harsh sprays, no sun-baked residue. The result is a genuinely streak-free finish, including the frames and sills, that you can't easily match with a spray bottle and paper towels.",
  },
];

export default function BlogStreakyWindowsAfterCleaning() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-background-50 min-h-screen">
      <Navbar />
      <main>
        {/* Header */}
        <section className="relative bg-primary-950 text-background-50 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-24 -right-24 w-[560px] h-[560px] rounded-full bg-primary-700/40 blur-3xl" />
            <div className="absolute -bottom-32 -left-24 w-[520px] h-[520px] rounded-full bg-secondary-700/20 blur-3xl" />
          </div>

          <div className="relative w-full max-w-4xl mx-auto px-6 md:px-10 pt-36 pb-16 md:pt-44 md:pb-20">
            <nav className="flex items-center gap-2 text-xs text-background-100/70">
              <Link to="/" className="hover:text-background-50 cursor-pointer">
                Home
              </Link>
              <span className="w-3 h-3 flex items-center justify-center">
                <i className="ri-arrow-right-s-line text-[12px]" />
              </span>
              <Link to="/blog" className="hover:text-background-50 cursor-pointer">
                Blog
              </Link>
              <span className="w-3 h-3 flex items-center justify-center">
                <i className="ri-arrow-right-s-line text-[12px]" />
              </span>
              <span className="text-background-100/50">Streaky Windows</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-tools-line text-[13px]" />
              </span>
              How-To Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              Why Do Your Windows Look Streaky After Cleaning?
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-background-100/70">
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center text-accent-300">
                  <i className="ri-user-3-line text-[14px]" />
                </span>
                Henry's Window Cleaning
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center text-accent-300">
                  <i className="ri-calendar-line text-[14px]" />
                </span>
                Oct 6, 2026
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center text-accent-300">
                  <i className="ri-time-line text-[14px]" />
                </span>
                6 min read
              </span>
            </div>
          </div>
        </section>

        {/* Cover image */}
        <div className="w-full max-w-4xl mx-auto px-6 md:px-10 -mt-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-background-200">
            <img
              src={HERO_IMAGE}
              alt="Streak-free clean windows after professional cleaning in Springfield, MO"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            You spent an afternoon on the glass. You wiped, you buffed, you
            stepped back — and somehow, the moment the sun hits the windows,
            there they are again. Those faint streaks that make all that effort
            look worse than when you started. It's one of the most frustrating
            things homeowners deal with, and the fix usually isn't more elbow
            grease. It's the method.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            The most common causes of streaks
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Almost every streaky window comes down to one of a handful of
            mistakes. Fix these and the glass clears up fast:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CAUSES.map((r) => (
              <div key={r.title} className="p-6 rounded-2xl bg-background-50 border border-background-200/70">
                <span className="w-10 h-10 rounded-full bg-secondary-100 text-secondary-900 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className={`${r.icon} text-[18px]`} />
                  </span>
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground-950">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                  {r.body}
                </p>
              </div>
            ))}
          </div>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            A step-by-step method to clean windows streak-free
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            If you're doing it yourself, this sequence is what actually gets
            glass clear — start to finish:
          </p>
          <div className="mt-7 space-y-4">
            {STEPS.map((m) => (
              <div key={m.title} className="flex gap-4 p-5 rounded-2xl bg-background-50 border border-background-200/70">
                <span className="shrink-0 w-11 h-11 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className={`${m.icon} text-[20px]`} />
                  </span>
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground-950">
                    {m.title}
                  </h3>
                  <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                    {m.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why Springfield MO hard water makes streaks worse
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Around Springfield and the greater Ozarks, water carries a high
            mineral load — calcium and lime especially. Those minerals are why a
            "clean" window can still dry with faint white clouds or spots.
          </p>
          <div className="mt-7 rounded-2xl border border-accent-300/60 bg-accent-100/70 p-6">
            <div className="flex gap-4">
              <span className="shrink-0 w-10 h-10 rounded-full bg-accent-500 text-foreground-950 flex items-center justify-center">
                <span className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-alert-line text-[18px]" />
                </span>
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground-950">
                  Hard water spots are not just streaks
                </h3>
                <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                  Tap water left to air-dry on glass deposits minerals that bond
                  to the surface. At first they wipe away, but over time they{" "}
                  <strong>etch</strong> into the glass and no rag or spray will
                  remove them. That's why pros rinse with{" "}
                  <strong>filtered pure water</strong> — the minerals are
                  stripped out, so there's nothing left behind to streak or
                  spot.
                </p>
              </div>
            </div>
          </div>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            If your glass already shows etched hard water marks, take a look at
            our guide on{" "}
            <Link
              to="/blog/how-to-remove-hard-water-stains-from-windows"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              removing hard water stains from windows
            </Link>
            .
          </p>

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            When it's time to hire a professional
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            DIY gets you a long way on a mild, single-story job. But there's a
            point where the right tools and technique make all the difference:
          </p>
          <ul className="mt-6 space-y-3">
            {PRO_SIGNS.map((t) => (
              <li key={t} className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed">
                <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                  <i className="ri-checkbox-circle-line text-[20px]" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            A pro crew uses a pure-water system and matched squeegees — no tap
            water, no harsh sprays, no sun-baked residue — and gets every pane,
            frame, and sill evenly streak-free in a single visit. It's also far
            safer than balancing on a ladder with a hose.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Want to see everything we handle around the 417? Explore our{" "}
            <Link to="/#services" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              window cleaning and soft-wash services
            </Link>
            , browse the full range of{" "}
            <Link to="/blog" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              homeowner guides on the blog
            </Link>
            , or head straight to our{" "}
            <Link to="/#quote" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              free quote page
            </Link>{" "}
            when you're ready. We serve Springfield, Ozark, Nixa, and the
            surrounding Ozarks.
          </p>

          {/* FAQ */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Frequently asked questions
          </h2>
          <div className="mt-7 space-y-3">
            {FAQS.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "bg-background-50 border-primary-200"
                      : "bg-background-50 border-background-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="w-full flex items-start justify-between gap-5 text-left p-5 cursor-pointer"
                  >
                    <span className={`font-heading text-base md:text-lg font-semibold leading-snug ${isOpen ? "text-primary-800" : "text-foreground-950"}`}>
                      {item.q}
                    </span>
                    <span
                      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        isOpen
                          ? "bg-primary-600 text-background-50"
                          : "bg-background-100 text-foreground-700"
                      }`}
                    >
                      <span className="w-4 h-4 flex items-center justify-center">
                        <i className={`text-[16px] ${isOpen ? "ri-subtract-line" : "ri-add-line"}`} />
                      </span>
                    </span>
                  </button>
                  {isOpen ? (
                    <div className="px-5 pb-5 text-sm md:text-base text-foreground-700 leading-relaxed">
                      {item.a}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-14 rounded-3xl bg-primary-900 text-background-50 p-8 md:p-10">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold leading-tight tracking-tight">
              Ready for genuinely streak-free windows?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Get a free, honest on-site quote from Henry's Window Cleaning.
              We'll use a pure-water system for a clear, streak-free finish —
              no generic pricing, no pressure.
            </p>
            <Link
              to="/#quote"
              className="mt-6 inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-foreground-950 font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap cursor-pointer"
            >
              Get my free quote
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-arrow-right-line text-[14px]" />
              </span>
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}