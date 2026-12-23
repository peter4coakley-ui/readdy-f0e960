import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const COVER_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/2033ca48-bd6b-494d-9635-4b7ef76ed6a1_compressed_project-17.webp";

const WHAT_SOILS = [
  {
    icon: "ri-leaf-line",
    title: "Spring pollen",
    body:
      "For a few weeks every spring the air here is thick enough to leave a yellow-green film on a windshield overnight. That same film lands on panel glass and, once the sun bakes it, stops rinsing off. It's the single most common reason a spring array looks dull by June.",
  },
  {
    icon: "ri-road-map-line",
    title: "Red clay dust",
    body:
      "Ozarks red clay doesn't stay in the yard. It blows up off driveways, gravel roads and bare lots as a fine dust that settles into the micro-texture of the glass. It's not thick enough to see as mud — just a faint brown haze that takes the clarity out of the surface.",
  },
  {
    icon: "ri-flight-takeoff-line",
    title: "Bird droppings",
    body:
      "One dropping shades the cells directly under it and dries hard enough that rain won't move it. Because soiling is localized, a handful of spots can matter more than a light film across the whole array.",
  },
  {
    icon: "ri-drop-line",
    title: "Tree sap and hard-water rain spots",
    body:
      "Sap from anything overhanging the roof leaves a tacky film that grabs dust. Rain then dries on the glass and leaves mineral rings — the same spotting you fight on your windows after a sprinkler pass.",
  },
];

const SIGNS = [
  "The glass looks dull or hazy from the ground, not reflective.",
  "You can see distinct circular water spots, not just a general film.",
  "Droppings are visible on more than one or two panels.",
  "The bottom row of the array is noticeably darker than the top.",
  "Your monitoring app has drifted down while the weather hasn't changed.",
];

const STEPS = [
  {
    step: "01",
    title: "Look before anything gets wet",
    body:
      "We inspect the glass, frames, mounting hardware and the seals around the edges, and we note anything already cracked, chipped or loose. If something is damaged, that's a conversation with your installer before it's a cleaning job.",
  },
  {
    step: "02",
    title: "Plan the water",
    body:
      "Pure, deionized water — not a garden hose. Tap water here carries minerals that dry into spotting, so using it undoes the work you just paid for. We bring filtered water rather than borrowing yours.",
  },
  {
    step: "03",
    title: "Work from a safe position",
    body:
      "Where the geometry allows, a water-fed pole reaches the array from the ground. Where it doesn't, the roof gets treated as the fall hazard it is, with proper access and protection — never a quick lean over the gutter.",
  },
  {
    step: "04",
    title: "Soft brush, then rinse",
    body:
      "A soft-bristled brush agitates the film loose without scratching the anti-reflective coating, and pure water carries it away. No scrubbing pads, no abrasives, no pressure.",
  },
  {
    step: "05",
    title: "Frames, rails and edges",
    body:
      "Dirt collects along the bottom rail and in the gaps at the frame. Left alone, it's the first thing to wash back onto the glass at the next rain, which is why a rinse-only job doesn't hold.",
  },
  {
    step: "06",
    title: "Rinse and inspect at an angle",
    body:
      "We look across the surface in daylight rather than straight at it — a haze and spotting show up at an angle when they're invisible head-on. Anything that didn't come clean gets another pass.",
  },
];

const WRONG_TOOLS = [
  {
    title: "A pressure washer",
    body:
      "High pressure is the wrong tool on glass. It can force water past the seals around the frame, work into the connectors and junction box, and put enough force on the laminate to do damage you won't see for months. It also does nothing about a bonded film.",
  },
  {
    title: "Scouring pads and stiff brushes",
    body:
      "Panel glass is coated to cut reflection. Abrasives take that coating off in a dull patch that never comes back, and the scratch holds dirt better than the original surface did.",
  },
  {
    title: "Dish soap or household cleaner",
    body:
      "It leaves a residue film behind. On a window you'd buff it out; on a panel it just sits there attracting dust, so the array dirties faster than before you cleaned it.",
  },
  {
    title: "Cold water on hot glass",
    body:
      "An array on a July afternoon is hot enough that a sudden cold spray is a thermal shock. It's an avoidable risk, and one more reason cleaning is a morning job here, not a midday one.",
  },
];

const SKIP_IT = [
  {
    title: "It was just installed",
    body:
      "A new array has nothing on it yet. There's no reason to pay for a cleaning in the first season — wait until you've been through a spring pollen run.",
  },
  {
    title: "Peak pollen is still ahead",
    body:
      "Cleaning in late March and watching the yellow film settle back on in April is money spent twice. In the Ozarks, the useful window is after the pollen drops, not before.",
  },
  {
    title: "Something is already damaged",
    body:
      "Cracked glass, a discolored cell or a failing seal is an installer problem, not a cleaning problem. Washing it won't help, and it may make a bad seal worse.",
  },
  {
    title: "Output is down but the glass is clear",
    body:
      "If the panels look clean and your production has still slipped, soiling isn't the cause. That's an electrical or equipment question for whoever installed the system.",
  },
];

const FAQS = [
  {
    q: "Can I just clean the panels myself?",
    a: "For a ground-mounted array or a first-story roof you can reach safely, yes — a soft brush and a hose will do more than most people expect, as long as you follow the panel manufacturer's guidance. The two things to avoid are a pressure washer and tap water left to dry. If the array is on a steep or tall roof, the fall risk is the real reason to call someone rather than the difficulty of the cleaning.",
  },
  {
    q: "Will cleaning damage the panels?",
    a: "Not with pure water and a soft brush. Damage comes from the tools around it — high pressure at the seals, abrasives on the coating, or weight on the glass itself. We stay off the panels, which is also why we work from a pole wherever the roof allows.",
  },
  {
    q: "Do you clean the wiring or check the electrical side?",
    a: "No. We clean glass and frames. Anything involving wiring, connectors, the inverter or the junction box is electrical work for a qualified electrician or your installer, and we won't touch it. We also don't do roofing work, so if panels need to come off for a repair, that's their job.",
  },
  {
    q: "How do I know whether it's dirt or an equipment problem?",
    a: "Look at the glass first. A visible film, spotting or droppings means cleaning will help. If the surface is clear and production is still off, the array is telling you something else — and the honest next call is your installer, not a cleaning crew.",
  },
];

export default function BlogSolarPanelCleaningOzarks() {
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
              <span className="text-background-100/50">Solar Panels</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-lightbulb-line text-[13px]" />
              </span>
              Homeowner Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              Solar Panel Cleaning in the Ozarks:{" "}
              <span className="italic text-accent-300">
                When It&apos;s Worth It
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
                Nov 18, 2026
              </span>
            </div>
          </div>
        </section>

        {/* Cover image */}
        <div className="w-full max-w-4xl mx-auto px-6 md:px-10 -mt-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-background-200">
            <img
              src={COVER_IMAGE}
              alt="Henry's technician reaching rooftop solar panels and second-story windows with a water-fed pole in Springfield, Missouri"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            In the Ozarks, solar panels collect pollen, red clay dust and bird
            droppings faster than most owners expect — and rain doesn't rinse
            that film away. Cleaning is worth it when the glass has visibly
            dulled or your production has slipped, but it isn't something most
            arrays here need every month. A professional clean means pure,
            deionized water and a soft-bristled pole brush, worked from the
            ground wherever the roof allows. Here's what actually soils a panel
            here, how to tell whether yours needs it, and why pressure washing
            and dish soap are the wrong tools.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What actually soils a panel in the Ozarks
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Panel soiling isn't one substance, which is why no single rinse
            clears it. Around Springfield and Ozark it's usually a combination of
            four things:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHAT_SOILS.map((f) => (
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
            The red clay part is worth spelling out, because it's the one people
            don't expect. It behaves the way it does on driveways — fine enough
            to travel, sticky once it's wet, and stubborn once it dries. If your
            property sits near a gravel road, a new build or a bare lot, you're
            getting more of it than your neighbor is. We cover the same material
            on hard surfaces in{" "}
            <Link
              to="/blog/remove-red-clay-stains-concrete-springfield"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              removing red clay stains from concrete
            </Link>
            .
          </p>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why rain doesn't rinse them clean
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Rain lands, beads and runs off. That's all it does. It doesn't
            agitate, and it doesn't dissolve anything — and the two main offenders
            here are specifically built to resist water. Pollen film is slightly
            tacky and cures onto the glass in the sun. Droppings are
            water-resistant by nature.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Rain also brings its own problem: it's not pure water. Ozarks rain
            carries minerals that stay behind as rings when it dries, so a
            rain-washed array can actually accumulate spotting faster than a dry
            one.
          </p>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How to tell your array actually needs it
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Start on the ground and look up. If the glass still reads as
            reflective rather than hazy, you probably don't need a cleaning yet.
            These are the signs that it's genuinely time:
          </p>
          <ul className="mt-6 space-y-3">
            {SIGNS.map((s) => (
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
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            The bottom row being darker than the top is the most reliable
            ground-level tell. It's where runoff, splash-back and grit collect
            first, so it dulls while the rest of the array still looks fine.
          </p>

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What a professional cleaning involves
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            "Panel cleaning" gets used loosely, so here's literally what the
            process is when we do it:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {STEPS.map((s) => (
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
            The inspection step is the one that matters most, and it's the one
            that gets skipped. A crew that starts spraying without looking at the
            frames and seals is one bad afternoon away from pushing water into a
            junction box.
          </p>

          {/* Section 5 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why pressure washing, abrasives and dish soap are the wrong tools
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Each of these is the intuitive move, and each one is wrong on a solar
            array for a specific reason:
          </p>
          <div className="mt-7 space-y-4">
            {WRONG_TOOLS.map((s) => (
              <div
                key={s.title}
                className="flex gap-4 p-5 rounded-2xl bg-background-100/70 border border-background-200/70"
              >
                <span className="shrink-0 w-10 h-10 rounded-full bg-background-50 text-primary-700 border border-background-200 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-close-circle-line text-[18px]" />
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
            It's the same principle behind why we{" "}
            <Link
              to="/blog/soft-washing-vs-pressure-washing"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              soft wash most exterior surfaces
            </Link>{" "}
            rather than blasting them — match the method to the material, and
            save the pressure for concrete.
          </p>

          {/* Section 6 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Hard water and spotting: why pure water matters
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            This is the difference between a clean array and one that looks
            cleaned for about four hours. If you wash glass with tap water and let
            it dry, the minerals in that water stay on the surface as spots. In
            the Ozarks, with the mineral content we're working with, that happens
            fast and in the sun.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Pure, deionized water carries nothing to leave behind, so it dries
            clear. That's the entire reason we use it on panels and on windows
            alike — the same water, the same result. If you're already fighting
            spotting on your glass, the{" "}
            <Link
              to="/blog/how-to-remove-hard-water-stains-from-windows"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              hard water stain guide
            </Link>{" "}
            explains what it takes to lift old mineral deposits.
          </p>

          {/* Section 7 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Safety, and why roof access is the real question
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Cleaning panel glass isn't difficult. Getting to it safely is the
            whole job. Ozarks roofs are often steep, and the ones with the best
            sun exposure are frequently the least forgiving to walk — especially
            in summer heat, when shingles soften and grip gets worse.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            A water-fed pole from the ground solves most of this, which is why
            we'd rather reach than climb. When the pitch or height means a pole
            genuinely won't reach, that's a conversation about access — not
            something to solve by leaning over a gutter. We don't ask homeowners
            to go up, and we'd rather turn down a job than take that shortcut.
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
                  We clean glass and frames. We don't touch wiring, connectors,
                  the inverter or the junction box — that's electrical work for a
                  qualified electrician or your installer. We also don't remove
                  and refit panels or do roofing work.
                </p>
              </div>
            </div>
          </div>

          {/* Section 8 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            When cleaning isn't worth it
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            We'd rather say this up front than take a job that won't help.
          </p>
          <div className="mt-7 space-y-4">
            {SKIP_IT.map((s) => (
              <div
                key={s.title}
                className="flex gap-4 p-5 rounded-2xl bg-background-50 border border-background-200/70"
              >
                <span className="shrink-0 w-11 h-11 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-error-warning-line text-[20px]" />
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

          {/* Section 9 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How often is reasonable for an Ozarks home
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            For most homes here, once a year — timed after spring pollen rather
            than before it — is plenty. That's a description, not a schedule we
            promise; your array will tell you more than the calendar does.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            The properties that need it more often share a pattern: heavy tree
            cover, a gravel road or bare field nearby, or a low-pitch roof where
            the glass sits closer to what's blowing around. A ground-mounted array
            out in the open, by contrast, can go a long while without anyone
            noticing a difference. Most arrays here genuinely don't need monthly
            attention, and anyone telling you otherwise is selling a subscription.
          </p>

          {/* Section 10 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How it fits with window and exterior washing
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Panels are glass, so they sit naturally alongside the glass work we
            already do. Same pure-water systems, same squeegees and water-fed
            poles, same habit of including frames, sills and screens rather than
            just the pane. If you're having your windows done, adding the array
            means one visit and one setup instead of two.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            It also pairs with exterior washing on the same trip, since the
            pollen and clay that dull a panel are landing on the siding too.
            You can see what's covered on the{" "}
            <Link
              to="/#services"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              services page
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
              Not sure if your panels are dirty enough to matter?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Text a couple of photos from the ground and your zip code and
              we'll give you a straight answer on whether cleaning will actually
              change anything — free, same day, no pressure. We serve Springfield,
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