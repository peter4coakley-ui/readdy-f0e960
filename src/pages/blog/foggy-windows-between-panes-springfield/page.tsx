import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import { FEATURED_GLASS } from "@/mocks/images";

const HOW_IT_FAILS = [
  {
    icon: "ri-stack-line",
    title: "Two or three panes, one sealed assembly",
    body:
      "A modern double- or triple-pane window isn't two pieces of glass with air between them. It's a factory-sealed unit — glass, a metal or foam spacer around the perimeter, and desiccant inside that spacer to absorb whatever moisture was in the air when it was built.",
  },
  {
    icon: "ri-link-unlink",
    title: "The perimeter seal is the weak point",
    body:
      "That seal is what keeps the airspace dry. It takes heat cycling, UV, and the constant expansion and contraction of an Ozarks year — ninety-five in July, single digits in January. Eventually the sealant loses adhesion at an edge.",
  },
  {
    icon: "ri-drop-line",
    title: "Moisture gets in and stays",
    body:
      "Once the seal opens, outside air reaches the airspace. That air carries humidity. It condenses on the inside of the cooler pane and the desiccant saturates, and from then on the unit is holding water instead of keeping it out.",
  },
  {
    icon: "ri-contrast-drop-line",
    title: "What you actually see",
    body:
      "Early on it's a faint haze or a milky patch near one corner. Later it's visible droplets, a white film across the whole pane, or a cloudy look that changes with the weather — worse on a cold morning, better once the sun has been on it a while.",
  },
];

const WHY_FOOLS = [
  {
    title: "The outside cleans up perfectly",
    body:
      "This is what makes it convincing. We squeegee the exterior, the dirt lifts, the glass looks transformed — and the haze is still sitting there in the same shape it was before. A clean pane makes a failing one more obvious, not less.",
  },
  {
    title: "A wet pane looks clear for a minute",
    body:
      "Water on the surface temporarily hides the film behind it, so a window that's just been washed can look great while it's still wet and cloudy again five minutes later. That's the tell, and it's worth watching for before you call anyone.",
  },
  {
    title: "It's the same thing people call dirt",
    body:
      "Nobody's first instinct is \"the sealed unit failed.\" The first instinct is that the window is dirty, or that the last crew did a bad job — which is understandable, and the reason we'd rather explain this than sell a second cleaning.",
  },
];

const SURFACE_VS_INSIDE = [
  {
    icon: "ri-check-double-line",
    title: "It's on the surface if…",
    body:
      "It responds. Mineral spotting and hard-water film sit on the glass and come off with the right treatment — an acid-based product matched to the deposit, a dwell, and a second pass. It fades or disappears rather than holding its exact shape.",
  },
  {
    icon: "ri-close-line",
    title: "It's inside if…",
    body:
      "A squeegee pass on both faces leaves it completely untouched. The glass on both sides is clean to the touch and dry, and the haze is unchanged in the same spot. Nothing you put on the surface can reach it.",
  },
  {
    icon: "ri-focus-3-line",
    title: "The edge clue",
    body:
      "Look at the border of the pane. A failing seal usually shows a hard line — a crisp edge where the fog stops — or a blotchy patch that hasn't moved between visits. Surface film spreads more evenly and has soft edges where the squeegee travelled.",
  },
];

const REPLACE_OR_LIVE = [
  {
    title: "How much you actually look through it",
    body:
      "A hazy spare-bedroom window is a cosmetic annoyance. The same haze across the main living-room wall is something you stare at every evening and it changes how the whole room feels. That distinction matters more than the size of the pane.",
  },
  {
    title: "Whether the haze is climbing",
    body:
      "A small milky patch in one corner can sit unchanged for a long time. Haze that has crept across the pane, or water visibly pooled along the bottom edge, is a unit that's getting worse rather than settling.",
  },
  {
    title: "Whether the rest of the unit is sound",
    body:
      "If the frame, trim and sash are in good shape, the sealed unit is a straightforward swap for a glass shop. If the frame itself is failing or the opening has water damage, that's a bigger conversation and worth pricing before deciding.",
  },
  {
    title: "What it's costing you in the meantime",
    body:
      "A foggy unit still keeps weather out — it's a clarity problem, not usually a leak. But it does block light and it does make a room feel dimmer than it is, which is often the thing that finally pushes people to replace it.",
  },
];

const FAQS = [
  {
    q: "Can foggy windows be cleaned from the outside?",
    a: "No. The haze is inside the sealed unit — in the airspace between the panes — not on the glass. A squeegee, a scraper, a cleaner or a different technique all work on the surface, and the surface isn't where the problem is. That's why a window that's been professionally cleaned can still look foggy afterwards.",
  },
  {
    q: "Will the haze get worse over time?",
    a: "Once moisture is in the airspace, it stays there — the unit doesn't dry itself out and it doesn't reseal on its own. In practice that usually means the fogging keeps showing up, and often spreads from where it started. How quickly that happens varies by the window, the sun exposure and the season, so we won't put a timeline on it. What we can do is point out which panes are already showing it.",
  },
  {
    q: "Do you replace the glass?",
    a: "No. Glass replacement and resealing sealed units are a different trade — a glass shop or window company does that work. We clean windows, and we'll tell you plainly when a pane is failing rather than take a booking that won't change anything.",
  },
];

export default function BlogFoggyWindowsBetweenPanes() {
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
              <span className="text-background-100/50">Windows</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-lightbulb-line text-[13px]" />
              </span>
              Homeowner Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              Foggy Windows in Springfield, MO:{" "}
              <span className="italic text-accent-300">
                Why Cleaning Won&apos;t Fix It
              </span>
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-background-100/70">
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center text-accent-300">
                  <i className="ri-user-3-line text-[14px]" />
                </span>
                Henry's Window Cleaning LLC
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center text-accent-300">
                  <i className="ri-calendar-line text-[14px]" />
                </span>
                Nov 26, 2026
              </span>
            </div>
          </div>
        </section>

        {/* Cover image */}
        <div className="w-full max-w-4xl mx-auto px-6 md:px-10 -mt-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-background-200">
            <img
              src={FEATURED_GLASS}
              alt="Large exterior windows on a stone Springfield, Missouri home cleaned to a clear, streak-free finish"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            Fog or haze between the panes means the sealed glass unit has failed
            and moisture is trapped inside the assembly. No squeegee, cleaner or
            technique can reach it — the fix is a replacement sealed unit from a
            glass shop. What a window cleaner can do is everything else on the
            window: glass, frames, sills, screens and tracks. And, more usefully,
            tell you honestly which panes are already failing so you're not paying
            to clean glass that's going to look the same afterwards.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What &ldquo;foggy&rdquo; actually means
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            The word gets used for three different problems — surface film,
            condensation on the room side, and fog inside the glass. Only the
            third one is what people mean when they say a window has fogged and
            won't clear. It helps to know what's behind the glass:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HOW_IT_FAILS.map((f) => (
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
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            Worth separating from the other two: condensation that forms on the
            inside of the room and wipes away is a humidity question, and
            condensation that forms on the outside of the outer pane is usually a
            well-insulated window doing its job. Neither one is a failed seal. Fog
            inside the assembly looks different — it's there whether the room is
            humid or dry.
          </p>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why cleaning won&apos;t fix it — and why people think it will
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            We get this call often, and it's a fair question. Three things make a
            failed unit convincing:
          </p>
          <div className="mt-7 space-y-4">
            {WHY_FOOLS.map((s) => (
              <div
                key={s.title}
                className="flex gap-4 p-5 rounded-2xl bg-background-100/70 border border-background-200/70"
              >
                <span className="shrink-0 w-10 h-10 rounded-full bg-background-50 text-primary-700 border border-background-200 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-question-line text-[18px]" />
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
            The practical version: if a window was cleaned and still looks cloudy
            the moment it dries, cleaning isn't the answer. A second visit won't
            change it, and you shouldn't pay for one.
          </p>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How to tell a failed seal from dirt or hard-water film
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Before you call a glass shop — or a cleaner — there's a simple test.
            Squeegee or wipe both faces of the pane until they're dry and clear of
            surface dirt, then look through it again. Three things to check:
          </p>
          <div className="mt-7 space-y-4">
            {SURFACE_VS_INSIDE.map((s) => (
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
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            Hard-water film is the one most often mistaken for fog, because it's
            whitish and it doesn't wipe off with plain water. The difference is
            that it responds to treatment — the same deposits described in our{" "}
            <Link
              to="/blog/how-to-remove-hard-water-stains-from-windows"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              hard water stain guide
            </Link>{" "}
            lift with the right product and a dwell. Fog inside the unit won't
            budge no matter what's used on it.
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
                  What we don&apos;t do
                </h3>
                <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                  Henry&apos;s cleans windows. We don&apos;t replace glass, don&apos;t
                  reseal sealed units, don&apos;t repair or reseal gutters, and
                  don&apos;t do roofing work. If a pane has failed, we&apos;ll show
                  you which one and say so plainly rather than book a cleaning that
                  won&apos;t make a difference.
                </p>
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What actually fixes it
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            A glass shop replaces the sealed unit itself. In most windows the unit
            slides out of the existing sash and a new one goes back in — the
            frame, trim and interior trim usually stay exactly where they are.
            It's a swap, not a window replacement, and it's worth being clear on
            that distinction when you get quotes so you're comparing the same job.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Some units are built so the glass can't come out on its own, in which
            case the sash or an entire window unit is replaced. That's a decision
            for the glass shop after they've looked at it, and it's the reason a
            phone estimate on a foggy window is only ever approximate. We
            don't quote it, because it isn't our trade.
          </p>

          {/* Section 5 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Replace or live with it
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Not every foggy pane needs to be dealt with right away, and we'd
            rather help you think it through than push you toward a cost:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {REPLACE_OR_LIVE.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl bg-background-100/70 border border-background-200 p-6"
              >
                <h3 className="font-heading text-lg font-semibold text-foreground-950">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            The one thing we'd say plainly: don't let a foggy pane be the reason
            you stop cleaning the rest of the house. It's a repair item, not a
            housekeeping one.
          </p>

          {/* Section 6 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What to do with the rest of the house in the meantime
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            This is where a cleaning visit still earns its money. Surface film is
            what makes a whole house look tired — pollen in spring, dust through
            the summer, then the streaks that show up in low winter light. Clear
            the exterior glass and the frame grime and a failing pane reads as one
            damaged window instead of a house that hasn't been touched.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Our window work is hand-cleaned with pure-water systems and squeegees,
            and it includes frames, sills, screens and track vacuuming rather than
            just the pane. That's the difference between clean glass with grey
            frames around it and a window that actually looks finished. If your
            windows are dealing with a different kind of residue, the{" "}
            <Link
              to="/blog/streaky-windows-after-cleaning"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              guide to streaky windows
            </Link>{" "}
            covers what causes it and what a genuinely streak-free finish takes.
          </p>

          {/* Section 7 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Spotting failing units before a sale or a purchase
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            If you're walking a house — your own before listing it, or one you're
            considering buying — fog is easy to miss head-on and obvious at an
            angle. A few things that help:
          </p>
          <ul className="mt-6 space-y-3">
            <li className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed">
              <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                <i className="ri-checkbox-circle-line text-[20px]" />
              </span>
              <span>
                <strong className="font-semibold text-foreground-900">
                  Walk each room at an angle in daylight.
                </strong>{" "}
                Straight on, haze disappears into the view. From the side, it reads
                as a milky band across the glass.
              </span>
            </li>
            <li className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed">
              <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                <i className="ri-checkbox-circle-line text-[20px]" />
              </span>
              <span>
                <strong className="font-semibold text-foreground-900">
                  Look at the window against a dark interior.
                </strong>{" "}
                Fog shows most clearly when there's contrast behind it — a dim room
                or the shaded side of the house. In full sun facing a bright wall,
                you'll miss it entirely.
              </span>
            </li>
            <li className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed">
              <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                <i className="ri-checkbox-circle-line text-[20px]" />
              </span>
              <span>
                <strong className="font-semibold text-foreground-900">
                  Start at the bottom corners.
                </strong>{" "}
                Moisture collects low, so the lower edges and corners of a unit are
                usually where it starts — especially on windows above a shower,
                bath or kitchen sink.
              </span>
            </li>
            <li className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed">
              <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                <i className="ri-checkbox-circle-line text-[20px]" />
              </span>
              <span>
                <strong className="font-semibold text-foreground-900">
                  Check the sun-facing and shaded sides both.
                </strong>{" "}
                A unit can fail on either, but the ones in hard afternoon sun and
                the ones in permanent shade both tend to show it earlier than the
                rest of the house.
              </span>
            </li>
          </ul>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            How often windows need cleaning at all is a separate question, and one
            we answer in{" "}
            <Link
              to="/blog/how-often-clean-windows"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              how often to clean your windows
            </Link>
            .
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
            More on how we work, what's included and how estimates go is answered
            on the{" "}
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
              Foggy in one pane, dirty everywhere else?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Text a photo of the window and your zip code and we'll tell you
              straight whether it's surface film or a failed unit — free, same
              day, no pressure. Bundles start at $189 for exterior window cleaning,
              or $429 for a 1,800 sq ft home with a driveway including the house
              wash, interior and exterior windows, gutter face brightening and the
              driveway. Call or text (417) 247-0493, or send it through the quote
              form. Free travel within 25 miles of Ozark.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                to="/#quote"
                className="inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-foreground-950 font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                Request a free quote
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