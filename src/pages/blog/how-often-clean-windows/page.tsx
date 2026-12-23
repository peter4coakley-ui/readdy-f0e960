import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/0356b7dc-285e-4c88-8f1b-9e7ba389b3ed_compressed_Screenshot-2026-08-01-at-7.38.04PM.webp";

const SCHEDULE = [
  {
    season: "Spring",
    icon: "ri-leaf-line",
    detail:
      "After winter and through the April–May pollen burst, clean both inside and out to clear the yellow-green film that coats every pane in the Ozarks.",
  },
  {
    season: "Summer",
    icon: "ri-sun-line",
    detail:
      "Exterior glass can take a lighter pass, but hard-water spots and bug residue build fast. Interior windows stay a priority through dusty, high-traffic months.",
  },
  {
    season: "Fall",
    icon: "ri-windy-line",
    detail:
      "A thorough clean before the cold sets in — leaves, dirt, and grime from fall storms leave glass dull, and you'll want it clear for the darker months ahead.",
  },
  {
    season: "Winter",
    icon: "ri-snowflake-line",
    detail:
      "Interior-only focus while the outside is icy. Inside glass fogs and collects smudges from closed-up, heater-dry air, so keep the inside sparkling.",
  },
];

const FACTORS = [
  {
    icon: "ri-flower-line",
    title: "Pollen",
    body: "Spring in the Ozarks coats glass with a fine yellow film almost overnight. Homes near wooded areas or fields need a spring cleaning earlier and sometimes a mid-summer touch-up.",
  },
  {
    icon: "ri-drop-line",
    title: "Hard water",
    body: "Springfield's mineral-heavy water leaves white spots when sprinklers or rain dry on glass. Left too long, those spots etch in and get harder to remove.",
  },
  {
    icon: "ri-truck-line",
    title: "Road traffic & construction",
    body: "If you live on a busy street or near a new build, dust, brake dust, and exhaust settle on windows faster and mean more frequent cleanings.",
  },
  {
    icon: "ri-hearts-line",
    title: "Pets & kids",
    body: "Nose prints on the door, little fingerprints on the lower panes — households with kids and pets simply need interior windows cleaned more often.",
  },
];

const SIGNS = [
  "You can see a visible film or haze when light hits the glass",
  "Hard-water spots that don't wipe away with a normal cloth",
  "Windows look dull or cloudy even right after you've cleaned them",
  "You notice streaks or smudges you can't seem to fully remove",
  "It's been more than six months since your last professional clean",
];

const FAQS = [
  {
    q: "How much does professional window cleaning cost in Springfield, MO?",
    a: "It depends on the number of windows, how many stories, and whether you need screens and tracks cleaned too. Henry's offers free on-site quotes, so you'll know your exact price before any work begins — never a generic square-foot rate.",
  },
  {
    q: "Is it better to clean windows in spring or fall?",
    a: "For most Springfield homes, both. A spring clean clears pollen and winter grime, and a fall clean preps your glass for the darker months. Twice a year keeps windows crisp through every season.",
  },
  {
    q: "Do you clean both the inside and outside of windows?",
    a: "Yes. We clean interior and exterior glass, plus screens and tracks on request, so the entire window looks and functions its best.",
  },
];

export default function BlogHowOftenCleanWindows() {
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
              <span className="text-background-100/50">Window Cleaning Frequency</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-calendar-line text-[13px]" />
              </span>
              Homeowner Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              How Often Should You Clean Your Windows?{" "}
              <span className="italic text-accent-300">A Springfield, MO Homeowner's Guide</span>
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
                Sep 14, 2026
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
              alt="Crystal-clear professionally cleaned windows on a Springfield, MO home"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            It's the question every homeowner eventually asks while squinting at
            a smudged pane: how often should I actually clean my windows? In the
            Ozarks, the honest answer isn't one number — it depends on pollen,
            hard water, and what your home faces day to day. Here's a practical
            guide to finding your own rhythm.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Why window cleaning frequency matters in the Ozarks
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Springfield and the surrounding 417 area don't get a gentle climate
            — they get heavy spring pollen, humid summers, mineral-rich hard
            water, and plenty of wind-driven dust. All of it settles on your
            glass and stays there.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Left unchecked, that buildup isn't just a cosmetic problem. Pollen
            and grit work like fine sandpaper, slowly dulling glass and wearing
            down seals and frames. Hard-water spots can permanently etch a pane
            if they sit too long. Cleaning on a regular schedule protects both
            the look of your home and the life of your windows.
          </p>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            A recommended schedule by season
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            For most Springfield-area homes, twice a year is the sweet spot —
            once in spring and once in fall. Here's how each season tends to
            break down:
          </p>
          <div className="mt-7 space-y-4">
            {SCHEDULE.map((s) => (
              <div key={s.season} className="flex gap-4 p-5 rounded-2xl bg-background-50 border border-background-200/70">
                <span className="shrink-0 w-11 h-11 rounded-full bg-secondary-100 text-secondary-900 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className={`${s.icon} text-[20px]`} />
                  </span>
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground-950">
                    {s.season}
                  </h3>
                  <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                    {s.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Factors that change your schedule
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Your ideal frequency shifts based on what your specific home deals
            with. These are the four biggest factors around Springfield:
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FACTORS.map((f) => (
              <div key={f.title} className="p-6 rounded-2xl bg-background-50 border border-background-200/70">
                <span className="w-10 h-10 rounded-full bg-accent-100 text-accent-900 flex items-center justify-center">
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

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Clear signs your windows need a professional
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Not sure if it's time? If any of these ring true, your windows are
            overdue:
          </p>
          <ul className="mt-6 space-y-3">
            {SIGNS.map((sign) => (
              <li key={sign} className="flex items-start gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center mt-0.5">
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-check-line text-[14px]" />
                  </span>
                </span>
                <span className="text-foreground-700 text-base leading-relaxed">
                  {sign}
                </span>
              </li>
            ))}
          </ul>

          {/* Section 5 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What a professional window cleaning actually includes
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            A professional clean is more than a quick wipe. At Henry's, it means
            cleaning both the interior and exterior glass, clearing the sills and
            frames, and addressing screens and tracks so the whole window works
            the way it should. We use purified water and the right technique to
            lift the hard-water spots and mineral film that DIY tools just smear
            around.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            It also includes the high and awkward spots — second-story windows,
            tall picture panes, and glass over staircases — done safely by
            insured professionals rather than from a wobbly ladder. When you
            schedule regularly, you keep that just-cleaned clarity all year
            instead of fighting a season of buildup at once.
          </p>

          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            Want a look at everything we offer, from window cleaning to soft-wash
            house washing and deck restoration? Browse our{" "}
            <Link to="/#services" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              services page
            </Link>
            , or check our{" "}
            <Link to="/faq" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              FAQs
            </Link>{" "}
            for answers to the most common questions. We proudly serve{" "}
            <Link to="/ozark-mo" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              Ozark and the greater Springfield area
            </Link>
            .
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
              Ready for crystal-clear windows?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Get a free, honest on-site quote from Henry's Window Cleaning —
              clear glass, protected frames, and a brighter Springfield home.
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