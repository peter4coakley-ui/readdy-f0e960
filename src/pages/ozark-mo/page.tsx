import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const CLEAN_GLASS =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/0356b7dc-285e-4c88-8f1b-9e7ba389b3ed_compressed_Screenshot-2026-08-01-at-7.38.04PM.webp";

const GAS_STATION =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/d8fd238b-c9e7-4dbf-97a8-a1dd5deebd69_compressed_760708199_122098901919415262_8535645695530874821_n.webp";

const SERVICES = [
  {
    icon: "ri-window-line",
    title: "Residential Window Cleaning",
    body: "Streak-free interior and exterior glass, plus screens and tracks. We get every pane — including the high, hard-to-reach ones most homeowners skip.",
  },
  {
    icon: "ri-home-5-line",
    title: "Soft-Wash House Washing",
    body: "A gentle, low-pressure wash that lifts algae, mildew and Ozarks grime off vinyl siding, brick and painted exteriors without ever damaging the surface.",
  },
  {
    icon: "ri-brush-line",
    title: "Deck Restoration",
    body: "We clean away years of weathering and restore the color of your deck or fence, so it looks brand new again instead of gray and tired.",
  },
  {
    icon: "ri-store-2-line",
    title: "Commercial Pressure Washing",
    body: "Storefronts, sidewalks, canopies and parking areas — we keep your business looking sharp and welcoming for every customer who pulls in.",
  },
  {
    icon: "ri-flashlight-line",
    title: "Christmas Light Installation",
    body: "Full holiday light design, installation and January take-down. We handle the roof-line, timers and weatherproofing so you don't touch a ladder.",
  },
];

export const FAQS = [
  {
    q: "Do you serve Ozark, Missouri?",
    a: "Yes — Ozark is our home base. We travel free of charge throughout Ozark, Springfield, Nixa, Republic, Battlefield, Willard and Rogersville.",
  },
  {
    q: "How much does window cleaning cost in Ozark MO?",
    a: "Most Ozark homes run between $150 and $450 for a full interior and exterior clean, depending on the number of windows and stories. We quote by the pane, not the square foot, so you only pay for the glass you actually have.",
  },
  {
    q: "Do you use soft washing or high pressure on my house?",
    a: "Soft washing for siding and roofs — always. It pairs low pressure with a professional detergent that kills algae and mildew at the root without gouging vinyl or lifting shingles. We save true high pressure for hard surfaces like concrete and brick.",
  },
  {
    q: "How do I schedule a free quote in Ozark?",
    a: "Just call or text (417) 247-0493 and we'll come out for a no-obligation, on-site estimate. We'll count your windows, check access, and hand you a firm number before any work starts.",
  },
];

export default function OzarkMOPage() {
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
              <span className="text-background-100/50">Ozark, MO</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-map-pin-2-line text-[13px]" />
              </span>
              Proudly serving Ozark, Missouri
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              Window Cleaning & Pressure Washing in{" "}
              <span className="italic text-accent-300">Ozark, MO</span>
            </h1>

            <p className="mt-6 text-background-100/80 text-base md:text-lg leading-relaxed max-w-2xl">
              Locally owned and right down the road. Streak-free windows,
              gentle soft-wash house washing, and deck restoration for homes
              and businesses across Ozark and the greater Ozarks.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/#quote"
                className="inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-foreground-950 font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                Get a free Ozark quote
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line text-[14px]" />
                </span>
              </Link>
              <a
                href="tel:+14172470493"
                className="inline-flex items-center justify-center gap-2 bg-primary-700 hover:bg-primary-600 text-background-50 font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-phone-fill text-[14px]" />
                </span>
                (417) 247-0493
              </a>
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className="w-full max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground-950 leading-tight tracking-tight">
                Your Ozark neighbor for crystal-clear windows and spotless
                exteriors
              </h2>
              <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
                Ozark's seasons are hard on a home — spring pollen, humid
                summers, fall dust and winter road grime. That's why Henry's
                Window Cleaning & Pressure Washing shows up for neighbors here
                with streak-free window cleaning, soft-wash house washing, deck
                restoration, and commercial pressure washing that keeps every
                property looking its best all year long.
              </p>
              <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
                We're a local, insured, owner-operated crew — not a faceless
                franchise. When you call, you talk to Dylan directly, and the
                person who quotes your job is the same one who shows up to do
                it right.
              </p>
              <div className="mt-8 flex flex-wrap gap-6">
                {[
                  { icon: "ri-shield-check-line", label: "Fully insured" },
                  { icon: "ri-leaf-line", label: "Gentle soft-wash" },
                  { icon: "ri-map-pin-line", label: "Local & owner-operated" },
                ].map((b) => (
                  <span
                    key={b.label}
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground-800"
                  >
                    <span className="w-5 h-5 flex items-center justify-center text-secondary-600">
                      <i className={`${b.icon} text-[18px]`} />
                    </span>
                    {b.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-background-200">
              <img
                src={CLEAN_GLASS}
                alt="Professionally cleaned crystal-clear windows on a home in Ozark, Missouri"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-background-100/60 border-y border-background-200">
          <div className="w-full max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground-950 leading-tight tracking-tight">
                Exterior services we offer in Ozark
              </h2>
              <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
                One crew for the whole outside of your home or business — no
                juggling multiple contractors.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES.map((s) => (
                <div
                  key={s.title}
                  className="p-7 rounded-2xl bg-background-50 border border-background-200/70 flex flex-col"
                >
                  <span className="w-12 h-12 rounded-full bg-secondary-100 text-secondary-900 flex items-center justify-center">
                    <span className="w-6 h-6 flex items-center justify-center">
                      <i className={`${s.icon} text-[22px]`} />
                    </span>
                  </span>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-foreground-950">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm text-foreground-700 leading-relaxed">
                    {s.body}
                  </p>
                </div>
              ))}

              {/* Commercial highlight card */}
              <div className="p-0 rounded-2xl overflow-hidden border border-background-200/70 relative flex flex-col">
                <div className="absolute inset-0">
                  <img
                    src={GAS_STATION}
                    alt="Commercial pressure washing of a gas station canopy in Ozark, Missouri"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-950/40 to-primary-950/20" />
                </div>
                <div className="relative mt-auto p-7 text-background-50">
                  <h3 className="font-heading text-xl font-semibold">
                    Trusted by local businesses
                  </h3>
                  <p className="mt-2 text-sm text-background-100/90 leading-relaxed">
                    From storefronts to fuel canopies, we keep Ozark businesses
                    looking sharp for every customer who walks in.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="w-full max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Ozark service questions, answered
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            The questions Ozark homeowners ask us most — straight answers, no
            runaround.
          </p>

          <div className="mt-8 space-y-3">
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
                    <span
                      className={`font-heading text-base md:text-lg font-semibold leading-snug ${
                        isOpen ? "text-primary-800" : "text-foreground-950"
                      }`}
                    >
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
                        <i
                          className={`text-[16px] ${
                            isOpen ? "ri-subtract-line" : "ri-add-line"
                          }`}
                        />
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
        </section>

        {/* Related guides */}
        <section className="bg-background-100/60 border-t border-background-200">
          <div className="w-full max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
              Helpful pricing guides for Ozark homeowners
            </h2>
            <p className="mt-4 text-foreground-700 text-sm md:text-base leading-relaxed">
              Curious what a job should cost? Read our honest breakdowns — no
              vague estimates, no hidden fees.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/blog/window-cleaning-cost-springfield-mo"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-800 whitespace-nowrap cursor-pointer"
              >
                Window cleaning cost
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line text-[14px]" />
                </span>
              </Link>
              <Link
                to="/blog/pressure-washing-cost-springfield-mo"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-800 whitespace-nowrap cursor-pointer"
              >
                Pressure washing cost
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line text-[14px]" />
                </span>
              </Link>
              <Link
                to="/blog/house-washing-cost-springfield-mo"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-800 whitespace-nowrap cursor-pointer"
              >
                House washing cost
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line text-[14px]" />
                </span>
              </Link>
              <Link
                to="/blog/deck-restoration-cost-springfield-mo"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-800 whitespace-nowrap cursor-pointer"
              >
                Deck restoration cost
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line text-[14px]" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="w-full max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <div className="rounded-3xl bg-primary-900 text-background-50 p-8 md:p-12 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full bg-secondary-700/20 blur-3xl pointer-events-none" />
            <div className="relative">
              <h2 className="font-heading text-3xl md:text-4xl font-semibold leading-tight tracking-tight">
                Ready for a spotless home in Ozark?
              </h2>
              <p className="mt-4 text-background-100/85 text-sm md:text-base leading-relaxed max-w-2xl">
                Call or text Dylan directly at (417) 247-0493 for a free,
                no-obligation on-site quote. We'll count your windows, check
                the access, and hand you a firm number before any work begins —
                no pressure, no surprises.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+14172470493"
                  className="inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-foreground-950 font-semibold text-sm px-7 py-3.5 rounded-full transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-phone-fill text-[14px]" />
                  </span>
                  Call (417) 247-0493
                </a>
                <Link
                  to="/#quote"
                  className="inline-flex items-center justify-center gap-2 bg-primary-700 hover:bg-primary-600 text-background-50 font-semibold text-sm px-7 py-3.5 rounded-full transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request a free quote
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-arrow-right-line text-[14px]" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}