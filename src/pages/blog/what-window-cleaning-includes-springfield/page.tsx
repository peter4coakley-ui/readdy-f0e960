import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import { FEATURED_STOREFRONT } from "@/mocks/images";

const PARTS = [
  {
    icon: "ri-window-line",
    title: "The glass, both sides",
    body:
      "Interior and exterior panes. If a quote only covers the outside, ask why — and ask what it would cost to include the inside, because the two are usually booked together.",
  },
  {
    icon: "ri-square-line",
    title: "Frames and sills",
    body:
      "The sash faces, the frame edges and the sill where the window meets the wall. This is where oxidation, pollen film and red-clay dust gather first.",
  },
  {
    icon: "ri-grid-line",
    title: "Screens",
    body:
      "Removed, washed and reinstalled. Rinsing a screen while it hangs in the window pushes the dirt down onto the sill and the glass below it.",
  },
  {
    icon: "ri-focus-2-line",
    title: "Tracks",
    body:
      "Vacuumed out rather than flooded. Grit in a track scratches the sash every time it moves, and water left in the channel has nowhere to go.",
  },
];

const REASONS = [
  {
    title: "Frames hold the dust that runs onto the glass",
    body:
      "Ozarks pollen settles on horizontal surfaces first, and a frame edge is a horizontal surface. Every time it rains, whatever is sitting on the frame washes down the pane. Clean glass under a dirty frame goes grey again within a couple of weeks.",
  },
  {
    title: "Red-clay dust behaves differently from ordinary dirt",
    body:
      "Around Springfield, the red clay that gets tracked onto sills and frames dries to a fine, iron-rich film. It does not rinse off with a hose, and wiped with a dry cloth it just moves around. It needs to be lifted, which is why the frames and sills are hand work rather than a quick pass.",
  },
  {
    title: "Screens are the grey layer you notice first",
    body:
      "A clean pane behind a loaded screen still reads as a dull window from the street. Screens collect pollen, seed fluff and fine grit on the outer face, and no amount of glass cleaning fixes that.",
  },
  {
    title: "Tracks are what makes a window feel uncared for",
    body:
      "A grey track full of grit under a spotless pane is the detail people notice when they walk up to the window. It is also the part most likely to be skipped by a quote that only mentions glass.",
  },
];

const SEPARATE = [
  {
    title: "Hard-water and mineral stains",
    body:
      "Sprinkler overspray and Ozarks tap water leave mineral spotting that behaves nothing like dirt. It often needs a different treatment than a standard wash, so it should be named in the quote rather than discovered on the day.",
  },
  {
    title: "Paint, stickers and construction debris",
    body:
      "Overspray, builder's labels, mortar haze and silicone smears are a scraping job, not a washing job. They take longer and they carry risk to the glass, so they belong in the conversation before the crew arrives.",
  },
  {
    title: "Fogged sealed units",
    body:
      "Haze between the panes means the sealed unit has failed. No cleaning reaches it — it needs a replacement unit from a glass shop — and a good cleaner should tell you that rather than take the booking.",
  },
  {
    title: "Screens and storms in poor repair",
    body:
      "Torn mesh, bent frames and seized storm clips are not cleaning problems. Ask up front whether a screen that is already damaged will be handled or left in place, so nothing gets worse in the process.",
  },
];

const ASK = [
  "Is this inside and outside, or exterior only? Get the answer in writing — it is the single biggest swing in price.",
  "Are screens, frames, sills and tracks included, or is that extra?",
  "How are hard-water spots and mineral film handled, and is that part of this price?",
  "Is the crew insured, and who is actually on site?",
  "What is the estimate based on — pane count, square footage, stories, condition — and how long does it hold?",
];

const FAQS = [
  {
    q: "Does window cleaning include the inside of the house?",
    a:
      "It depends entirely on what was quoted. Interior glass is a separate scope from exterior glass, and bundles are often sold as exterior-only to keep the entry price down. If the inside matters to you, say so before the estimate rather than after.",
  },
  {
    q: "Why do the frames and sills need separate attention from the glass?",
    a:
      "Because they are made of different material and hold different dirt. Glass is a smooth, non-porous surface that a squeegee clears in one pass. Frames and sills are textured, jointed and horizontal, so they collect and hold film that has to be lifted by hand.",
  },
  {
    q: "Can tracks just be wiped out with a wet rag?",
    a:
      "That is how mud gets made. Track debris is mostly dry dust and grit, and once it is wet it packs into the corners and behind the stops. Vacuuming first is what keeps the job from spreading dirt onto the glass.",
  },
  {
    q: "What if only one or two windows have hard-water spots?",
    a:
      "Say so when you book. Spotting is usually a treatment decision rather than a whole-house problem, and flagging the panes means the crew can plan for it instead of finding it mid-job and either rushing it or adding to the bill.",
  },
];

export default function BlogWhatWindowCleaningIncludes() {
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
              What Professional Window Cleaning Includes in{" "}
              <span className="italic text-accent-300">Springfield, MO</span>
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
                Dec 17, 2026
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
              src={FEATURED_STOREFRONT}
              alt="Commercial storefront with clean plate-glass windows and a spotless glass entry door after a professional window cleaning visit"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            A professional window cleaning should cover the whole window
            assembly — inside and outside glass, frames, sills, screens and the
            tracks — not just the panes, and the quote should say so in writing.
            What window cleaning includes is the thing homeowners most often
            assume rather than ask, and it is where two quotes for the same
            house can look wildly different for reasons that have nothing to do
            with price. The glass is the visible part. The frames, sills,
            screens and tracks are what make the glass look the way it does.
          </p>

          {/* Four parts */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            The four parts of a window most people forget
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Any window is four surfaces wearing one frame. Cleaning one of them
            and calling it done is how a house ends up with spotless panes and a
            grey, tired look from the street.
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PARTS.map((p) => (
              <div
                key={p.title}
                className="p-6 rounded-2xl bg-background-50 border border-background-200/70"
              >
                <span className="w-10 h-10 rounded-full bg-secondary-100 text-secondary-900 flex items-center justify-center">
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

          {/* Why it matters here */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why the detail parts matter more here than in a dry climate
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Southwest Missouri is hard on a window. Pollen season coats
            everything horizontal, summer humidity keeps a film tacky, and the
            red clay in the soil never quite rinses away. That combination is
            why the parts around the glass do as much work as the glass itself.
          </p>
          <div className="mt-7 space-y-4">
            {REASONS.map((r, i) => (
              <div
                key={r.title}
                className="rounded-2xl bg-background-100/70 border border-background-200/70 p-6"
              >
                <div className="text-[11px] tracking-[0.22em] uppercase text-foreground-500 font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-2 font-heading text-base md:text-lg font-semibold text-foreground-950">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm md:text-base text-foreground-700 leading-relaxed">
                  {r.body}
                </p>
              </div>
            ))}
          </div>

          {/* Exterior only */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            When exterior-only makes sense
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Exterior-only is a legitimate scope, and it is usually the right one
            on a rental, a commercial storefront that opens to a public floor,
            or a house where the inside has just been done. It is also the
            version most entry-level bundles are priced on, which is worth
            knowing before you compare two quotes.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            What it should still include is everything outside: the exterior
            glass, the exterior frames and sills, the screens pulled and washed,
            and the tracks vacuumed from the outside faces. If a quote covers
            "exterior glass" and nothing else, that is a pane wipe, not a window
            cleaning — and it will show within a season.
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
                  The question that settles most quote confusion
                </h3>
                <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                  Ask plainly: &ldquo;does that price include screens, sills,
                  frames and tracks?&rdquo; A straight answer in writing tells
                  you more about the job than any hourly rate does.
                </p>
              </div>
            </div>
          </div>

          {/* Hard to reach */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Hard-to-reach glass is a separate conversation
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Second-story exteriors, two-story foyer panes, glass above a
            sunroom or garage roofline, and large fixed panels all change the
            job. They are not harder to clean so much as harder to reach
            safely, and that is where a quote should get specific. Henry&apos;s
            reaches upper glass from the ground with water-fed poles and pure
            water rather than ladders wherever the geometry allows, which is
            both faster and safer than leaning out over a sill.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            The{" "}
            <Link
              to="/blog/clean-second-story-windows-safely"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              guide to cleaning second-story windows safely
            </Link>{" "}
            covers what a homeowner can handle from inside and what should be
            left alone, so this page does not repeat it.
          </p>

          {/* Separate line items */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What is usually a separate line item, not a default
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Four things sit outside a standard window cleaning on most jobs.
            None of them are unreasonable to ask about — they just should not be
            assumed, and they should never be a surprise on the day.
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SEPARATE.map((s) => (
              <div
                key={s.title}
                className="p-6 rounded-2xl bg-background-50 border border-background-200"
              >
                <span className="w-10 h-10 rounded-full bg-accent-100 text-accent-900 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-question-line text-[18px]" />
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
          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            Mineral spotting in particular is worth reading up on before you
            book, because it is the one that most often gets mistaken for bad
            technique. The guide to{" "}
            <Link
              to="/blog/how-to-remove-hard-water-stains-from-windows"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              removing hard water stains from windows
            </Link>{" "}
            explains why glass that keeps drying cloudy is usually a different
            problem rather than a missed spot.
          </p>

          {/* What to ask */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Questions to ask before you book
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Five questions, and the answers should all be in the estimate rather
            than on a phone call you have to remember.
          </p>
          <ul className="mt-6 space-y-3">
            {ASK.map((t) => (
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

          {/* What Henry's includes */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What a visit here actually covers
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Glass hand-cleaned with pure-water systems and squeegees, inside and
            out, with frames, sills, screens and track vacuuming included as
            part of the job rather than an add-on — for homes and businesses
            alike. Henry&apos;s Window Cleaning LLC is based in Ozark, Missouri,
            locally owned by Dylan Henry and family operated, fully insured and
            a registered LLC.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Bundles on the site start at <strong>$189</strong> for exterior
            window cleaning, and there is a <strong>$429</strong> option built
            around an 1,800 sq ft home with a driveway — soft-wash house
            washing, interior and exterior windows, gutter face brightening,
            plus the driveway and sidewalks in one visit. Those are starting
            figures for typical single-story residential work; square footage,
            height, access and condition are what move the final number. Every
            estimate is free, given on-site or from a couple of photos, and
            honored for 30 days.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Beyond glass, the same crew soft-washes house siding, cleans
            concrete and driveways, and handles decks, patios and fences — low
            pressure where a surface needs it, hot water where the region&apos;s
            red clay will not let go. Custom architectural holiday lighting is
            designed, installed, maintained through the season and taken down in
            January, with timers and weatherproof connections handled before the
            crew leaves. If you want to know what any of it costs before you
            commit, the{" "}
            <Link
              to="/blog/window-cleaning-cost-springfield-mo"
              className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer"
            >
              window cleaning cost guide for Springfield
            </Link>{" "}
            breaks that down separately.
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
            Anything else that comes up on a quote is probably answered on the{" "}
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
              Want it spelled out for your house?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Call or text (417) 247-0493, or send a couple of photos and your
              zip code for a free estimate — on-site or from the pictures,
              whichever is easier. It is good for 30 days.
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