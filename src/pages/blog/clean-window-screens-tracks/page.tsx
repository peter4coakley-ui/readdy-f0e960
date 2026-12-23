import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import { FEATURED_GLASS } from "@/mocks/images";

const SUPPLIES = [
  {
    icon: "ri-filter-3-line",
    title: "A vacuum with a brush or crevice tool",
    body:
      "This is the tool that decides whether the job goes well. Nearly everything sitting in a track is loose dust, grit and pollen, and all of it comes out dry.",
  },
  {
    icon: "ri-brush-line",
    title: "A soft brush and a couple of cloths",
    body:
      "A paint brush or soft detailing brush reaches into the track corners. Microfiber cloths do the wiping — old T-shirts and paper towels leave lint behind on glass.",
  },
  {
    icon: "ri-drop-line",
    title: "A bucket of mild soapy water",
    body:
      "Dish soap and water is enough for screens and frames. Anything harsher than that is a decision for the surface, not a default.",
  },
  {
    icon: "ri-contrast-drop-line",
    title: "A second bucket of clean water",
    body:
      "One to wash, one to rinse. Rinsing with the same water you have been dipping a dirty cloth into is how streaks get left behind on the last pane.",
  },
];

const ORDER = [
  {
    title: "Work dry before anything gets wet",
    body:
      "Vacuum the tracks and brush out the corners while everything is still dust. The moment water hits a dry track, that film turns into mud — and mud gets pushed into the corners, behind the stops, and eventually onto the glass you were about to clean.",
  },
  {
    title: "Take the screens out first",
    body:
      "Screens hold a surprising amount of dust, and every one of them drips. Pull them out and set them aside before you touch the glass, so nothing you wash off a screen lands on a pane you have already finished.",
  },
  {
    title: "Work top to bottom, one window at a time",
    body:
      "Frame and sill first, then glass. Doing a whole room's frames and then coming back to the glass means grit from an upper sill drops onto a lower pane that was already clean.",
  },
  {
    title: "Clean the glass last",
    body:
      "Glass is the finish line, not the start. Once the track, frame and sill are dry and clean, the pane is the only thing left and it stays clean instead of collecting everything you loosened above it.",
  },
];

const SCREENS = [
  "Lay the screen flat and vacuum both faces dry before it gets near water. Most of the grey film comes off at this step.",
  "Wash it away from the house — on a driveway, a patio or in a tub — not against the siding or over a window you plan to clean next.",
  "Use a soft brush and mild soapy water, working gently in the direction of the mesh. A stiff brush or a scrub pad frays the mesh and dulls the finish.",
  "Rinse from the back of the screen toward the front, so debris is pushed out of the mesh rather than driven into it.",
  "Never put a screen in front of a pressure washer. It bends the frame, tears the spline and stretches the mesh — and it is the single most common way screens get ruined.",
  "Stand them somewhere shaded to drip dry, leaning against each other or a wall, not flat on the ground where they pick up grit again.",
];

const TRACKS = [
  {
    title: "Vacuum, then brush, then wipe",
    body:
      "Run the vacuum along the full length of the track, then loosen the corners with a soft brush, then wipe with a damp cloth. Wrapping the cloth around a flat tool — a putty knife, a thin piece of wood — gets into the channel faster than fingers will.",
  },
  {
    title: "Damp, not flooded",
    body:
      "A wet cloth is right; a track full of standing water is not. Water pushed into the sill cavity has nowhere to go and can work its way into the wall assembly. Wipe rather than pour.",
  },
  {
    title: "Dry the channel when you finish",
    body:
      "A dry track stays clean longer. Leaving water in the channel attracts dust, and on the north side of a house it can sit for days.",
  },
  {
    title: "Do not oil the track",
    body:
      "Window tracks are not meant to be lubricated. Oil and silicone attract dust, and the dust becomes a sticky paste that is harder to remove than what you started with. Clean and dry is the correct end state.",
  },
];

const PRO_TASKS = [
  {
    icon: "ri-stairs-line",
    title: "Anything above the ground floor",
    body:
      "Exterior second-story glass means a ladder plus an outward reach over the sill. The soap is not the risk in that job; the height and the reach are.",
  },
  {
    icon: "ri-layout-grid-line",
    title: "Windows you cannot get to from inside",
    body:
      "Fixed panes, two-story foyer glass, windows over a stairwell, and anything above a garage roofline or a sunroom.",
  },
  {
    icon: "ri-tools-line",
    title: "Screens and storms that are stuck",
    body:
      "Screens painted into the frame, storm panels with seized clips, or a sash that will not tip in for cleaning. Forcing these is how frames crack.",
  },
  {
    icon: "ri-home-4-line",
    title: "A whole house at once",
    body:
      "Doing it properly is a couple of hours of detailed work on a single-story home, and most of it is on your knees in a track. Many homeowners would rather hand it over than spend a Saturday on it.",
  },
];

const FAQS = [
  {
    q: "Can I put window screens in the dishwasher?",
    a:
      "It is not worth the risk. The heat and the detergent are hard on the spline and the frame finish, and a screen that warps no longer sits flat in its channel. Washing flat with mild soap and a soft brush is gentler and just as effective.",
  },
  {
    q: "How often do screens and tracks need this?",
    a:
      "Tracks collect dust year-round and get worse in pollen season. Screens on the windward side of a house fill up faster than the sheltered side, so the honest answer is to check a couple of tracks rather than follow a strict calendar — if the dust is visible in the channel, it is time.",
  },
  {
    q: "Should I lubricate the tracks so the windows slide easier?",
    a:
      "No. Clean and dry is what a track wants. Lubricant attracts dust and turns into a paste that binds the sash worse than the dirt did. If a window is genuinely hard to operate after cleaning, that is a hardware question rather than a cleaning one.",
  },
];

export default function BlogCleanWindowScreensTracks() {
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
              <span className="text-background-100/50">Homeowner Guide</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-sparkling-2-line text-[13px]" />
              </span>
              Homeowner Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              How to Clean Window Screens and Tracks:{" "}
              <span className="italic text-accent-300">
                A Springfield Homeowner Guide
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
                Dec 10, 2026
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
              src={FEATURED_GLASS}
              alt="Large floor-to-ceiling windows on a stone Springfield, Missouri home, cleaned to a clear streak-free finish"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            Work dry first. Pull the screens out, vacuum the tracks before any
            water touches them, wash the screens well away from the glass, and
            clean the window glass last. The mistake nearly everyone makes is
            soaking the track first, which turns a dry film of dust into mud
            that gets pushed into the corners and onto the pane. Screens,
            tracks, sills and frames are the parts that actually make a window
            look dirty — and all of it is ground-level work you can do yourself
            on a Saturday.
          </p>

          {/* What you need */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What you need
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Nothing specialised, and nothing expensive. The whole kit is
            probably already in the garage.
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SUPPLIES.map((s) => (
              <div
                key={s.title}
                className="p-6 rounded-2xl bg-background-50 border border-background-200/70"
              >
                <span className="w-10 h-10 rounded-full bg-secondary-100 text-secondary-900 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className={`${s.icon} text-[18px]`} />
                  </span>
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground-950">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>

          {/* Order of work */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            The order of work, and why it matters
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Most bad window-cleaning results come from doing the right things in
            the wrong sequence. Four rules cover it.
          </p>
          <div className="mt-7 space-y-4">
            {ORDER.map((o, i) => (
              <div
                key={o.title}
                className="rounded-2xl bg-background-100/70 border border-background-200/70 p-6"
              >
                <div className="text-[11px] tracking-[0.22em] uppercase text-foreground-500 font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-2 font-heading text-base md:text-lg font-semibold text-foreground-950">
                  {o.title}
                </h3>
                <p className="mt-2 text-sm md:text-base text-foreground-700 leading-relaxed">
                  {o.body}
                </p>
              </div>
            ))}
          </div>

          {/* Screens */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How to clean screens without tearing them
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Screens look delicate and are actually reasonably tough — they just
            fail at the frame and the spline, which is exactly where people push
            hardest. Treat the frame as the fragile part and the mesh will take
            care of itself.
          </p>
          <ul className="mt-6 space-y-3">
            {SCREENS.map((t) => (
              <li
                key={t}
                className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed"
              >
                <span className="shrink-0 mt-1 w-5 h-5 flex items-center justify-center text-accent-700">
                  <i className="ri-check-line text-[18px]" />
                </span>
                <span>{t}</span>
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
                  The other mistake: cleaning screens in place
                </h3>
                <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                  Rinsing a screen while it hangs in the window pushes the dirt
                  straight down onto the sill and the glass below it. If you
                  only take one thing from this guide, take the screen out
                  first.
                </p>
              </div>
            </div>
          </div>

          {/* Tracks and sills */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How to clean tracks and sills
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            This is the least glamorous part of the job and the one that changes
            how a window looks the most. A clean pane above a grey track still
            reads as a dirty window from across the room.
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TRACKS.map((t) => (
              <div
                key={t.title}
                className="p-6 rounded-2xl bg-background-50 border border-background-200"
              >
                <span className="w-10 h-10 rounded-full bg-accent-100 text-accent-900 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-focus-2-line text-[18px]" />
                  </span>
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground-950">
                  {t.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                  {t.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            Sills take the same treatment in a smaller space: vacuum, brush out
            the corners where the sash meets the sill, wipe with a damp cloth,
            then dry. Around Springfield that corner is usually holding pollen
            film by spring and grit by late summer, and it is the first place a
            homeowner notices the difference.
          </p>

          {/* Frames and glass */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Frames, then the glass last
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Wipe the frame edges, the corners and the sash faces before the
            glass. Dirt sits in the frame joints and runs down the pane every
            time it rains, and no amount of glass cleaner will outrun that.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Then the glass, worked top to bottom, with a clean cloth and clean
            water. If the glass keeps drying with a haze after everything else
            is done, that is usually a mineral film rather than technique — the
            hard water guide covers{" "}
            <Link
              to="/blog/how-to-remove-hard-water-stains-from-windows"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              what removes hard water spots from glass
            </Link>{" "}
            separately, because it is a different problem with a different
            answer.
          </p>

          {/* When to call a pro */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            When the job should go to a professional
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Screens and tracks on the ground floor are a reasonable DIY job.
            Four situations are where it stops being one.
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PRO_TASKS.map((p) => (
              <div
                key={p.title}
                className="p-6 rounded-2xl bg-background-100/70 border border-background-200/70"
              >
                <span className="w-10 h-10 rounded-full bg-background-50 text-primary-700 border border-background-200 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className={`${p.icon} text-[18px]`} />
                  </span>
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground-950">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            The second-story case is the one worth being honest about. The risk
            is not the soap — it is a ladder on soft ground and an outward reach
            over a sill, which is where most window-cleaning injuries happen.
            The{" "}
            <Link
              to="/blog/clean-second-story-windows-safely"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              guide to cleaning second-story windows safely
            </Link>{" "}
            goes through what you can handle from inside and what should not be
            attempted at height.
          </p>

          {/* What Henry's includes */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What a professional window cleaning includes at Henry&apos;s
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Everything described above — screens, frames, sills and vacuuming
            out the tracks — is part of a normal window cleaning visit here, not
            an add-on. It is hand-cleaned glass with pure-water systems and
            squeegees, inside and out, for homes and businesses. Henry&apos;s
            Window Cleaning LLC is based in Ozark, Missouri, locally owned by
            Dylan Henry and family operated, fully insured and a registered LLC.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Bundles on the site start at <strong>$189</strong> for exterior
            window cleaning, and there is a <strong>$429</strong> option built
            around an 1,800 sq ft home with a driveway — the house wash,
            interior and exterior windows, gutter face brightening, and the
            driveway and sidewalks in one visit. Those are starting figures for
            typical single-story residential work rather than a price for every
            house; square footage, height, access and condition are what move
            the final number. Every estimate is free, given on-site or from a
            couple of photos, and honored for 30 days.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            The crew covers Springfield, Ozark, Nixa, Republic, Battlefield,
            Willard, Rogersville, Strafford, Fair Grove, Clever, Billings and
            Highlandville, with free travel within 25 miles of Ozark, and the
            work is backed by a 100% satisfaction guarantee. If you would rather
            compare what the detail work is worth before booking, the{" "}
            <Link
              to="/blog/professional-window-cleaning-benefits"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              benefits of professional window cleaning
            </Link>{" "}
            covers that side of it.
          </p>

          {/* FAQ */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Quick answers
          </h2>
          <div className="mt-7 space-y-4">
            {FAQS.map((f) => (
              <div
                key={f.q}
                className="rounded-2xl bg-background-50 border border-background-200 p-6"
              >
                <h3 className="font-heading text-base md:text-lg font-semibold text-foreground-950">
                  {f.q}
                </h3>
                <p className="mt-2 text-sm md:text-base text-foreground-700 leading-relaxed">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            Anything else that comes up on a quote is probably on the{" "}
            <Link
              to="/faq"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              frequently asked questions page
            </Link>
            , and there are more guides like this one on the{" "}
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
              Rather hand the detail work over?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Call or text (417) 247-0493, or send a couple of photos and your
              zip code for a free estimate. Screens, frames, sills and track
              vacuuming are included, and the number holds for 30 days.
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