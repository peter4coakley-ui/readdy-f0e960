import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/1fc8a1cc-6d95-4b95-84ff-511ff1474efb_compressed_Screenshot-2026-08-01-at-7.37.47PM.webp";

const WHY_GROWS = [
  {
    icon: "ri-plant-line",
    title: "Shade keeps things damp",
    body:
      "Algae and mold need moisture, and shaded walls dry slowly. Trees, overhangs, and tight neighbor spacing all trap humidity against the siding and give growth a foothold.",
  },
  {
    icon: "ri-compass-3-line",
    title: "North-facing walls come first",
    body:
      "Walls that face north (and, to a lesser degree, east) get less direct sun, so they stay wet longest after rain or dew. That's almost always where the green tinge shows up first.",
  },
  {
    icon: "ri-water-percent-line",
    title: "Ozarks humidity does the rest",
    body:
      "Missouri summers are humid and storms are frequent. That combination of warmth and lingering moisture is close to ideal for algae, mildew, and the black streaks that follow.",
  },
];

const HANDLE_DIY = [
  {
    icon: "ri-drop-line",
    title: "Rinse from the bottom up",
    body:
      "Wet down the plants and the ground first, then work a rinse from the bottom of the wall upward. That stops dirty water from streaking down over clean siding.",
  },
  {
    icon: "ri-brush-2-line",
    title: "Apply a soft-wash mix",
    body:
      "A diluted sodium hypochlorite solution (the same active ingredient as pool shock, mixed at soft-wash strength) is what actually kills algae and mold at the root. Let it dwell for a few minutes — do not let it dry.",
  },
  {
    icon: "ri-hand-coin-line",
    title: "Let the cleaner do the work",
    body:
      "A soft brush or a garden hose on a gentle setting is all the agitation you need. No scrubbing, no pressure wand. The chemicals lift the growth; force is what damages siding.",
  },
  {
    icon: "ri-water-flash-line",
    title: "Rinse generously",
    body:
      "Rinse the whole wall top to bottom with clean water, then give the landscaping a final soak to wash away any overspray. Skipping the rinse is why some DIY jobs leave a dull film.",
  },
];

const PREVENT = [
  {
    icon: "ri-calendar-check-line",
    title: "Clean on a schedule",
    body:
      "A light yearly wash — ideally in spring before pollen and summer humidity pile on — keeps growth from ever getting established. It's far easier to maintain than to rescue.",
  },
  {
    icon: "ri-scissors-cut-line",
    title: "Trim back the shade",
    body:
      "Pruning limbs that keep a wall in permanent shade lets siding dry faster after rain. It's one of the simplest, cheapest ways to slow algae down.",
  },
  {
    icon: "ri-water-flash-line",
    title: "Fix the water sources",
    body:
      "Reroute sprinklers off the siding, clean gutters so overflow doesn't run down the walls, and check that downspouts carry water away from the house.",
  },
];

const FAQS = [
  {
    q: "Is algae on siding harmful?",
    a: "Mostly it's a cosmetic and curb-appeal issue, but it isn't harmless. Algae and mold hold moisture against the siding, and over years that trapped dampness can break down paint, stain, and even wood or composite material underneath. Black mold streaks in particular are a sign the growth has settled in, so it's worth clearing rather than ignoring.",
  },
  {
    q: "How much does soft washing cost?",
    a: "It depends on the size of your home, how many stories, and how much growth needs to come off. Henry's doesn't use generic square-foot pricing — we give free on-site quotes, so you'll know your exact price before we begin. For most Springfield-area homes the total is modest next to the cost of repainting or replacing siding.",
  },
  {
    q: "Can I clean siding myself?",
    a: "For a small, single-story, lightly affected area, a careful DIY soft wash can work — as long as you use the right diluted mix, keep pressure low, and rinse your landscaping thoroughly. For tall walls, heavy growth, or anything above the first floor, a professional is safer and gets a more thorough, even result without the risk of streaking or damage.",
  },
  {
    q: "Will high pressure remove the algae?",
    a: "It might knock the visible growth off, but high pressure drives water behind siding panels, can crack vinyl, and splinters wood. It also doesn't kill the organism at the root, so the green comes right back. Soft washing treats the growth itself, which is why it's the right method for siding.",
  },
];

export default function BlogRemoveAlgaeMoldFromSiding() {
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
              <span className="text-background-100/50">Algae &amp; Mold on Siding</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-leaf-line text-[13px]" />
              </span>
              Homeowner Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              How to Remove Green Algae and Mold From Your Siding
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
                Sep 29, 2026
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
              alt="Weathered siding with green algae and black mold streaks in Springfield, MO before soft washing"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            That faint green tint creeping up the north side of the house. The
            black streaks running down under the gutters. It shows up almost
            overnight every spring, and if you've tried scrubbing it away with a
            hose and a brush, you already know it comes right back. Here's what's
            actually growing on your siding — and the right way to get rid of it
            for good.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why algae and mold grow on your siding
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Algae and mold are simple organisms that need just two things to
            thrive: moisture and a surface to cling to. Around Springfield and
            the greater Ozarks, both are in generous supply.
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_GROWS.map((r) => (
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
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            Green growth is usually algae. Streaky black or dark gray patches
            are a form of mildew or mold. Either way, the underlying cause is the
            same — a damp surface that never fully dries.
          </p>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why you should not blast it off with high pressure
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            The instinct is to rent a pressure washer and hit the wall with full
            force. On siding, that's one of the most common — and most expensive
            — mistakes homeowners make.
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
                  High pressure is the wrong tool for siding
                </h3>
                <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                  A pressure wand can force water behind vinyl panels, crack and
                  chip siding, strip paint, and splinter wood. Worse, it only
                  knocks the growth loose instead of killing it — so the green
                  comes back faster than before. <strong>Soft washing</strong>{" "}
                  uses low pressure and a cleaning solution that treats the
                  organism at the root, which is why it's the recommended method
                  for vinyl, wood, and composite siding alike.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            The step-by-step soft-wash process
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            If you're tackling a small, manageable area yourself, this is the
            safe approach — start mild, work carefully, and never increase the
            pressure:
          </p>
          <div className="mt-7 space-y-4">
            {HANDLE_DIY.map((m) => (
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

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            When it's time to call a professional in Springfield, MO
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            DIY soft washing works for a small patch you can reach safely. But
            there's a point where it's smarter to hand it off:
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Growth covers large areas or more than one wall of the house.",
              "The siding is two or more stories up, or over uneven ground.",
              "You see heavy black mold streaks rather than light green algae.",
              "Delicate plants, a deck, or painted trim sit right under the wall.",
              "You want it done evenly, in one visit, without streaks or damage.",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed">
                <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                  <i className="ri-checkbox-circle-line text-[20px]" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            A pro soft wash uses the right mix, the right dwell time, and low
            pressure matched to your siding material — so the growth is killed
            without harm to the surface. Reaching tall walls and protecting the
            landscaping around them is also far safer with an insured crew than
            a ladder and a sprayer.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Curious what else we handle around the 417? Take a look at our{" "}
            <Link to="/#services" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              soft-wash house washing and exterior services
            </Link>
            , browse more{" "}
            <Link to="/blog" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              homeowner guides on the blog
            </Link>
            , or head to our{" "}
            <Link to="/#quote" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              free quote page
            </Link>{" "}
            when you're ready. We serve Springfield, Ozark, Nixa, and the
            surrounding Ozarks.
          </p>

          {/* Section 5 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How to prevent algae and mold from coming back
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Once the siding is clean, a little prevention goes a long way toward
            keeping it that way through the next humid Missouri summer:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PREVENT.map((r) => (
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
              Green streaking your siding?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Get a free, honest on-site quote from Henry's Window Cleaning.
              We'll soft-wash the algae and mold off safely — no high pressure,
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