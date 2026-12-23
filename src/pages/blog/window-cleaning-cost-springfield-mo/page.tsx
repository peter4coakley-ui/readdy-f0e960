import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/0356b7dc-285e-4c88-8f1b-9e7ba389b3ed_compressed_Screenshot-2026-08-01-at-7.38.04PM.webp";

const PRICE_ROWS = [
  { label: "Exterior only", range: "$5–$10 per pane", note: "most homes: $120–$250" },
  { label: "Interior only", range: "$6–$12 per pane", note: "most homes: $150–$300" },
  { label: "Interior + exterior", range: "$8–$16 per pane", note: "typical two-story: $250–$500" },
  { label: "Screens", range: "$2–$5 each", note: "when bundled with a clean" },
  { label: "Tracks, sills & frames", range: "$2–$4 per window", note: "deep-clean add-on" },
];

const FACTORS = [
  {
    title: "Number of windows",
    body: "More panes, more time. We count every sash, storm window and skylight.",
  },
  {
    title: "Stories & access",
    body: "Two-story homes and hard-to-reach panes need extension poles and safety gear, which adds a bit to the total.",
  },
  {
    title: "Screens & storm windows",
    body: "Removing, cleaning and re-hanging screens takes time, so it's priced separately or bundled.",
  },
  {
    title: "Tracks & sills",
    body: "Dirt collects in tracks fast in the Ozarks; deep-cleaning them is a worthwhile add-on.",
  },
  {
    title: "Hard water & mineral buildup",
    body: "Springfield's water leaves mineral haze and hard-water spots that need extra product and elbow grease.",
  },
  {
    title: "How often you clean",
    body: "Recurring customers pay less per visit because the buildup never gets a chance to set in.",
  },
];

const WHY_PRO = [
  {
    icon: "ri-shield-check-line",
    title: "Safety first",
    body: "Extension ladders, second-story panes and wet sills are a fall risk. We bring the right gear and the right insurance.",
  },
  {
    icon: "ri-tools-line",
    title: "Professional equipment",
    body: "We use pure-water systems and professional squeegees that lift grime without the cloudy film store sprays leave behind.",
  },
  {
    icon: "ri-sparkling-2-line",
    title: "Streak-free, guaranteed",
    body: "No drips, no smears, no haze. Every job is walked through before we pack up.",
  },
  {
    icon: "ri-drop-line",
    title: "Hard-water know-how",
    body: "The Ozarks' mineral-heavy water leaves spots that need special treatment — not just elbow grease.",
  },
];

const FAQS = [
  {
    q: "How much does it cost to clean windows in a 2-story home?",
    a: "A two-story home in Springfield typically runs $250–$500 for a full interior and exterior clean, depending on the number of windows and how easily we can reach the second story. We'll give you a firm number after a quick on-site look.",
  },
  {
    q: "Do you clean screens and tracks too?",
    a: "Yes. We remove, wash and re-hang screens, and deep-clean tracks and sills as part of most packages. If you want screens and tracks included, just mention it when you request your quote.",
  },
  {
    q: "How long does window cleaning take?",
    a: "A typical single-family home takes a few hours. Larger homes or a full interior-and-exterior package may take most of a day. We'll give you a time estimate alongside your quote.",
  },
  {
    q: "Are you insured?",
    a: "Yes — Henry's Window Cleaning LLC is fully insured in Missouri. You're covered on every job, and certificates are available on request.",
  },
];

export default function BlogWindowCleaningCost() {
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
              <span className="text-background-100/50">Window Cleaning Cost</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-price-tag-3-line text-[13px]" />
              </span>
              Pricing Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              Window Cleaning Cost in Springfield, MO:{" "}
              <span className="italic text-accent-300">What to Expect in 2026</span>
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-background-100/70">
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center text-accent-300">
                  <i className="ri-user-3-line text-[14px]" />
                </span>
                Henry's Window Cleaning & Pressure Washing
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center text-accent-300">
                  <i className="ri-calendar-line text-[14px]" />
                </span>
                Oct 13, 2026
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center text-accent-300">
                  <i className="ri-time-line text-[14px]" />
                </span>
                7 min read
              </span>
            </div>
          </div>
        </section>

        {/* Cover image */}
        <div className="w-full max-w-4xl mx-auto px-6 md:px-10 -mt-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-background-200">
            <img
              src={HERO_IMAGE}
              alt="Clean residential windows after a professional window cleaning in Springfield, MO"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            If you've been staring through streaky, pollen-dusted windows and
            wondering whether a pro is worth it — this guide is for you. Here at
            Henry's Window Cleaning & Pressure Washing, we quote windows all over
            Springfield, Ozark, Nixa and the 417, so we know exactly what things
            cost in 2026. Here's the honest, no-phone-game breakdown.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Average window cleaning prices in Springfield, MO
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Window cleaning in Springfield is almost always quoted by the pane,
            not by the square foot. That's a good thing — it means you pay for
            the actual glass you have, not a fuzzy estimate.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            For most single-family homes in the 417, a full interior and exterior
            clean lands between <strong>$150 and $450</strong>. Here's how that
            breaks down:
          </p>

          <div className="mt-8 space-y-3">
            {PRICE_ROWS.map((r) => (
              <div
                key={r.label}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-5 rounded-2xl bg-background-100/70 border border-background-200"
              >
                <div>
                  <div className="font-heading text-base md:text-lg font-semibold text-foreground-950">
                    {r.label}
                  </div>
                  <div className="text-xs text-foreground-500 mt-0.5">{r.note}</div>
                </div>
                <span className="text-sm md:text-base font-semibold text-primary-700 whitespace-nowrap">
                  {r.range}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            For storefronts, restaurants and fuel canopies, commercial window
            cleaning is usually bid per pane or per location — often $2–$5 per
            pane, with a meaningful discount when you're on a recurring schedule.
            If you want a firm number on your building, the best move is a quick
            walkthrough, not a guess. See how we handle commercial work on our{" "}
            <Link to="/#services" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              services page
            </Link>
            .
          </p>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What actually affects your window cleaning quote
          </h2>
          <div className="mt-7 space-y-5">
            {FACTORS.map((f, i) => (
              <div key={f.title} className="flex gap-4">
                <span className="shrink-0 w-9 h-9 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center text-sm font-semibold">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground-950">
                    {f.title}
                  </h3>
                  <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                    {f.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why professional window cleaning is worth it
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Sure, you could drag out the ladder and a bottle of blue spray. But
            here's why most Springfield homeowners call us instead:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_PRO.map((w) => (
              <div
                key={w.title}
                className="p-6 rounded-2xl bg-background-50 border border-background-200/70"
              >
                <span className="w-10 h-10 rounded-full bg-secondary-100 text-secondary-900 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className={`${w.icon} text-[18px]`} />
                  </span>
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground-950">
                  {w.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                  {w.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            Don't just take our word for it — browse the{" "}
            <Link to="/#before-after" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              before and after photos
            </Link>{" "}
            on our homepage to see the difference for yourself.
          </p>

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How Henry's quotes every job
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            We don't quote over the phone with a generic square-foot rate. When
            you reach out, we come out for a{" "}
            <strong>free on-site estimate</strong>, count the actual windows,
            check access, and hand you a firm number before any work starts. The
            price we quote is the price you pay — no add-on surprises at the end.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Want a number today?{" "}
            <Link to="/#quote" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              Request your free quote
            </Link>{" "}
            and we'll get back to you within a few hours. Prefer to learn more
            about who's behind the squeegee first? Visit our{" "}
            <Link to="/" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              homepage
            </Link>{" "}
            or browse our{" "}
            <Link to="/faq" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              FAQ page
            </Link>{" "}
            for quick answers to common questions.
          </p>

          {/* Section 5 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How often should you clean windows in the Ozarks?
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Springfield's weather is hard on glass. Between spring pollen,
            summer humidity, fall dust and winter road grime, windows take a
            beating all year.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Most homes look their best with a professional clean{" "}
            <strong>twice a year</strong> — once in spring after pollen season,
            and again in fall before the holidays. Homes on busier roads or near
            new construction might want three to four cleanings a year. The good
            news: the more often you schedule, the lower your per-visit cost.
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
              Ready for crystal-clear windows?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Get your free Springfield window cleaning quote today — honest
              on-site pricing, no pressure, no generic square-foot rates.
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