import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/1fc8a1cc-6d95-4b95-84ff-511ff1474efb_compressed_Screenshot-2026-08-01-at-7.37.47PM.webp";

const PRICE_ROWS = [
  { label: "Vinyl siding wash", range: "$0.18–$0.35 per sq ft", note: "typical 2,000 sq ft home: $360–$700" },
  { label: "Roof soft wash", range: "$350–$1,200", note: "soft wash only — never high pressure" },
  { label: "Brick exterior", range: "$300–$800", note: "varies by height and staining" },
  { label: "Stucco & masonry", range: "$0.25–$0.50 per sq ft", note: "gentler chemistry, slower process" },
];

const FACTORS = [
  {
    title: "Square footage",
    body: "More exterior wall area means more time, detergent and water. A two-story home always costs more than a single-story ranch.",
  },
  {
    title: "Siding material",
    body: "Vinyl, brick, stucco and painted wood each need a different pressure, detergent mix, and amount of care.",
  },
  {
    title: "Dirt & algae buildup",
    body: "Years of Ozarks humidity grows algae, mildew and red clay staining that takes longer to lift than a light seasonal rinse.",
  },
  {
    title: "Height & accessibility",
    body: "Two-story walls, steep rooflines, and tight lot lines add ladder work, safety gear, and setup time.",
  },
  {
    title: "Soft wash vs pressure",
    body: "Soft washing uses low pressure plus specialized detergent to kill organic growth at the root — the safer, longer-lasting choice for siding.",
  },
];

const WHY_PRO = [
  {
    icon: "ri-tools-line",
    title: "Commercial-grade equipment",
    body: "Rental machines max out around 2,000 PSI and can't hold detergent properly. We bring soft-wash rigs that clean evenly without damage.",
  },
  {
    icon: "ri-shield-check-line",
    title: "Fully insured",
    body: "If a rental goes wrong, the repair bill is yours. We carry Missouri liability insurance on every single visit.",
  },
  {
    icon: "ri-error-warning-line",
    title: "Damage prevention",
    body: "Too much pressure can etch siding, force water behind panels, and strip paint. We match pressure to the surface so nothing gets damaged.",
  },
  {
    icon: "ri-time-line",
    title: "Time savings",
    body: "What takes a homeowner a full weekend — plus a ladder and a lot of back pain — usually takes our crew a few focused hours.",
  },
];

const FAQS = [
  {
    q: "How much does it cost to wash a house in Springfield, MO?",
    a: "A typical single-family vinyl-sided home in the 417 runs $360–$700 for a full soft wash, depending on square footage and how much algae and grime has built up. We'll give you a firm on-site price before any work starts.",
  },
  {
    q: "Is soft washing safe for my siding and roof?",
    a: "Yes. Soft washing uses low pressure and plant-safe detergents that kill algae and mildew at the root without damaging vinyl, paint, or shingles. High pressure is only ever used on concrete and hardscapes.",
  },
  {
    q: "How long does a house wash take?",
    a: "Most single-family homes take a few hours. A full exterior — house, roof, and gutters — usually takes the better part of a day. We'll include a time estimate with your quote.",
  },
  {
    q: "Will house washing damage my landscaping?",
    a: "No. We pre-wet plants, use plant-safe detergents, and rinse everything thoroughly when we're done so your landscaping stays exactly how we found it.",
  },
];

export default function BlogHouseWashingCost() {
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
              <span className="text-background-100/50">House Washing Cost</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-price-tag-3-line text-[13px]" />
              </span>
              Pricing Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              House Washing Cost in Springfield, MO | 2026 Pricing Guide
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
                Aug 29, 2026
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
              alt="Weathered siding before a professional soft wash house cleaning in Springfield, MO"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            If your siding has gone from crisp white to a dingy green-gray, and
            your home looks older than it actually is, you've probably wondered
            what a proper house wash costs. Here at Henry's Window Cleaning &
            Pressure Washing, we soft-wash homes all over Springfield, Ozark,
            Nixa and the 417, so here's the honest breakdown for 2026.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What is soft wash house washing?
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            "House washing" isn't just blasting your walls with a pressure
            washer. We use a <strong>soft wash</strong> approach — low pressure
            paired with specialized detergents that kill algae, mildew and
            organic growth at the root. This matters in the humid Ozarks, where
            mold and green film thrive on shaded siding and north-facing walls.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Soft washing is gentler on vinyl, paint and shingles than raw
            pressure, and because it kills the growth instead of just rinsing
            it off, results last noticeably longer.
          </p>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Average house washing prices in Springfield, MO
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            House washing is quoted by the square foot or by the surface — not
            one vague "whole house" number. That means you pay for the actual
            work in front of you. Here's what typical exteriors run:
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
            These are ranges, not quotes. The fastest way to a firm number is a
            quick on-site look. Browse what we offer on our{" "}
            <Link to="/#services" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              services page
            </Link>{" "}
            to see which exterior cleaning fits your home.
          </p>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What affects house washing cost in the Ozarks?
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

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why hire a local pro instead of DIY?
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            A $70 weekend rental sounds tempting — until you factor in the
            ladder risk, the back pain, and the repair bill when a wrong angle
            gouges your siding. Here's what a pro actually buys you:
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
            Curious how house washing stacks up against full pressure washing?
            We break it down in our guide on{" "}
            <Link to="/blog/pressure-washing-cost-springfield-mo" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              pressure washing costs in Springfield
            </Link>{" "}
            — or see the kind of turnaround we get with our{" "}
            <Link to="/#before-after" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              before and after photos
            </Link>
            .
          </p>

          {/* Section 5 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Seasonal tips for exterior cleaning in Missouri
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Missouri's four distinct seasons each leave their own mess on your
            siding, which makes timing matter:
          </p>
          <div className="mt-6 space-y-4">
            {[
              {
                t: "Spring pollen season",
                d: "After the green-yellow pollen cloud settles, a soft wash clears the film off siding before it bakes on in summer heat.",
              },
              {
                t: "Fall prep",
                d: "A late-fall wash removes summer grime and preps your exterior — and gutters — for winter and the holidays.",
              },
              {
                t: "Post-storm cleanup",
                d: "After heavy Ozarks storms, a wash clears mud splash and leaf stains off lower walls and walkways fast.",
              },
            ].map((x, i) => (
              <div key={x.t} className="flex gap-4">
                <span className="shrink-0 w-9 h-9 rounded-full bg-accent-100 text-accent-900 flex items-center justify-center text-sm font-semibold">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground-950">
                    {x.t}
                  </h3>
                  <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                    {x.d}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Section 6 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How to get an accurate quote in Springfield, MO
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            We don't quote over the phone with a generic square-foot guess. When
            you reach out, we come out for a{" "}
            <strong>free on-site estimate</strong>, measure your actual exterior,
            check access, and hand you a firm number before any work begins. The
            price we quote is the price you pay — no surprise add-ons.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Want a number today?{" "}
            <Link to="/#quote" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              Request your free quote
            </Link>{" "}
            and we'll get back to you within a few hours — or head back to our{" "}
            <Link to="/" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              homepage
            </Link>{" "}
            to see the full picture.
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
              Ready for a like-new exterior?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Get your free Springfield house washing quote today — honest
              on-site pricing, no pressure, no generic square-foot guesses.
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