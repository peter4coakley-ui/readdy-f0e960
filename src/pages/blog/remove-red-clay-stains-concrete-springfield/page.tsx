import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const COVER_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/d8fd238b-c9e7-4dbf-97a8-a1dd5deebd69_compressed_760708199_122098901919415262_8535645695530874821_n.webp";

const CLAY_FACTS = [
  {
    icon: "ri-contrast-drop-line",
    title: "It's iron, not just dirt",
    body:
      "Ozarks red clay carries iron. That iron is what stains — it doesn't sit on top of the slab like dust and dust off with a hose. It binds to the surface and leaves a rust-toned shadow behind.",
  },
  {
    icon: "ri-blur-off-line",
    title: "The particles are tiny",
    body:
      "Clay is fine enough to slip into the pores and micro-texture of poured concrete. Once it's in there, a broom and a garden hose move the top layer and nothing else.",
  },
  {
    icon: "ri-sun-line",
    title: "Heat sets it",
    body:
      "A summer afternoon on a south-facing driveway bakes the clay onto the slab. The longer it sits in sun, the harder it is to lift — which is why a fresh stain and a two-month-old stain behave completely differently.",
  },
  {
    icon: "ri-footprint-line",
    title: "Tires and shoes push it in",
    body:
      "Driving over a clay-covered driveway, or walking it into the garage floor, grinds the particles deeper instead of leaving them where they landed.",
  },
];

const FIRST_HOUR = [
  "Rinse the area with a hose before the clay dries. Water now is worth ten minutes of scrubbing later.",
  "Blot what you can with an old towel or rag. Blotting lifts clay; wiping just spreads it into a thin film across clean concrete.",
  "Keep the stain wet until you can deal with it. A quick spray every so often is enough — you're buying yourself time.",
  "Do not dry brush it. A stiff broom on dry clay polishes the iron into the pores and makes the shadow permanent.",
];

const STEPS = [
  {
    icon: "ri-brush-2-line",
    title: "Clear the area",
    body:
      "Move vehicles, mats, toys and furniture off the slab. Sweep off loose dirt, leaves and grit first so you're not grinding debris around with the cleaning head.",
  },
  {
    icon: "ri-plant-line",
    title: "Pre-wet concrete and plants",
    body:
      "Wet the concrete so detergent doesn't flash-dry, and wet the grass, mulch and shrubs along the edge so runoff is diluted. On a hot day, keep the surface wet as you work.",
  },
  {
    icon: "ri-focus-3-line",
    title: "Test a small hidden spot",
    body:
      "Pick an inconspicuous square — behind the trash cans, near the garage corner — and run your whole process there first. Check the result dry before you commit to the whole driveway.",
  },
  {
    icon: "ri-drop-line",
    title: "Apply a clay / organic-soil detergent",
    body:
      "Use a detergent made for clay and organic soil staining, mixed exactly as the label says. Follow the product's own directions for dwell time, dilution and surface compatibility — every manufacturer is different.",
  },
  {
    icon: "ri-timer-line",
    title: "Let it dwell",
    body:
      "Give the detergent the time the label calls for. This is the step people skip, and it's the step that does the actual work on iron-rich clay. If it dries out, re-apply. Never let it dry on the slab.",
  },
  {
    icon: "ri-grid-line",
    title: "Clean with a surface cleaner",
    body:
      "A surface cleaner gives you an even pass with consistent distance and pressure, which is what prevents the zebra striping you get from waving a wand back and forth. Overlap each pass.",
  },
  {
    icon: "ri-water-flash-line",
    title: "Rinse and repeat",
    body:
      "Rinse thoroughly, let it dry, then look at it in daylight. One pass handles fresh clay. Baked-in stains often need a second application — repeating is normal, not a sign you did it wrong.",
  },
];

const MAKES_WORSE = [
  {
    icon: "ri-close-circle-line",
    title: "Dry brushing",
    body:
      "Grinding a dry broom across red clay pushes iron deeper into the pores. It looks better for about an hour, then the shadow comes right back.",
  },
  {
    icon: "ri-sip-line",
    title: "Holding the nozzle too close",
    body:
      "Parking a high-pressure tip inches from concrete can etch the surface and blow out the cream layer, leaving a permanent rough patch that holds dirt even better than before.",
  },
  {
    icon: "ri-flask-line",
    title: "Harsh acid on the wrong material",
    body:
      "Strong acids can damage sealers, kill plants, and etch some decorative finishes. Surfaces are not all interchangeable — the chemistry has to match the material.",
  },
  {
    icon: "ri-leaf-line",
    title: "Ignoring the runoff",
    body:
      "Dirty clay water pushed toward plants, mulch beds or a storm drain causes real damage downstream. Control where the water goes before you start.",
  },
];

const PRO_CASES = [
  "The stain has been there for months and has baked in through a full summer.",
  "It covers a large area — a whole driveway, a long sidewalk, or a commercial lot.",
  "There's oil or grease mixed in with the clay, which needs a different treatment.",
  "It's stamped, colored or decorative concrete where pressure and chemistry both matter.",
  "The stain keeps coming back because runoff is carrying new clay onto the slab every rain.",
];

const FAQS = [
  {
    q: "Can I use bleach on red clay stains?",
    a: "Bleach is not the right tool for iron-based clay staining. It's built for organic growth like algae and mildew, and on clay it can lighten the surrounding concrete unevenly while doing little to the iron. Always test a small hidden area first, and if the surface is colored, stamped or sealed, call to confirm before applying anything.",
  },
  {
    q: "Does pressure washing alone remove red clay?",
    a: "Usually not completely. High pressure moves the loose surface clay, but the iron that has bonded into the pores needs a detergent to lift it. Most of the time the real fix is chemistry plus even pressure — hot water and the right detergent with a surface cleaner pass rather than blasting one spot harder.",
  },
  {
    q: "Will cleaning damage stamped concrete?",
    a: "It can if it's done wrong. Stamped and decorative concrete often has a sealer, a release agent and a colored surface, all of which are sensitive to pressure and to the wrong chemistry. This is exactly the kind of surface to have inspected and tested first rather than treated like a plain driveway.",
  },
  {
    q: "How often should a driveway be cleaned?",
    a: "It depends on your slope, shade, tree cover and how much clay runoff reaches the slab. Homes at the bottom of a hill or below a bare bank tend to need it more often. The practical rule is to clean before the stain bakes in — once it's gone through a full summer of sun, it takes more work to reverse.",
  },
];

export default function BlogRemoveRedClayStainsConcrete() {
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
              <Link
                to="/blog"
                className="hover:text-background-50 cursor-pointer"
              >
                Blog
              </Link>
              <span className="w-3 h-3 flex items-center justify-center">
                <i className="ri-arrow-right-s-line text-[12px]" />
              </span>
              <span className="text-background-100/50">Red Clay Stains</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-road-map-line text-[13px]" />
              </span>
              How-To Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              How to Remove Red Clay Stains from Concrete in{" "}
              <span className="italic text-accent-300">Springfield</span>
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-background-100/70">
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center text-accent-300">
                  <i className="ri-user-3-line text-[14px]" />
                </span>
                Henry's Window Cleaning &amp; Pressure Washing
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center text-accent-300">
                  <i className="ri-calendar-line text-[14px]" />
                </span>
                Oct 28, 2026
              </span>
            </div>
          </div>
        </section>

        {/* Cover image */}
        <div className="w-full max-w-4xl mx-auto px-6 md:px-10 -mt-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-background-200">
            <img
              src={COVER_IMAGE}
              alt="Commercial exterior and concrete forecourt cleaned by Henry's in the Springfield, MO area"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            Red clay in the Ozarks is iron-rich, and it bonds to concrete fast.
            Rinse it off before it dries, never scrub it in dry, and use a
            detergent made for clay and organic soil with a surface cleaner and
            hot water instead of blasting one spot with high pressure. Rinse,
            let it dry, and repeat if the shadow is still there. If the stain
            has baked in for months, or covers a big area, call a pro.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why red clay is different from ordinary dirt
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Anyone who has lived through a 417 spring knows the routine: rain
            comes down a bare bank, the driveway turns orange, and by evening
            it's a stain. Here's why it behaves so differently from the dust
            and pollen that wash right off:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CLAY_FACTS.map((f) => (
              <div
                key={f.title}
                className="p-6 rounded-2xl bg-background-50 border border-background-200/70"
              >
                <span className="w-10 h-10 rounded-full bg-secondary-100 text-secondary-900 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className={`${f.icon} text-[18px]`} />
                  </span>
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground-950">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                  {f.body}
                </p>
              </div>
            ))}
          </div>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What to do in the first hour
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            The first hour decides whether you're dealing with a rinse or a
            restoration. If you catch it early:
          </p>
          <ul className="mt-6 space-y-3">
            {FIRST_HOUR.map((t) => (
              <li
                key={t}
                className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed"
              >
                <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                  <i className="ri-checkbox-circle-line text-[20px]" />
                </span>
                {t}
              </li>
            ))}
          </ul>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            A step-by-step homeowner method
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            If the stain has already set, this is the sequence that actually
            works. Read your product labels — dilution, dwell time and surface
            compatibility vary by manufacturer, and the label wins over anything
            here.
          </p>
          <div className="mt-7 space-y-4">
            {STEPS.map((s) => (
              <div
                key={s.title}
                className="flex gap-4 p-5 rounded-2xl bg-background-50 border border-background-200/70"
              >
                <span className="shrink-0 w-11 h-11 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className={`${s.icon} text-[20px]`} />
                  </span>
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground-950">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                    {s.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What makes a clay stain worse
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Most "nothing will get this out" driveways got that way from one of
            these four mistakes:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MAKES_WORSE.map((m) => (
              <div
                key={m.title}
                className="p-6 rounded-2xl bg-background-100/70 border border-background-200/70"
              >
                <span className="w-10 h-10 rounded-full bg-background-50 text-primary-700 border border-background-200 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className={`${m.icon} text-[18px]`} />
                  </span>
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground-950">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                  {m.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-7 rounded-2xl border border-accent-300/60 bg-accent-100/70 p-6">
            <div className="flex gap-4">
              <span className="shrink-0 w-10 h-10 rounded-full bg-accent-500 text-foreground-950 flex items-center justify-center">
                <span className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-alert-line text-[18px]" />
                </span>
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground-950">
                  The most expensive mistake is impatience
                </h3>
                <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                  Ten seconds of holding a pressure tip an inch off the slab can
                  scar concrete permanently. Etching, blown-out cream, chipped
                  decorative edges — none of that can be cleaned back. If a
                  stain won't lift with chemistry and an even pass, more
                  pressure is not the answer.
                </p>
              </div>
            </div>
          </div>

          {/* Section 5 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            When to call a pro
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            DIY is genuinely fine on a fresh stain and a plain slab. These are
            the situations where a pro pays for itself:
          </p>
          <ul className="mt-6 space-y-3">
            {PRO_CASES.map((t) => (
              <li
                key={t}
                className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed"
              >
                <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                  <i className="ri-checkbox-circle-line text-[20px]" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            A hot-water machine lifts clay and oil far more effectively than a
            cold-water rental unit, and a surface cleaner keeps the pass even so
            you don't trade a stain for stripes. If you want the background on
            what concrete cleaning generally runs in this area, read our{" "}
            <Link
              to="/blog/pressure-washing-cost-springfield-mo"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              pressure washing cost guide
            </Link>{" "}
            — and if you're not sure whether your concrete needs pressure or
            chemistry, our{" "}
            <Link
              to="/blog/soft-washing-vs-pressure-washing"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              soft washing vs pressure washing guide
            </Link>{" "}
            explains where each one belongs.
          </p>

          {/* Section 6 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How Henry's handles concrete and driveways
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Our concrete service is hot-water surface cleaning built to lift red
            clay, oil, moss and organic staining — the exact mix of problems an
            Ozarks driveway collects. In practice, a visit looks like this:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                t: "Inspect first",
                d: "We look at the material, the sealer, the plants and the drainage before any water starts moving.",
              },
              {
                t: "Match the chemistry",
                d: "Eco-friendly detergents chosen for the surface and the stain type — no one-product-fits-everything approach.",
              },
              {
                t: "Surface cleaner passes",
                d: "Even overlapping passes for a uniform finish, plus targeted oil stain treatment where it's needed.",
              },
              {
                t: "Post-clean rinse",
                d: "Everything rinsed down and the runoff controlled so it isn't pushed into beds or drains.",
              },
              {
                t: "Final walk-through",
                d: "We walk the slab with you and handle anything you spot before we pack up.",
              },
              {
                t: "Free, firm estimate",
                d: "On-site, or from a couple of photos you text over. Firm and honored for 30 days.",
              },
            ].map((c, i) => (
              <div
                key={c.t}
                className="rounded-2xl bg-background-100/70 border border-background-200 p-5"
              >
                <div className="text-[11px] tracking-[0.22em] uppercase text-foreground-500 font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="mt-2 font-heading text-base font-semibold text-foreground-950">
                  {c.t}
                </div>
                <p className="mt-1.5 text-sm text-foreground-700 leading-relaxed">
                  {c.d}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            We're locally owned by Dylan Henry, family operated and fully
            insured, based in Ozark, Missouri, and we serve Springfield, Ozark,
            Nixa, Republic, Battlefield, Willard, Rogersville, Strafford, Fair
            Grove, Clever, Billings and Highlandville — with free travel within
            25 miles of Springfield. Take a look at{" "}
            <Link
              to="/#services"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              all our exterior cleaning services
            </Link>{" "}
            if you want to see the rest of what we handle.
          </p>

          {/* Section 7 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Preventing the next stain
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Cleaning solves today. These three things solve next spring:
          </p>
          <div className="mt-7 space-y-4">
            {[
              {
                icon: "ri-landscape-line",
                title: "Fix the runoff or grading",
                body:
                  "If water sheets off a bare bank, a gravel bed or a mulch slope directly onto the concrete, you'll get the same stain every hard rain. Redirecting that water — a shallow swale, a gravel apron, a downspout extension — stops the supply instead of chasing the result.",
              },
              {
                icon: "ri-home-4-line",
                title: "Keep gutters and downspouts clear",
                body:
                  "A clogged gutter dumps a concentrated stream right onto the slab, and it carries whatever the roof picked up. Clearing them before storm season costs almost nothing compared to restoring the concrete.",
              },
              {
                icon: "ri-calendar-check-line",
                title: "Clean before it bakes in",
                body:
                  "A stain that's a week old comes off in one pass. The same stain after a full summer of sun may need two or three. Cleaning on the front end is the whole game with iron-rich clay.",
              },
            ].map((p) => (
              <div
                key={p.title}
                className="flex gap-4 p-5 rounded-2xl bg-background-50 border border-background-200/70"
              >
                <span className="shrink-0 w-11 h-11 rounded-full bg-secondary-100 text-secondary-900 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className={`${p.icon} text-[20px]`} />
                  </span>
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground-950">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                    {p.body}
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
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            Still have a question about your specific surface? The{" "}
            <Link
              to="/faq"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              full FAQ page
            </Link>{" "}
            covers how we work, what we use, and how estimates go.
          </p>

          {/* CTA */}
          <div className="mt-14 rounded-3xl bg-primary-900 text-background-50 p-8 md:p-10">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold leading-tight tracking-tight">
              Let's get that orange out of your concrete
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Send us a photo and we'll give you a firm estimate — or we'll come
              look at it in person. Free, honored for 30 days, no pressure. Text
              and photo estimates are welcome, and we're always open.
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
                className="inline-flex items-center justify-center gap-2 border border-background-50/30 hover:bg-background-50/10 text-background-50 font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-phone-line text-[15px]" />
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