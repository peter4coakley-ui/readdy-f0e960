import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/5c6e06ec-b426-4edc-b475-78a2d1b35e4f_compressed_762512979_122099016267415262_154959857215400216_n.webp";

const PRICE_ROWS = [
  { label: "Deck cleaning (soft wash)", range: "$0.50–$1.00 per sq ft", note: "typical 300 sq ft deck: $150–$300" },
  { label: "Staining", range: "$1.00–$2.50 per sq ft", note: "with full prep, a standard deck: $300–$750" },
  { label: "Sealing", range: "$0.75–$1.75 per sq ft", note: "clear sealer on cleaned wood: $225–$525" },
  { label: "Board replacement", range: "$3–$8 per board", note: "plus labor, before finishing" },
];

const FACTORS = [
  {
    title: "Deck size & shape",
    body: "Square footage is the starting point, but multi-level decks, built-in benches and detailed railings add real time.",
  },
  {
    title: "Material",
    body: "Pressure-treated pine, cedar and composite all absorb stain and cleaner differently — and price differently.",
  },
  {
    title: "Current condition",
    body: "Years of algae, mildew, sun fade and ground-in dirt take longer to correct than a light seasonal refresh.",
  },
  {
    title: "Repairs needed",
    body: "Loose, rotten or splintered boards and shaky railings have to be fixed before any stain can go down.",
  },
  {
    title: "Prep method",
    body: "Soft washing is gentle and fast; sanding is deeper and pricier but necessary when old stain has to come off.",
  },
  {
    title: "Railings & stairs",
    body: "Spindles, balusters and stair treads add detail work that a simple square-foot number won't capture.",
  },
];

const FAQS = [
  {
    q: "How much does it cost to restore a deck in Springfield, MO?",
    a: "Most decks in the 417 run $300–$1,200 for a full restoration, depending on size, condition and whether you need staining, sealing or board replacement. We'll give you a firm on-site price before any work starts.",
  },
  {
    q: "Do you clean or sand before staining?",
    a: "Both, depending on the deck. We soft wash to lift grime, algae and mildew, then sand only where old stain or finish needs to come off for the new coat to bond properly.",
  },
  {
    q: "How long does deck restoration take?",
    a: "A cleaning and sealing usually takes a day. A full clean, sand and re-stain typically takes two to three days, plus curing time before you walk on it. We'll lay out the timeline with your quote.",
  },
  {
    q: "Will restoration protect my deck from the Ozarks weather?",
    a: "Yes. A proper clean, seal and stain shields wood from UV, rain and the freeze-thaw cycles that cause warping and rot — extending the life of your deck by years.",
  },
];

export default function BlogDeckRestorationCost() {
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
              <span className="text-background-100/50">Deck Restoration Cost</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-price-tag-3-line text-[13px]" />
              </span>
              Pricing Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              Deck Restoration Cost in Springfield, MO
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
              alt="Restored composite deck after professional cleaning and sealing in Springfield, MO"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            If your deck has faded from warm wood to splintery grey and the
            boards feel rough under bare feet, you've probably wondered what a
            proper restoration costs. Here at Henry's Window Cleaning & Pressure
            Washing, we bring Ozarks decks back to life all over Springfield,
            Ozark and Nixa — so here's the honest, no-surprises breakdown for
            2026.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Average deck restoration prices in Springfield, MO
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Deck restoration is almost always quoted by the square foot or by
            the board, because every deck is a different shape and material.
            That means you pay for the actual work in front of you, not a fuzzy
            guess. Here's what typical pieces run:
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
            quick on-site look at your actual deck. See what fits on our{" "}
            <Link to="/#services" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              services page
            </Link>{" "}
            to pick the right treatment.
          </p>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What affects deck restoration cost in the Ozarks?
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
            Soft wash vs sanding: how pricing differs
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Not every deck needs the same prep, and the method is a big part of
            the final number. Here's the quick breakdown:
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
                Low pressure plus cleaning agents to lift grime, algae and
                mildew without gouging the grain. Faster and more affordable,
                ideal for a clean-and-seal — typically{" "}
                <strong>$0.50–$1.00 per sq ft</strong>.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-background-50 border border-background-200/70">
              <span className="w-10 h-10 rounded-full bg-accent-100 text-accent-900 flex items-center justify-center">
                <span className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-tools-line text-[18px]" />
                </span>
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground-950">
                Sanding
              </h3>
              <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                Mechanical prep that strips old stain and smooths the surface so
                a fresh coat bonds properly. More labor, higher price — usually{" "}
                <strong>$1.50–$3.00 per sq ft</strong> when a full re-stain is
                needed.
              </p>
            </div>
          </div>

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            When is the best time to restore a deck in Springfield?
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            The Ozarks' seasons each leave their mark on wood, which makes
            timing a real factor in how long results last:
          </p>
          <div className="mt-6 space-y-4">
            {[
              {
                t: "Spring (ideal)",
                d: "After pollen settles and before summer heat, a spring clean and seal sets your deck up for the full season of cookouts and barefoot evenings.",
              },
              {
                t: "Fall prep",
                d: "A late-season restoration seals wood against winter moisture and the freeze-thaw cycles that cause warping and rot.",
              },
              {
                t: "Avoid extremes",
                d: "Stain and sealer cure best in mild temps — extreme summer heat or a hard freeze can keep the finish from bonding cleanly.",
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
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            Want to see what a single visit can do? Our{" "}
            <Link to="/#before-after" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              before and after photos
            </Link>{" "}
            show a 12-year-old composite deck brought back from grey to golden in
            one day.
          </p>

          {/* Section 5 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How to get an accurate deck restoration quote in Springfield, MO
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            We don't quote over the phone with a generic square-foot number. When
            you reach out, we come out for a{" "}
            <strong>free on-site estimate</strong>, inspect the material and
            condition, check for repairs, and hand you a firm price before any
            work begins. The number we quote is the number you pay — no surprise
            add-ons at the end.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Ready for a number today?{" "}
            <Link to="/#quote" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              Request your free quote
            </Link>{" "}
            and we'll get back to you within a few hours. Curious what a full
            exterior refresh costs? Check out our guide on{" "}
            <Link to="/blog/pressure-washing-cost-springfield-mo" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              pressure washing costs in Springfield
            </Link>{" "}
            — or head back to our{" "}
            <Link to="/" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              homepage
            </Link>{" "}
            to see everything we do.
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
              Ready for a like-new deck?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Get your free Springfield deck restoration quote today — honest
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