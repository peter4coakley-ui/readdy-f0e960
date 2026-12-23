import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

type FaqItem = { q: string; a: string };

export const FAQS: FaqItem[] = [
  {
    q: "How much does window cleaning cost in Springfield MO?",
    a: "Most single-family homes in the 417 run between $150 and $450 for a full interior and exterior clean. Exterior-only typically lands around $120 to $250, while a two-story home with interior and exterior service usually comes in at $250 to $500. We quote by the pane, not the square foot, so you pay for the actual glass you have. For a full breakdown, see our window cleaning cost guide.",
  },
  {
    q: "How often should I have my windows cleaned?",
    a: "Twice a year is the sweet spot for most Springfield homes — once in spring after pollen season, and again in fall before the holidays. Between the Ozarks' spring pollen, summer humidity, fall dust and winter road grime, your windows take a beating all year. Homes on busier roads or near new construction may want three to four cleanings a year. The more often you schedule, the lower your per-visit cost.",
  },
  {
    q: "What is the difference between pressure washing and soft washing?",
    a: "Pressure washing uses high-PSI water to blast away grime and is best reserved for hard surfaces like concrete, brick and select composite decking. Soft washing pairs low pressure with a professional-grade detergent that lifts algae, mildew and dirt at the root — making it the right call for vinyl siding, painted surfaces and most roofs. We match the method to the surface so nothing gets damaged.",
  },
  {
    q: "Is soft washing safe for my roof and siding?",
    a: "Yes. Because soft washing relies on low pressure and cleaning solutions rather than brute force, it won't strip paint, gouge vinyl or lift shingles the way aggressive high pressure can. The detergent kills algae and mildew at the root, so growth stays gone longer. We only use high pressure where it's actually safe — concrete, brick and select composite decking.",
  },
  {
    q: "Do you clean windows inside and out?",
    a: "Absolutely. We clean interior and exterior glass, and we'll also wash and re-hang screens and deep-clean tracks, sills and frames as part of most packages. Just mention screens and tracks when you request your quote and we'll bundle them in. Every job ends with a walk-through so you can point out anything you'd like us to touch up.",
  },
  {
    q: "What areas do you serve?",
    a: "We're based in Ozark, Missouri and travel free of charge throughout the greater Ozarks — including Springfield, Nixa, Republic, Battlefield, Willard, Rogersville and everywhere in the roughly 25-mile radius. Farther out? Give us a call and we'll happily quote the travel honestly. If you're anywhere in the 417, chances are we already serve your neighborhood.",
  },
  {
    q: "How do I get a free quote?",
    a: "It's simple and pressure-free. Call or text (417) 247-0493, or fill out the free quote form and we'll come out for a no-obligation on-site estimate. We count your actual windows, check access, and hand you a firm number before any work starts — the price we quote is the price you pay, with no add-on surprises.",
  },
];

const NAV_QUESTIONS = [
  { id: "cost", label: "How much does window cleaning cost?" },
  { id: "how-often", label: "How often should I clean my windows?" },
  { id: "pressure-vs-soft", label: "Pressure washing vs. soft washing" },
  { id: "soft-wash-safe", label: "Is soft washing safe?" },
  { id: "inside-out", label: "Do you clean inside and out?" },
  { id: "service-area", label: "What areas do you serve?" },
  { id: "free-quote", label: "How do I get a free quote?" },
];

const IDS = [
  "cost",
  "how-often",
  "pressure-vs-soft",
  "soft-wash-safe",
  "inside-out",
  "service-area",
  "free-quote",
];

export default function FAQPage() {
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
              <span className="text-background-100/50">FAQs</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-question-answer-line text-[13px]" />
              </span>
              Frequently Asked Questions
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              Window Cleaning & Pressure Washing{" "}
              <span className="italic text-accent-300">FAQs</span>
            </h1>

            <p className="mt-6 text-background-100/80 text-base md:text-lg leading-relaxed max-w-2xl">
              Straight answers to the questions Springfield homeowners ask us
              most — pricing, scheduling, soft washing and everything in
              between.
            </p>
          </div>
        </section>

        {/* Quick jump */}
        <section className="bg-background-100/60 border-b border-background-200">
          <div className="w-full max-w-4xl mx-auto px-6 md:px-10 py-8">
            <div className="text-xs uppercase tracking-[0.2em] text-foreground-500 font-semibold">
              Jump to a question
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {NAV_QUESTIONS.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-foreground-700 bg-background-50 border border-background-200 hover:border-primary-300 hover:text-primary-700 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {n.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            Got a question about window cleaning, pressure washing or soft
            washing in the Springfield area? You're in the right place. Here
            are the answers we give neighbors across Springfield, Ozark, Nixa
            and the greater Ozarks — no jargon, no runaround.
          </p>

          {FAQS.map((f, i) => {
            const id = IDS[i];
            return (
              <section key={id} id={id} className="scroll-mt-28 mt-14">
                <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
                  {f.q}
                </h2>
                <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
                  {f.a}
                </p>
              </section>
            );
          })}

          {/* Related links */}
          <div className="mt-14 rounded-3xl bg-background-100/70 border border-background-200 p-8">
            <h2 className="font-heading text-xl md:text-2xl font-semibold text-foreground-950 leading-tight tracking-tight">
              Want the deeper dive?
            </h2>
            <p className="mt-3 text-foreground-700 text-sm md:text-base leading-relaxed">
              Read our detailed pricing guides or explore what we do across the
              417.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/blog/window-cleaning-cost-springfield-mo"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-800 whitespace-nowrap cursor-pointer"
              >
                Window cleaning cost guide
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line text-[14px]" />
                </span>
              </Link>
              <Link
                to="/blog/pressure-washing-cost-springfield-mo"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-800 whitespace-nowrap cursor-pointer"
              >
                Pressure washing cost guide
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line text-[14px]" />
                </span>
              </Link>
              <Link
                to="/#services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-800 whitespace-nowrap cursor-pointer"
              >
                Our services
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line text-[14px]" />
                </span>
              </Link>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 rounded-3xl bg-primary-900 text-background-50 p-8 md:p-10">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold leading-tight tracking-tight">
              Still have a question?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Text Dylan directly at (417) 247-0493 — you'll get a real human,
              usually within the hour. Or request a free, no-obligation quote
              and we'll come to you.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                to="/#quote"
                className="inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-foreground-950 font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                Get my free quote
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
        </article>
      </main>
      <Footer />
    </div>
  );
}