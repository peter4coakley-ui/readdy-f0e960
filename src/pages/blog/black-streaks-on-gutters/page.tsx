import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const COVER_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/3a6d72f5-40cf-4b67-bbeb-2c6a9a2bd4fc_compressed_759955134_122099016249415262_1586258112362187039_n.webp";

const WHAT_THEY_ARE = [
  {
    icon: "ri-contrast-drop-2-line",
    title: "Oxidation on the gutter face",
    body:
      "Aluminum gutters chalk and oxidize as they age. That oxidized layer holds onto everything that runs over it, and it reads as a dull dark band rather than a stain you can point to.",
  },
  {
    icon: "ri-leaf-line",
    title: "A biofilm of algae and mold",
    body:
      "The Ozarks humidity keeps the shaded face of a gutter damp long after rain. Algae and mold grow in that film — which is why the streaks come back in the same places every year.",
  },
  {
    icon: "ri-road-map-line",
    title: "Road grime and shingle runoff",
    body:
      "Water leaves the roof carrying grit and dark sediment, and street spray adds to it on anything near a driveway or a busy road. It all runs down the gutter face and dries there.",
  },
  {
    icon: "ri-layout-row-line",
    title: "Why it stripes instead of covering evenly",
    body:
      "The water doesn't sheet off a gutter — it channels. It runs at seams, hangers and low spots, so the deposit builds in vertical bands. That's the tiger striping everyone recognizes.",
  },
];

const BRIGHTENING_STEPS = [
  {
    step: "01",
    title: "Look at the gutter first",
    body:
      "Before anything gets sprayed we check the material, the coating and the condition of the face. A gutter that's already chalky or failing gets a different conversation than one that's just dirty.",
  },
  {
    step: "02",
    title: "Match the chemistry to the surface",
    body:
      "The mix that lifts oxidation and organic growth on an aluminum face isn't the same as what goes on siding. We match the detergent to what's actually in front of us rather than using one jug for the whole property.",
  },
  {
    step: "03",
    title: "Let it dwell",
    body:
      "The product needs time to break down the bonded layer. Rushing this step is why some gutter washes look the same after as before — spray and immediate rinse doesn't treat anything.",
  },
  {
    step: "04",
    title: "Hand-scrub the face",
    body:
      "This is the part that actually removes the stripes. The length of the gutter is scrubbed by hand, working the oxidation and biofilm off the face rather than hoping a chemical alone will do it.",
  },
  {
    step: "05",
    title: "Rinse, and check it in daylight",
    body:
      "We rinse the treated face and the surrounding surfaces, then look at the run again before we move on. If a section didn't come clean, it gets a second pass instead of being left half-done.",
  },
  {
    step: "06",
    title: "Final walk-through",
    body:
      "Plants, windows, siding and walkways get inspected with you at the end. Anything the work touched gets checked before we pack up.",
  },
];

const NOT_THE_FIX = [
  {
    title: "The gutter is failing, not just dirty",
    body:
      "If the face is sagging, separating at the seams, or the coating has worn through to bare metal, brightening only makes a worn gutter look cleaner. It doesn't fix the failure, and it won't hold long.",
  },
  {
    title: "Rust has gone through",
    body:
      "Brightening removes oxidation and biofilm. It doesn't reverse corrosion. Once rust has pitted through the metal, the honest answer is repair or replacement — which isn't work we do.",
  },
  {
    title: "The problem is inside the gutter",
    body:
      "Black streaks on the face and standing water or plants growing in the channel are two different problems. We brighten and wash the exterior face; we don't clean out gutter interiors.",
  },
];

const KEEP_IT_CLEAN = [
  {
    icon: "ri-calendar-check-line",
    title: "Pair it with the house wash",
    body:
      "Brightening is included with a house wash, so the gutter face gets dealt with on the same visit the siding does. Doing them separately is how you end up with a clean wall and a striped gutter beside it.",
  },
  {
    icon: "ri-filter-3-line",
    title: "Deal with the source of the runoff",
    body:
      "If one run of gutter stripes badly every year while the rest stays reasonable, something above it is shedding. Looking at what's washing down that section is more useful than washing it more often.",
  },
  {
    icon: "ri-sun-line",
    title: "Don't wait for a full season of baking",
    body:
      "The longer a deposit sits and gets baked by summer sun, the more of it becomes part of the surface. Catching it earlier means less scrubbing and a better result.",
  },
  {
    icon: "ri-file-text-line",
    title: "Ask what's being used",
    body:
      "A quote that just says \"gutter cleaning\" tells you nothing about whether the face is being treated or hosed. Ask whether the oxidation is actually being removed and whether it's hand-scrubbed.",
  },
];

const ASK_BEFORE_BOOKING = [
  "Are you brightening the gutter face, or only rinsing it off?",
  "Is the gutter face hand-scrubbed, or is it a spray-and-rinse?",
  "Is gutter brightening included with the house wash, or is it a separate line?",
  "What happens if a section doesn't come clean on the first pass?",
  "Are you insured, and do you walk the property with me before and after?",
  "Do you clean the inside of the gutters, or only the exterior face?",
];

const FAQS = [
  {
    q: "Do you clean the inside of the gutters too?",
    a: "No. Gutter brightening is an exterior face wash — it treats and removes the black striping and oxidation on the outside of the gutter. We don't clean out gutter interiors, repair gutters or do roofing work, so if the channel is clogged or the run is failing, that needs a different trade.",
  },
  {
    q: "Is brightening included in the Curb Appeal package?",
    a: "No. Curb Appeal (from $189) covers exterior window cleaning, a screen wipe-down, sill and frame detail and a front-door glass polish. Gutter face brightening is bundled with the house wash — the Full Exterior package (from $429) includes soft-wash house washing, interior and exterior windows, gutter face brightening, a driveway and sidewalk pass and a walk-through.",
  },
  {
    q: "How often does a gutter face need brightening?",
    a: "It follows the house wash rather than a fixed schedule — most homes here get washed on a roughly yearly cadence, and the gutter face comes with it. Shaded walls, heavy tree cover and anything close to a busy road will stripe faster than a sun-exposed run.",
  },
  {
    q: "Will the brightening damage the gutter coating?",
    a: "The treatment is matched to the material and the condition of the face, and we inspect the gutter before we start. If the coating is already worn or the metal is corroding, we'll tell you that before the work rather than after — brightening is a cosmetic fix and won't restore a worn finish.",
  },
];

export default function BlogBlackStreaksOnGutters() {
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
              <span className="text-background-100/50">Gutters</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-lightbulb-line text-[13px]" />
              </span>
              Homeowner Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              Why Your Gutters Have Black Streaks{" "}
              <span className="italic text-accent-300">(and How to Fix It)</span>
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
                Nov 11, 2026
              </span>
            </div>
          </div>
        </section>

        {/* Cover image */}
        <div className="w-full max-w-4xl mx-auto px-6 md:px-10 -mt-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-background-200">
            <img
              src={COVER_IMAGE}
              alt="House exterior after a soft wash with the siding and gutter line cleaned by Henry's in Springfield, Missouri"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            The black stripes running down the face of a gutter are oxidation,
            dirt and a biofilm of algae, mold and road grime — not loose dirt
            sitting on top of the metal. That's why a garden hose, a rainstorm or
            a quick rinse never clears them: the discoloration is bonded to the
            surface and has to be treated with the right chemistry and
            hand-scrubbed before it lifts. High pressure is the wrong tool for
            it. Henry's handles gutter brightening as a hand-scrubbed face wash,
            and it's included with a house wash.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What the black streaks actually are
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            It's not one substance, which is why no single product clears it. A
            gutter face collects four things at once:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHAT_THEY_ARE.map((f) => (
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
            Why rinsing and rain never remove them
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            A hose moves anything that's sitting loose. Gutter striping isn't
            sitting loose — by the time you can see it clearly, the deposit has
            dried, baked and bonded into the oxidized layer on the face. Water
            runs over the top of it and keeps going.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Rain makes it worse in one specific way: it's the delivery system.
            Every storm carries more grit and sediment off the roof and lays
            another thin coat onto the same channel of water. That's why the
            stripes deepen over a season instead of gradually fading.
          </p>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why high pressure can make it worse
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            It's the intuitive move — put a pressure washer on the stripe and
            blast it off. On an aluminum gutter face it's the wrong instinct, for
            a few practical reasons:
          </p>
          <ul className="mt-6 space-y-4">
            <li className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed">
              <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                <i className="ri-close-circle-line text-[20px]" />
              </span>
              <span>
                <strong className="font-semibold text-foreground-900">
                  It drives water where it shouldn't go.
                </strong>{" "}
                High pressure at a gutter seam pushes water behind the face and
                under the roofing edge — into the exact area you were trying to
                keep dry.
              </span>
            </li>
            <li className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed">
              <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                <i className="ri-close-circle-line text-[20px]" />
              </span>
              <span>
                <strong className="font-semibold text-foreground-900">
                  It can strip the finish.
                </strong>{" "}
                Old gutter coatings are already thin and chalky. Blast the
                oxidized layer off and you're left with bare, uneven metal that
                discolors faster than what you started with.
              </span>
            </li>
            <li className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed">
              <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                <i className="ri-close-circle-line text-[20px]" />
              </span>
              <span>
                <strong className="font-semibold text-foreground-900">
                  It doesn't kill the growth.
                </strong>{" "}
                Pressure removes what's visible on the surface. The algae and
                mold still rooted in the film come back on the next damp stretch
                — usually within weeks.
              </span>
            </li>
          </ul>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            This is the same reason we{" "}
            <Link
              to="/blog/soft-washing-vs-pressure-washing"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              soft wash most exterior surfaces
            </Link>{" "}
            instead of blasting them. Chemistry first, pressure only where the
            surface calls for it — concrete, not a gutter face.
          </p>

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What gutter brightening actually involves
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            "Brightening" gets used loosely, so here's literally what the process
            is when we do it:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BRIGHTENING_STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl bg-background-100/70 border border-background-200 p-6"
              >
                <div className="text-[11px] tracking-[0.22em] uppercase text-foreground-500 font-semibold">
                  {s.step}
                </div>
                <h3 className="mt-2 font-heading text-lg font-semibold text-foreground-950">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-sm text-foreground-700 leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            The hand-scrub step is the one that matters. A treated face that gets
            rinsed without being worked usually looks better than it did and
            still not clean — which is the most common way people end up
            disappointed with a gutter wash.
          </p>

          {/* Section 5 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            When brightening is not the answer
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            We'd rather say this up front than take a job that won't hold. Three
            situations where a face wash isn't the fix:
          </p>
          <div className="mt-7 space-y-4">
            {NOT_THE_FIX.map((s) => (
              <div
                key={s.title}
                className="flex gap-4 p-5 rounded-2xl bg-background-100/70 border border-background-200/70"
              >
                <span className="shrink-0 w-10 h-10 rounded-full bg-background-50 text-primary-700 border border-background-200 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-error-warning-line text-[18px]" />
                  </span>
                </span>
                <div>
                  <h3 className="font-heading text-base md:text-lg font-semibold text-foreground-950">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                    {s.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            If the issue is growth on the wall rather than the gutter, that's a
            house wash problem and we cover it in{" "}
            <Link
              to="/blog/remove-algae-mold-from-siding"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              removing green algae and mold from siding
            </Link>
            .
          </p>

          {/* Section 6 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How it fits with a house wash
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Gutter face brightening is included with the house wash — it isn't a
            line item you have to remember to add. That's deliberate: a washed
            wall with a striped gutter above it looks unfinished, and the gutter
            face takes the same runoff the wall does.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            In practice it's one visit. We soft wash the siding, clean the
            interior and exterior windows, brighten the gutter face, run a pass
            over the driveway and sidewalks, and walk the property with you at
            the end. The Full Exterior package covers all of that from $429 for a
            1,800 sqft home, and Curb Appeal from $189 is the exterior-window-only
            version. Starting prices reflect typical single-story residential
            jobs — final pricing moves with square footage, height, access and
            condition. You can see the breakdown in our{" "}
            <Link
              to="/blog/house-washing-cost-springfield-mo"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              house washing cost guide
            </Link>
            .
          </p>

          <div className="mt-7 rounded-2xl border border-accent-300/60 bg-accent-100/70 p-6">
            <div className="flex gap-4">
              <span className="shrink-0 w-10 h-10 rounded-full bg-accent-500 text-foreground-950 flex items-center justify-center">
                <span className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-information-line text-[18px]" />
                </span>
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground-950">
                  What we don't do
                </h3>
                <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                  We brighten and wash the exterior face of the gutter. We don't
                  clean out gutter interiors, repair or reseal gutters, or do
                  roofing work. If your issue is a clogged channel or a failing
                  run, that's a different trade and we'll say so.
                </p>
              </div>
            </div>
          </div>

          {/* Section 7 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How to keep the streaks from coming straight back
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            You can't stop a roof from shedding, but you can stop the striping
            from getting ahead of you:
          </p>
          <div className="mt-7 space-y-4">
            {KEEP_IT_CLEAN.map((p) => (
              <div
                key={p.title}
                className="flex gap-4 p-5 rounded-2xl bg-background-50 border border-background-200/70"
              >
                <span className="shrink-0 w-11 h-11 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center">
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

          {/* Section 8 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What to ask before you book
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            If you're comparing quotes, these six questions separate a real
            brightening job from a rinse with a fancy name:
          </p>
          <ul className="mt-6 space-y-3">
            {ASK_BEFORE_BOOKING.map((q) => (
              <li
                key={q}
                className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed"
              >
                <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                  <i className="ri-question-line text-[20px]" />
                </span>
                {q}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            A crew that can answer all six without hesitating is usually the one
            whose before-and-afters match what you see in person. Ours are on the{" "}
            <Link
              to="/#before-after"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              before and after gallery
            </Link>{" "}
            if you want to see the work first.
          </p>

          {/* FAQ */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Quick answers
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
            More general questions about how we work, what we use and how
            estimates go are answered on the{" "}
            <Link
              to="/faq"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              full FAQ page
            </Link>
            .
          </p>

          {/* CTA */}
          <div className="mt-14 rounded-3xl bg-primary-900 text-background-50 p-8 md:p-10">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold leading-tight tracking-tight">
              Not sure how bad your gutters are?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Text a couple of photos of the worst run and your zip code and
              we'll give you a straight answer on whether brightening will do it
              — free, same day, no pressure. We serve Springfield, Ozark, Nixa,
              Republic, Battlefield, Willard, Rogersville, Strafford, Fair Grove,
              Clever, Billings and Highlandville, with free travel within 25
              miles of Springfield.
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