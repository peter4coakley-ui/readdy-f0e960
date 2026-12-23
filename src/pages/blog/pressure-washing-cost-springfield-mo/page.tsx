import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/1fc8a1cc-6d95-4b95-84ff-511ff1474efb_compressed_Screenshot-2026-08-01-at-7.37.47PM.webp";

const PRICE_ROWS = [
  { label: "House washing (soft wash)", range: "$0.18–$0.35 per sq ft", note: "typical 2,000 sq ft home: $360–$700" },
  { label: "Driveway & sidewalk", range: "$0.20–$0.45 per sq ft", note: "typical two-car driveway: $150–$400" },
  { label: "Deck & patio", range: "$180–$600", note: "varies by size and material" },
  { label: "Roof cleaning", range: "$350–$1,200", note: "soft wash only — never high pressure" },
  { label: "Commercial / storefront", range: "Custom bid", note: "priced per sq ft or per location" },
];

const FACTORS = [
  {
    title: "Square footage",
    body: "More surface area means more time, detergent and water. Bigger homes and longer driveways simply cost more.",
  },
  {
    title: "Surface type",
    body: "Vinyl siding, composite decking, concrete, and asphalt shingles all need different pressures and chemistry.",
  },
  {
    title: "Dirt level",
    body: "Years of algae, red clay and oxidation take longer to lift than a light seasonal rinse.",
  },
  {
    title: "Accessibility",
    body: "Multi-story homes, tight alleys, and sloped terrain add safety gear and extra setup time.",
  },
  {
    title: "Soft wash vs high pressure",
    body: "Soft washing uses low pressure and strong detergents for siding and roofs; high pressure is reserved for concrete and hardscapes.",
  },
];

const WHY_PRO = [
  {
    icon: "ri-tools-line",
    title: "Commercial-grade equipment",
    body: "Rental machines max out around 2,000 PSI and do a rough job. We bring hot-water units and surface cleaners that get even results.",
  },
  {
    icon: "ri-shield-check-line",
    title: "Fully insured",
    body: "If something goes wrong on a rental job, it's on you. We carry Missouri liability insurance on every single visit.",
  },
  {
    icon: "ri-error-warning-line",
    title: "Damage prevention",
    body: "Too much pressure can etch concrete, peel paint, and strip shingles. We match pressure to the surface so nothing gets chewed up.",
  },
  {
    icon: "ri-time-line",
    title: "Time savings",
    body: "What takes a homeowner a full weekend — and a lot of back pain — usually takes our crew a few focused hours.",
  },
];

const FAQS = [
  {
    q: "How much does it cost to pressure wash a house in Springfield, MO?",
    a: "A typical single-family house in the 417 runs $360–$700 for a full soft-wash, depending on square footage and how much algae and grime has built up. We'll give you a firm on-site price before any work starts.",
  },
  {
    q: "Do you use soft washing or high pressure on siding?",
    a: "Soft washing for siding and roofs — low pressure with the right detergent mix to kill algae and mildew at the root without damaging paint. High pressure is reserved for concrete, driveways and hardscapes.",
  },
  {
    q: "How long does pressure washing take?",
    a: "Most single-family homes take a few hours. A full exterior bundle — house, driveway and patio — usually takes the better part of a day. We'll give you a time estimate with your quote.",
  },
  {
    q: "Will pressure washing damage my plants or landscaping?",
    a: "No. We pre-wet plants, use plant-safe detergents, and rinse everything thoroughly when we're done so your landscaping stays exactly how we found it.",
  },
];

export default function BlogPressureWashingCost() {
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
              <span className="text-background-100/50">Pressure Washing Cost</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-price-tag-3-line text-[13px]" />
              </span>
              Pricing Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              Pressure Washing Cost Springfield MO:{" "}
              <span className="italic text-accent-300">What Homeowners Should Expect in 2026</span>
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
                Aug 31, 2026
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
              alt="Weathered vinyl siding before a professional pressure washing in Springfield, MO"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            If your siding is turning green, your driveway has gone from gray to
            gray-brown, and your deck looks a decade older than it is — you've
            probably wondered what a pressure washing actually costs. Here at
            Henry's Window Cleaning & Pressure Washing, we quote these jobs all
            over Springfield, Ozark, Nixa and the 417, so here's the honest,
            no-surprises breakdown for 2026.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Average pressure washing prices in Springfield, MO
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Pressure washing in the Ozarks is usually quoted by the square foot
            or per surface — not as one vague "whole house" number. That means
            you pay for the actual work in front of you, which is a lot fairer
            than a guess. Here's what typical surfaces run:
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
            quick on-site look at the actual surface. Browse what we offer on
            our{" "}
            <Link to="/#services" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              services page
            </Link>{" "}
            to see which cleaning fits your home.
          </p>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What affects pressure washing cost in the Ozarks?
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

          {/* Soft wash vs power washing */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Soft wash vs power washing: how pricing differs
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            "Pressure washing" isn't one thing — the method matters, and it shows
            up in the price. Here's the quick breakdown:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-background-50 border border-background-200/70">
              <span className="w-10 h-10 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center">
                <span className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-drop-line text-[18px]" />
                </span>
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground-950">
                Soft wash
              </h3>
              <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                Low pressure plus specialized detergents for siding, roofs and
                painted surfaces. It costs a touch more in chemical but kills
                algae and mildew at the root, so results last longer — typically{" "}
                <strong>$0.18–$0.35 per sq ft</strong> for a full house.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-background-50 border border-background-200/70">
              <span className="w-10 h-10 rounded-full bg-accent-100 text-accent-900 flex items-center justify-center">
                <span className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-flashlight-line text-[18px]" />
                </span>
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground-950">
                Power washing
              </h3>
              <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                High-pressure water for concrete, driveways and hardscapes. Fast
                and chemical-light, but too much PSI on the wrong surface can
                etch or strip it. Driveways run roughly{" "}
                <strong>$0.20–$0.45 per sq ft</strong>.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why hire a local pro instead of renting a machine?
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            A $70 rental for the weekend sounds tempting — until you factor in
            the risk, the back pain, and the repair bill. Here's what a pro
            actually buys you:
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
            See the kind of turnaround we get with our{" "}
            <Link to="/#before-after" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              before and after photos
            </Link>{" "}
            — one visit, real difference.
          </p>

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            When is the best time to pressure wash in Springfield?
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            The Ozarks' four distinct seasons each leave their own mess, which
            makes timing matter:
          </p>
          <div className="mt-6 space-y-4">
            {[
              {
                t: "Spring pollen season",
                d: "After the green-yellow pollen cloud settles, a soft wash clears the film off siding and windows before it bakes on in summer heat.",
              },
              {
                t: "Fall prep",
                d: "A late-fall wash removes summer grime before winter, and preps gutters and siding for the holidays.",
              },
              {
                t: "Post-storm cleanup",
                d: "After heavy Ozarks storms, pressure washing clears mud splash, leaf stains, and debris off driveways and walkways fast.",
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

          {/* Section 5 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What to expect during a professional pressure washing visit
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            When the Henry's crew shows up, we start with a quick walk-around to
            identify surfaces, plants and shutoffs. Then we pre-wet your
            landscaping, mix the right detergent for each surface, and work in
            sections so nothing gets missed or over-sprayed. After the wash, we
            rinse everything down and do a final walk-through with you.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Most residential jobs are done the same day, and there's nothing
            you need to move or prep in advance — we handle the details.
          </p>

          {/* Section 6 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How to get an accurate quote in Springfield, MO
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            We don't quote over the phone with a generic square-foot guess. When
            you reach out, we come out for a{" "}
            <strong>free on-site estimate</strong>, measure the actual surfaces,
            check access, and hand you a firm number before any work begins. The
            price we quote is the price you pay — no surprise add-ons at the
            end.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Want a number today?{" "}
            <Link to="/#quote" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              Request your free quote
            </Link>{" "}
            and we'll get back to you within a few hours. If you're also eyeing
            your windows, check out our guide on{" "}
            <Link to="/blog/window-cleaning-cost-springfield-mo" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              window cleaning costs in Springfield
            </Link>{" "}
            — or head back to our{" "}
            <Link to="/" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              homepage
            </Link>{" "}
            to see the full picture.
          </p>

          {/* Money-saving tips */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Money-saving tips for your pressure washing
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Pressure washing doesn't have to break the bank. A few smart moves
            keep your exterior clean and your budget happy:
          </p>
          <div className="mt-7 space-y-4">
            {[
              {
                t: "Bundle surfaces in one visit",
                d: "Combining the house, driveway and deck into a single trip costs less than booking them separately — you only pay one setup and travel fee.",
              },
              {
                t: "Get on a maintenance schedule",
                d: "A yearly or twice-yearly wash prevents heavy buildup, so each visit is faster and lighter — and repeat customers pay less per visit.",
              },
              {
                t: "Clean before it's a problem",
                d: "Removing light pollen and dust costs a fraction of stripping years of baked-on algae, oxidation and red-clay stains.",
              },
              {
                t: "Skip the weekend rental gamble",
                d: "Rental machines look cheap but a single etch or paint strip on the wrong surface can cost far more to fix than a pro wash would have.",
              },
            ].map((x, i) => (
              <div key={x.t} className="flex gap-4">
                <span className="shrink-0 w-9 h-9 rounded-full bg-secondary-100 text-secondary-900 flex items-center justify-center text-sm font-semibold">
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
              Get your free Springfield pressure washing quote today — honest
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