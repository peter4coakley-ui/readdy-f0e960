import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import { FEATURED_HEIGHT } from "@/mocks/images";

const WHY_DIFFERENT = [
  {
    icon: "ri-layout-bottom-line",
    title: "Footing and ladder placement",
    body:
      "A ground-floor window means standing on flat concrete with the ladder feet planted square. A second-story window often means a slope, mulch, soft turf or a deck edge — surfaces a ladder foot can sink into or slide across. Most ladder accidents on houses start with the base, not the reach.",
  },
  {
    icon: "ri-home-4-line",
    title: "Leaning a ladder on gutters and siding",
    body:
      "The roof overhang gets in the way on a two-story home. People rest the ladder against the gutter, which is thin aluminum hung on brackets, not a structural member — it bends, and the ladder shifts. Lean it on vinyl siding instead and you can crack a panel or push it out of its lock.",
  },
  {
    icon: "ri-arrow-right-up-line",
    title: "Reaching out instead of down",
    body:
      "On the ground floor you reach down and across. On the second story you lean out over the sill, which puts your weight outside the ladder's footprint. That's the move that turns a routine cleaning into a fall, and no amount of caution makes it a good idea.",
  },
  {
    icon: "ri-sun-line",
    title: "More grime, not less",
    body:
      "Upper glass is above the splash zone but it takes more sun and more pollen. In the Ozarks, spring film and red clay dust bake onto second-story glass longer before anyone notices it, so the panes up there are often dirtier than the ones at eye level — not cleaner.",
  },
];

const DIY_SAFE = [
  {
    title: "Interior panes of upper windows",
    body:
      "Cleaning the inside of a second-story window is standing on your own floor. That's the safest glass work in the house, and it's the part most homeowners skip because they assume the whole job is out of reach.",
  },
  {
    title: "Screens, sills and tracks",
    body:
      "Pop the screens out from inside, wash them flat on the ground, and vacuum the tracks. It's unglamorous work that makes a bigger visual difference than most people expect, and it never requires a ladder.",
  },
  {
    title: "All ground-floor exteriors",
    body:
      "Anything you can reach with both feet on the ground and no leaning — patio doors, garage windows, first-story panes — is reasonable to do yourself with a squeegee or a hose-fed pole.",
  },
  {
    title: "Anything from a window you can sit at",
    body:
      "If a window swings open and lets you reach the outside face of the next one over without stepping out, that's still inside work. Step outside the frame and it becomes a height job.",
  },
];

const REACH_METHOD = [
  {
    step: "01",
    title: "Water-fed poles from the ground",
    body:
      "A telescoping pole with a brush head feeds water straight to the glass, so the person stays on the ground. For most two-story homes in Springfield and Ozark, this reaches every exterior pane including the ones above the entry and the garage.",
  },
  {
    step: "02",
    title: "Pure water, not tap water",
    body:
      "The water is filtered and deionized before it goes up the pole. Ozarks tap water carries minerals that dry into spotting, so washing upper glass with a garden hose is how you get a window that looks worse in the afternoon than it did in the morning.",
  },
  {
    step: "03",
    title: "Pure water dries clear",
    body:
      "Because the water has nothing dissolved in it, there's nothing left behind when it evaporates. That's why a pole job finishes without a squeegee pass, and why the result holds instead of leaving a mineral film as it dries.",
  },
  {
    step: "04",
    title: "Squeegee work where it's safe to reach",
    body:
      "Where a window can be worked from a stable, flat position — a low roof, a porch, an interior — the glass gets a hand squeegee pass. Same water, same result, just a different tool for the geometry.",
  },
];

const HARD_TO_REACH = [
  {
    title: "Glass above garages and sunrooms",
    body:
      "The roof between the ladder and the window is usually the problem. A garage or sunroom pushes the glass back from the wall line, so a ladder leaning on the house is both too far away and too low.",
  },
  {
    title: "Windows over landscaping, roofs or steep grade",
    body:
      "A window above a shrub bed, a lower roof or a hillside yard leaves nowhere stable for a ladder base. Ozarks lots are often sloped, which makes this common rather than unusual.",
  },
  {
    title: "Two-story foyer and stairwell glass",
    body:
      "That tall window over the front door or above the stairs is usually only reachable from inside, and the floor below it is a drop. It's a pole job or a careful interior setup, not a ladder job.",
  },
  {
    title: "Skylights and second-story solar panels",
    body:
      "Skylights sit in the roof plane, which means getting on the roof — a fall hazard and a waterproofing risk if you damage the seal around the glass. Solar arrays on a second-story roof have the same access problem, plus their own rules about what touches the panels.",
  },
];

const CALL_A_PRO = [
  "The job needs a ladder plus an outward reach over the sill.",
  "The window is over a roofline, a skylight, a steep grade or landscaping with no stable footing.",
  "There's construction residue, paint overspray or mortar haze on the glass.",
  "The glass has bonded hard-water spotting that a normal wash won't lift.",
  "The second story can't be reached safely from inside, and you'd be guessing from outside.",
];

const VISIT_INCLUDES = [
  {
    icon: "ri-drop-line",
    title: "Pure-water systems and squeegees",
    body:
      "Glass is hand-cleaned with filtered, deionized water and a squeegee — the same method on upper and lower panes, so the finish matches from the ground floor up.",
  },
  {
    icon: "ri-window-line",
    title: "Frames, sills, screens and tracks",
    body:
      "The detail around the glass is part of the job, not an add-on. Screens get wiped, sills and frames get cleaned, and tracks get vacuumed out rather than rinsed into the sill.",
  },
  {
    icon: "ri-building-4-line",
    title: "Inside and out",
    body:
      "Interior and exterior glass are both covered, which matters on a two-story home where the inside of the upper windows is the part homeowners can't get to comfortably.",
  },
  {
    icon: "ri-shield-check-line",
    title: "Fully insured, LLC, locally owned",
    body:
      "Henry's is fully insured and a registered LLC, locally owned and family operated out of Ozark, Missouri — not a subcontractor you've never met standing in your yard.",
  },
];

const PREP = [
  {
    title: "Clear access to the windows",
    body:
      "Move planters, patio furniture and anything delicate away from the walls and the window wells. The crew needs room to set up and to walk the perimeter, especially on the exterior side.",
  },
  {
    title: "Secure pets",
    body:
      "Even a friendly dog can get excited when someone appears at the second-story glass or walks the side yard with a pole. Keep pets inside a closed room rather than loose in the yard or the room being worked in.",
  },
  {
    title: "Point out problem panes and screens",
    body:
      "If a screen is torn, a pane is cracked, a window sticks or a seal looks cloudy, say so before the work starts. It's faster to skip a damaged window than to discuss it after the fact.",
  },
  {
    title: "Flag windows that need extra attention",
    body:
      "A window over the kitchen sink, a slider the dog noses at, or glass under a sprinkler head all collect more film than the rest. Mentioning them up front means they get the extra pass instead of a standard one.",
  },
];

const FAQS = [
  {
    q: "Will a garden hose reach my second-story windows?",
    a: "Sometimes it will reach the glass, but reaching isn't the same as cleaning. Hose water here is full of minerals that dry into spots, and from the ground you can't agitate the film the way a pole brush does. If you can stand safely and use a hose-fed pole with filtered water, ground-floor and some low second-story panes are workable. If it takes a ladder to get the angle, that's the point to stop.",
  },
  {
    q: "How do you avoid ladders entirely?",
    a: "With a water-fed pole. The pole extends from the ground to the glass, the brush head agitates the film, and the pure water rinses it away — so no one is on a ladder or on the roof. It won't reach every window on every house, but on most two-story homes in the Springfield area it covers the full exterior. Where it genuinely won't reach, we'd rather discuss access than take a shortcut.",
  },
  {
    q: "Are inside second-story windows included?",
    a: "Yes — interior and exterior glass are both part of a Henry's window cleaning visit, along with frames, sills, screens and track vacuuming. Upper interior panes are usually the ones homeowners can't do comfortably themselves, so they're worth asking about specifically when you book.",
  },
  {
    q: "How are skylights handled?",
    a: "Carefully, and from the glass side rather than by walking the roof. Skylights sit in the roof plane, so the real risks are the fall and disturbing the seal around the frame. If a skylight needs work that involves roof access or resealing, that's outside what a window cleaning visit covers — we'll tell you straight rather than improvise on your roof.",
  },
];

export default function BlogCleanSecondStoryWindowsSafely() {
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
              <span className="text-background-100/50">Window Care</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-lightbulb-line text-[13px]" />
              </span>
              Homeowner Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              How to Clean Second-Story and{" "}
              <span className="italic text-accent-300">
                Hard-to-Reach Windows Safely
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
                Dec 3, 2026
              </span>
            </div>
          </div>
        </section>

        {/* Cover image */}
        <div className="w-full max-w-4xl mx-auto px-6 md:px-10 -mt-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-background-200">
            <img
              src={FEATURED_HEIGHT}
              alt="Henry's technician reaching second-story windows and rooftop solar panels with a water-fed pole from the ground in Springfield, Missouri"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            Ground-floor glass is reasonable to clean yourself. Exterior
            second-story glass is a different job, because the risk isn't the
            soap — it's the ladder and reaching out over the sill. For most
            two-story homes around Springfield, a professional working with
            water-fed poles from the ground is both the safer and the faster
            route. Here's what actually changes above the first floor, what you
            can still handle safely, and where the line is.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why second-story glass is a different problem
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            The cleaning itself doesn't change much. Everything around it does.
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_DIFFERENT.map((f) => (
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
            The grime point is the one people get backwards. There's an
            assumption that upstairs windows stay cleaner because they're out of
            the way — but on an Ozarks two-story the upper panes face more sun,
            catch the spring pollen film first, and sit above the hose splash
            that would have washed some of it off. They're frequently the
            dirtiest glass on the house.
          </p>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What a homeowner can safely handle
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            There's more than most people realize, and none of it involves a
            ladder. These are all reasonable DIY work:
          </p>
          <div className="mt-7 space-y-4">
            {DIY_SAFE.map((s) => (
              <div
                key={s.title}
                className="flex gap-4 p-5 rounded-2xl bg-background-100/70 border border-background-200/70"
              >
                <span className="shrink-0 w-10 h-10 rounded-full bg-background-50 text-primary-700 border border-background-200 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-check-line text-[18px]" />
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
            The line is simple and worth repeating: if doing the job means a
            ladder plus leaning out, it's no longer a cleaning task. It's a
            height task with a window attached to it.
          </p>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How professionals reach upper glass without climbing
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            This is the part that surprises people — most of the upper glass on a
            two-story home is cleaned with both feet on the ground.
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {REACH_METHOD.map((s) => (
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
            The water is doing two jobs at once. It carries the dirt off, and
            because it's mineral-free it leaves nothing behind as it dries — so
            the finish up top matches the finish at eye level instead of looking
            hazy next to it. If you've ever fought spots on ground-floor glass,
            the{" "}
            <Link
              to="/blog/how-to-remove-hard-water-stains-from-windows"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              hard water stain guide
            </Link>{" "}
            explains why that difference matters so much here.
          </p>

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What counts as hard to reach
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            "Second story" and "hard to reach" aren't the same thing. These are
            the situations where access, not height, is the real obstacle:
          </p>
          <div className="mt-7 space-y-4">
            {HARD_TO_REACH.map((s) => (
              <div
                key={s.title}
                className="flex gap-4 p-5 rounded-2xl bg-background-50 border border-background-200/70"
              >
                <span className="shrink-0 w-10 h-10 rounded-full bg-accent-100 text-accent-900 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-focus-3-line text-[18px]" />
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

          {/* Section 5 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            When to stop and call a pro
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            A simple test before you climb anything: could you do this with both
            feet planted and nothing to lean on? If the answer is no, this is the
            list that applies.
          </p>
          <ul className="mt-6 space-y-3">
            {CALL_A_PRO.map((s) => (
              <li
                key={s}
                className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed"
              >
                <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                  <i className="ri-check-line text-[20px]" />
                </span>
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-7 rounded-2xl border border-accent-300/60 bg-accent-100/70 p-6">
            <div className="flex gap-4">
              <span className="shrink-0 w-10 h-10 rounded-full bg-accent-500 text-foreground-950 flex items-center justify-center">
                <span className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-information-line text-[18px]" />
                </span>
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground-950">
                  A note on the ladder itself
                </h3>
                <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                  Nothing in this article is safety certification, and a page
                  can&apos;t see your yard. If you&apos;re unsure whether your
                  ladder has solid footing, or whether you can reach the pane
                  without leaning past the rails, that uncertainty is the answer
                  — get someone who does this for a living. A dirty window is
                  cheap to fix. A fall is not.
                </p>
              </div>
            </div>
          </div>

          {/* Section 6 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What a Henry&apos;s window cleaning visit includes
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Worth knowing exactly what you&apos;re booking, since "window
            cleaning" can mean the glass only or the whole window:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {VISIT_INCLUDES.map((f) => (
              <div
                key={f.title}
                className="p-6 rounded-2xl bg-background-100/70 border border-background-200"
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
            We serve Springfield, Ozark, Nixa, Republic, Battlefield, Willard,
            Rogersville, Strafford, Fair Grove, Clever, Billings and
            Highlandville, with free travel within 25 miles of our Ozark base.
            Estimates are free — on-site or from a couple of photos — and
            honored for 30 days. Commercial glass works a little differently;
            that's covered on the{" "}
            <Link
              to="/commercial-window-cleaning-springfield-mo"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              commercial window cleaning page
            </Link>
            .
          </p>

          {/* Section 7 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How to prepare for a visit
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Small things, but they&apos;re the difference between a smooth
            two-hour visit and a lot of moving furniture around:
          </p>
          <div className="mt-7 space-y-4">
            {PREP.map((s) => (
              <div
                key={s.title}
                className="flex gap-4 p-5 rounded-2xl bg-background-100/70 border border-background-200/70"
              >
                <span className="shrink-0 w-10 h-10 rounded-full bg-background-50 text-primary-700 border border-background-200 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-list-check text-[18px]" />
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
            More general questions about how we work and how estimates go are
            answered on the{" "}
            <Link
              to="/faq"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              full FAQ page
            </Link>
            , and there are more homeowner guides on the{" "}
            <Link
              to="/blog"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              journal index
            </Link>
            .
          </p>

          {/* CTA */}
          <div className="mt-14 rounded-3xl bg-primary-900 text-background-50 p-8 md:p-10">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold leading-tight tracking-tight">
              Want a price for the upper windows without getting on a ladder?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Text a couple of photos of the house and your zip code and
              we&apos;ll give you a free estimate — no site visit required for
              most homes, and the number holds for 30 days. We serve Springfield,
              Ozark, Nixa, Republic, Battlefield, Willard, Rogersville,
              Strafford, Fair Grove, Clever, Billings and Highlandville, with
              free travel within 25 miles of Ozark.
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