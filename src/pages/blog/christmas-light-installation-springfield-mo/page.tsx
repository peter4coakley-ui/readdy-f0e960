import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const COVER_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/3cf93e17-57b4-4926-92c9-66ed6d56face_compressed_Screenshot-2026-10-22-at-10.01.31PM.webp";

const QUOTE_DRIVERS = [
  {
    icon: "ri-home-4-line",
    title: "Roof-line and gutter-line length",
    body:
      "The single biggest factor. A single-story ranch with two clean runs is a different job from a house with dormers, multiple gables and a wrap-around gutter line. We measure the actual runs during the walk-through rather than eyeballing it from the street.",
  },
  {
    icon: "ri-building-2-line",
    title: "Number of stories",
    body:
      "Height changes the equipment and the time. A second story means taller ladders and more care around gutters and downspouts, and that is worked into the quote before anything is scheduled.",
  },
  {
    icon: "ri-plant-line",
    title: "Trees, railings and entries",
    body:
      "Wrapping a trunk or railing takes strand and time that roof-line work doesn't. If you want the front beds, porch posts or a tree lit too, tell us up front so it lands in the design and the price instead of becoming an add-on later.",
  },
  {
    icon: "ri-route-line",
    title: "Access and outlets",
    body:
      "Where the power is, how far the runs sit from an outlet, and whether the ladder can be set safely all affect the plan. That's why the site visit exists — a lot number on a map doesn't tell us any of it.",
  },
  {
    icon: "ri-lightbulb-flash-line",
    title: "Strand type and timers",
    body:
      "We install commercial-grade C9 and LED strands with timers and weatherproof connections. That hardware is part of what separates a season-long install from a set that quits in week two.",
  },
  {
    icon: "ri-shield-check-line",
    title: "What's bundled in",
    body:
      "Design, install, mid-season maintenance and the January take-down all sit in the quote. There's no separate removal bill waiting for you in January.",
  },
];

const QUOTE_INCLUDES = [
  "A design walk-through of the property before anything is ordered",
  "Roof-line and gutter-line layout planned to read clean from the street",
  "Tree, railing and entry lighting if you want it",
  "Commercial-grade C9 and LED strands",
  "Clips and fasteners that hold the runs straight",
  "Timers and weatherproof connections handled at install",
  "Mid-season maintenance if something fails",
  "Complete January take-down",
];

const SKIPPED = [
  {
    title: "No take-down in the quote",
    body:
      "This is the most common one. A cheap number in November becomes a second charge — or your job — in January. Ask directly whether removal is included and get it in writing.",
  },
  {
    title: "Retail strands passed off as commercial",
    body:
      "Big-box sets are built for a season or two of home use. Commercial C9 and LED strands are what hold up to Ozarks wind, ice and a full December of nightly use.",
  },
  {
    title: "No maintenance plan",
    body:
      "A section going dark in mid-December is normal wear, not bad luck. If the quote has no answer for it, you're the one on the ladder in the cold.",
  },
  {
    title: "Clipped to gutters with whatever's in the truck",
    body:
      "How the strand is attached is what keeps it straight through wind. Fasteners that damage the gutter or let the run sag show up in photos by New Year.",
  },
];

const TIMELINE = [
  {
    step: "01",
    title: "Book before the December rush",
    body:
      "We're booking the 2026 season now, and the calendar fills before December. Earlier is easier — both for scheduling and for getting the design you actually want instead of whatever fits a tight week.",
  },
  {
    step: "02",
    title: "Design and install",
    body:
      "We walk the property, settle the runs, and hang the strands high and clipped straight, with timers and weatherproof connections finished before we leave.",
  },
  {
    step: "03",
    title: "Mid-season check",
    body:
      "If a strand goes out or a timer acts up, you text Dylan and the crew comes back out. You don't chase it yourself.",
  },
  {
    step: "04",
    title: "January take-down",
    body:
      "Every strand comes down in January as part of the install. Nothing is left hanging into February.",
  },
];

const ASK_INSTALLER = [
  "Is the January take-down included in this price, or is it billed separately?",
  "What strand are you using — commercial-grade C9/LED, or retail sets?",
  "How is it fastened, and will the clips touch my gutter or shingles?",
  "Is mid-season maintenance included, and how do I reach you if something fails?",
  "Are you insured, and who is actually on the roof — your crew or a subcontractor?",
  "Will you walk the property with me before quoting, or is this a number off a satellite photo?",
];

const DIY_POINTS = [
  {
    icon: "ri-alert-line",
    title: "Cold-weather ladder and roof work",
    body:
      "Wet leaves, frost and short December daylight are a bad combination on a ladder. Most holiday-season injuries happen in exactly these conditions, and no strand is worth a fall.",
  },
  {
    icon: "ri-plug-2-line",
    title: "Electrical load",
    body:
      "Chaining too many strands onto one circuit, or running extension cords through standing water, is a real hazard. Any actual electrical work — outlets, circuits, wiring — should be handled by a qualified electrician, not a handyman and not us.",
  },
  {
    icon: "ri-archive-line",
    title: "Storage and next year",
    body:
      "Strands stored in a damp garage tangle, corrode and half-fail by the next season. That's part of what the install covers — we store and maintain the hardware, you don't dedicate a shelf to it.",
  },
  {
    icon: "ri-money-dollar-circle-line",
    title: "The hidden cost of replacements",
    body:
      "Replace a few failed sets every year, plus clips, timers and cords, and the gap between DIY and professional narrows fast — before you count your own hours on a ladder in the cold.",
  },
];

const FAQS = [
  {
    q: "How long do the lights stay up?",
    a: "They're installed for the season and taken down in January — the take-down is part of the install, not an extra. You're not left with strands on the house in February wondering when someone will come get them.",
  },
  {
    q: "What happens if a strand goes out in December?",
    a: "Mid-season maintenance is included. Text Dylan at (417) 247-0493 and the crew comes back out to fix the strand or the timer. You don't need to climb anything or troubleshoot it yourself.",
  },
  {
    q: "Can you light trees, railings and entries, or only the roof-line?",
    a: "All of it. The design walk-through is where we pick the roof-line and gutter-line runs and plan where trees, railings and entries get lit. Tell us during the visit so it's built into the quote instead of added after the fact.",
  },
  {
    q: "Do you install in Ozark, Nixa and the surrounding towns?",
    a: "Yes — Springfield, Ozark, Nixa, Republic, Battlefield, Willard and Rogersville. If you're outside that list, call or text and we'll tell you honestly whether we can get to you.",
  },
];

export default function BlogChristmasLightInstallation() {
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
              <span className="text-background-100/50">Christmas Lights</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-sparkling-2-line text-[13px]" />
              </span>
              Holiday Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              Christmas Light Installation in{" "}
              <span className="italic text-accent-300">Springfield, MO</span>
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
                Nov 4, 2026
              </span>
            </div>
          </div>
        </section>

        {/* Cover image */}
        <div className="w-full max-w-4xl mx-auto px-6 md:px-10 -mt-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-background-200">
            <img
              src={COVER_IMAGE}
              alt="Ozarks home at dusk with color-changing C9 roof-line and gutter-line Christmas lights installed by Henry's"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            A professional Christmas light installation covers the whole season,
            not just the afternoon on the ladder. Henry's walks the property,
            designs the roof-line and gutter-line runs, installs commercial-grade
            C9 and LED strands with timers and weatherproof connections, returns
            mid-season if something fails, and takes every strand down in January
            — quoted per property, with the take-down included. What moves that
            number is the length of the roofline and
            gutter line, how many stories you have, whether trees and railings are
            lit, access and outlets, and the strand and timer hardware involved.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What actually drives the quote
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Two houses on the same street can quote very differently, and it's
            rarely the square footage. These are the things that move the number:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {QUOTE_DRIVERS.map((f) => (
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
            Why a per-property quote isn't a per-foot price
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            A per-foot number is easy to advertise and hard to stand behind. It
            sounds precise, but it can't account for a steep gable you can only
            reach from one angle, a gutter line that runs behind a shrub, or a
            second story where the ladder has to be set carefully. Those are the
            things that eat a crew's day, so a per-foot price either gets revised
            on the driveway or gets padded to cover the worst case.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Quoting per property means the walk-through is where the price comes
            from. We look at the runs, the height, the access, the outlets, and
            what you actually want lit. Then you get one number for that house —
            design, install, maintenance and January removal — instead of a rate
            that shifts once the ladder comes off the truck.
          </p>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What should be in a Christmas light quote
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            A complete quote reads like a job description. If any of these are
            missing, ask why before you book:
          </p>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
            {QUOTE_INCLUDES.map((t) => (
              <li
                key={t}
                className="flex items-start gap-3 text-foreground-700 text-sm md:text-base leading-relaxed"
              >
                <span className="shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center text-accent-600">
                  <i className="ri-checkbox-circle-line text-[20px]" />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <h3 className="mt-10 font-heading text-xl md:text-2xl font-semibold text-foreground-950 leading-snug">
            The quotes that skip something
          </h3>
          <div className="mt-6 space-y-4">
            {SKIPPED.map((s) => (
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
                  <h4 className="font-heading text-base md:text-lg font-semibold text-foreground-950">
                    {s.title}
                  </h4>
                  <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                    {s.body}
                  </p>
                </div>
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
                  The take-down is the line item to check
                </h3>
                <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                  Quotes that look surprisingly low are often missing January
                  removal. That's not a detail — it's half the reason people hire
                  out in the first place. Ours is included in the price, which is
                  why our written estimate always carries a take-down rather than a
                  note saying removal is available on request.
                </p>
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            DIY vs. hiring it out
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            DIY makes sense for a one-story front porch and a couple of strands
            you already own. It stops making sense as soon as the job involves
            height, weather, or a full roof-line. Here's the honest breakdown:
          </p>
          <div className="mt-7 space-y-4">
            {DIY_POINTS.map((p) => (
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
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            One thing worth being direct about: we hang lights, we don't do
            electrical work. If your setup needs a new outdoor outlet, a dedicated
            circuit, or any wiring changes, that should go to a qualified
            electrician. We'll happily tell you when a job needs one.
          </p>

          {/* Section 5 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            A realistic timeline for the 417 season
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            The holiday calendar compresses everything into a few weeks, and the
            install window fills from the back. Here's how the season actually
            runs:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TIMELINE.map((t) => (
              <div
                key={t.step}
                className="rounded-2xl bg-background-100/70 border border-background-200 p-6"
              >
                <div className="text-[11px] tracking-[0.22em] uppercase text-foreground-500 font-semibold">
                  {t.step}
                </div>
                <h3 className="mt-2 font-heading text-lg font-semibold text-foreground-950">
                  {t.title}
                </h3>
                <p className="mt-1.5 text-sm text-foreground-700 leading-relaxed">
                  {t.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            We're booking the 2026 season now. If you want a specific week, or you
            want the design sorted before the rush, earlier is easier. You can see
            the full holiday service on the{" "}
            <Link
              to="/#christmas-lights"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              Christmas light installation section
            </Link>{" "}
            of our homepage.
          </p>

          {/* Section 6 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Questions to ask any Christmas light installer
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            If you're comparing more than one quote, these six questions will tell
            you more than the prices will:
          </p>
          <ul className="mt-6 space-y-3">
            {ASK_INSTALLER.map((q) => (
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
              Want a holiday number for your house?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Estimates are free, and we're happy to look at a couple of photos
              first so you have a ballpark before anyone drives out. Text is
              easiest — we're always open.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                to="/#quote"
                className="inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-foreground-950 font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                Get my holiday quote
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