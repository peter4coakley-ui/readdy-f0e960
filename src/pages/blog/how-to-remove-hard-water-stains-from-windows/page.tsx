import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/0356b7dc-285e-4c88-8f1b-9e7ba389b3ed_compressed_Screenshot-2026-08-01-at-7.38.04PM.webp";

const DIY_METHODS = [
  {
    icon: "ri-contrast-drop-line",
    title: "White vinegar & water",
    body:
      "Mix equal parts distilled white vinegar and water in a spray bottle. Spray the glass, let it sit for a few minutes so the acid loosens the minerals, then wipe with a clean microfiber cloth. It works well for light, fresh spotting — but it won't touch stains that have already etched in.",
  },
  {
    icon: "ri-leaf-line",
    title: "Lemon juice",
    body:
      "The natural citric acid in lemon juice breaks down mild mineral film. Apply it directly, let it dwell briefly, then rinse thoroughly. It's a gentler option than vinegar and smells better, but it's still a light-duty fix for early spots only.",
  },
  {
    icon: "ri-flask-line",
    title: "Commercial hard-water remover",
    body:
      "A store-bought hard-water remover formulated for glass gives you the strongest DIY option. Follow the label exactly, test a small corner first, and never let it dry on the glass — these products are acidic and can cause damage if misused.",
  },
];

const RETURNS = [
  {
    icon: "ri-water-flash-line",
    title: "Sprinklers keep hitting the glass",
    body:
      "If your irrigation system sprays the lower panes every morning, new spots form before you've finished cleaning the old ones. The fix is usually redirecting the sprinkler heads — not cleaning more often.",
  },
  {
    icon: "ri-drop-line",
    title: "Ozarks water is mineral-heavy",
    body:
      "Springfield-area water carries a lot of dissolved calcium and magnesium. Any time it dries on glass — from rain hitting a dirty screen, a hose spray, or a missed squeegee pass — it leaves minerals behind.",
  },
  {
    icon: "ri-error-warning-line",
    title: "Residue attracts more residue",
    body:
      "Mineral film is slightly rough and sticky, so once it starts, dust and pollen cling to it faster. That's why a quick wipe never feels like it truly solves the problem.",
  },
];

const FAQS = [
  {
    q: "Is vinegar safe on all glass?",
    a: "For most standard residential glass, diluted white vinegar is fine — but it's not safe for every surface. Avoid it on tinted or filmed windows, some coated or low-E glass, and anything with delicate seals, since acid can attack the coating or tint over time. If you're not sure what kind of glass you have, test a small, hidden corner first, or let a pro handle it.",
  },
  {
    q: "How much does professional window cleaning cost in the Springfield area?",
    a: "It depends on the number of windows, how many stories, and how much hard-water buildup needs to come off. Henry's doesn't use generic square-foot pricing — we give free on-site quotes, so you'll know your exact price before we start. Most homes appreciate the total once they see how much clearer the glass looks afterward.",
  },
  {
    q: "Can hard water stains be removed permanently?",
    a: "Fresh spots usually come off with professional cleaning. But once a stain has etched into the glass — which happens after months of sitting in the sun — it becomes a permanent physical change to the surface. That's why the best answer is preventing buildup with regular cleanings, not trying to save a pane that's already damaged.",
  },
  {
    q: "Do you use purified water for window cleaning?",
    a: "Yes. Henry's uses a pure-water system that leaves zero mineral residue behind, so you get a streak-free finish without the spots you'd get from a garden hose. It's the same reason pro-cleaned glass holds up longer between visits.",
  },
];

export default function BlogHardWaterStainsWindows() {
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
              <span className="text-background-100/50">Hard Water Stains</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-contrast-drop-line text-[13px]" />
              </span>
              Homeowner Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              How to Remove Hard Water Stains from Your Windows{" "}
              <span className="italic text-accent-300">(Springfield, MO)</span>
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
                Sep 22, 2026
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
              alt="Streak-free professionally cleaned windows free of hard water stains in Springfield, MO"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            You squeezed in a quick pass with a cloth, the glass looks fine —
            then the sun hits it and there they are again: those chalky white
            spots that won't budge. Hard water stains are one of the most common
            complaints we hear from Springfield homeowners, and the frustrating
            part is that the obvious fix usually doesn't work. Here's what's
            actually happening and how to deal with it.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why hard water stains form on your glass
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Hard water stains are mineral deposits — mostly calcium and
            magnesium — left behind when water evaporates off the glass. Around
            Springfield, that water comes from a few directions: sprinkler
            overspray that hits the lower panes, rain that runs down a dusty
            window or screen, and garden-hose spray during yard work.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            When a droplet dries, it doesn't take the minerals with it. They
            stay on the surface as a faint spot. Do that a few hundred times
            through a hot summer, and those spots stack up into a visible film.
            Leave it long enough in direct sun and the minerals begin to bond
            with the glass itself — at that point you're not cleaning a stain,
            you're looking at etched glass, and no cloth will ever fix it.
          </p>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            DIY methods to try first
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            If your spots are still fresh and light, it's worth trying a few
            gentle home remedies before calling anyone. Start mild and work up:
          </p>
          <div className="mt-7 space-y-4">
            {DIY_METHODS.map((m) => (
              <div key={m.title} className="flex gap-4 p-5 rounded-2xl bg-background-50 border border-background-200/70">
                <span className="shrink-0 w-11 h-11 rounded-full bg-secondary-100 text-secondary-900 flex items-center justify-center">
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

          {/* Warning callout */}
          <div className="mt-7 rounded-2xl border border-accent-300/60 bg-accent-100/70 p-6">
            <div className="flex gap-4">
              <span className="shrink-0 w-10 h-10 rounded-full bg-accent-500 text-foreground-950 flex items-center justify-center">
                <span className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-alert-line text-[18px]" />
                </span>
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground-950">
                  Don't scrub too hard or reach for harsh acids
                </h3>
                <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                  Scouring a window with an abrasive pad can micro-scratch the
                  glass and make it look permanently hazy. And strong acids —
                  or the wrong cleaner on the wrong coating — can etch the
                  surface or damage tinted and low-E glass. If a gentle dwell
                  and wipe doesn't work, more force rarely helps.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why the stains keep coming back
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Homeowners often clean their windows, get a week of clarity, then
            watch the spots return. It's usually one of these reasons:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {RETURNS.map((r) => (
              <div key={r.title} className="p-6 rounded-2xl bg-background-50 border border-background-200/70">
                <span className="w-10 h-10 rounded-full bg-accent-100 text-accent-900 flex items-center justify-center">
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
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            In other words, the return of the spots is usually a water-source
            problem, not a cleaning problem. Fix the source and use the right
            technique, and the glass stays clear far longer.
          </p>

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            When it's smarter to hire a professional
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            If your spots have been building for a season or more, DIY methods
            top out fast. That's when a professional with a pure-water system
            makes the difference. Instead of tap water that leaves its own
            minerals behind, we clean with purified water that dries spot-free —
            so we're removing the deposits rather than adding new ones.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            We also know when a stain is safe to lift and when a pane is already
            etched beyond saving, so you don't waste money on a window that can't
            be brought back — or risk damaging one that can. Reaching the
            second-story glass over a porch or a stairwell is safest with
            insured pros too, not a ladder and a spray bottle.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Want to see everything we handle around the 417? Take a look at our{" "}
            <Link to="/#services" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              window cleaning and exterior services
            </Link>
            , explore{" "}
            <Link to="/#services" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              soft-wash house washing
            </Link>{" "}
            for the siding and roof around those windows, or check our{" "}
            <Link to="/#quote" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              free quote page
            </Link>{" "}
            when you're ready to get started. We serve Springfield, Ozark, Nixa,
            and the surrounding Ozarks.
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
              Tired of fighting hard water spots?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Get a free, honest on-site quote from Henry's Window Cleaning.
              We'll tell you straight what can be cleared and what's already
              etched — no generic pricing, no pressure.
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