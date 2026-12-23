import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/0356b7dc-285e-4c88-8f1b-9e7ba389b3ed_compressed_Screenshot-2026-08-01-at-7.38.04PM.webp";

const BENEFITS = [
  {
    icon: "ri-sparkling-2-line",
    title: "Streak-free glass, every time",
    body: "Hard water spots, hard-to-reach corners, and that stubborn film that never fully comes off with a bottle of spray — a pro removes all of it with purified water and the right technique, leaving glass you can actually see through.",
  },
  {
    icon: "ri-shield-check-line",
    title: "Longer window lifespan",
    body: "Dirt, mineral deposits, and hard-water etching slowly wear down glass and seals over time. Regular cleaning removes the grit before it scratches and protects frames and sashes from premature decay.",
  },
  {
    icon: "ri-error-warning-line",
    title: "Damage you can't see",
    body: "A pro spots cracked seals, fogged panes, loose caulking, and rotting frames before they turn into water intrusion and expensive replacements.",
  },
  {
    icon: "ri-sun-line",
    title: "More light, lower bills",
    body: "Clean windows let in noticeably more natural light, which means less reliance on lamps and — in winter — a touch more passive solar warmth on sunny days.",
  },
];

const FREQUENCY = [
  {
    t: "Twice a year — the sweet spot",
    d: "For most Springfield homes, a spring and fall clean keeps glass clear through pollen season and the post-winter grime.",
  },
  {
    t: "Quarterly for high-traffic homes",
    d: "If you live near a busy road, construction, or heavy tree cover, more frequent cleanings keep buildup from ever getting ahead of you.",
  },
  {
    t: "Before & after big events",
    d: "Hosting a holiday, selling your home, or welcoming guests? A one-time clean makes the whole place feel brighter and better cared for.",
  },
];

const FAQS = [
  {
    q: "Is professional window cleaning worth the cost?",
    a: "For most homeowners, yes. You're paying for streak-free results you can't reliably get with DIY tools, plus protection for your glass, frames, and seals — which saves you money on repairs down the road.",
  },
  {
    q: "Do you clean both the inside and outside of windows?",
    a: "Yes. We clean interior and exterior glass, along with screens and tracks, so the entire window looks and functions its best — not just the outside pane.",
  },
  {
    q: "How long does a professional window cleaning last?",
    a: "With Springfield's pollen, humidity, and seasonal weather, a professional clean typically looks crisp for several months. Most homeowners schedule twice a year to keep that just-cleaned clarity year-round.",
  },
];

export default function BlogProfessionalWindowCleaningBenefits() {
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
              <span className="text-background-100/50">Window Cleaning Benefits</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-lightbulb-line text-[13px]" />
              </span>
              Homeowner Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              Professional Window Cleaning Benefits Every Homeowner Should Know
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
                Aug 31, 2026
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
            You can buy all the spray, squeegees, and "streak-free" wipes at the
            store — and still end up with glass that catches every glare. There's
            a real reason homeowners across Springfield, Ozark, and Nixa call in
            a pro. Here's what professional window cleaning actually gets you,
            and why it's one of the smartest things you can do for your home.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Streak-free results and better curb appeal
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            The most obvious benefit is also the most satisfying: glass that's
            genuinely, completely clear. Pros use purified or deionized water and
            the right technique to lift the hard-water spots and mineral film
            that ordinary tap water and paper towels just smear around.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            That clarity transforms how your home reads from the street. Bright,
            spotless windows make a house look well-kept and inviting — a huge
            deal whether you're settling in for years or getting ready to sell.
          </p>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Extended window lifespan and frame protection
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Windows aren't just glass — they're a system of frames, seals, and
            tracks. When dirt, pollen, and mineral deposits sit on that system
            month after month, they work like sandpaper. Grit scratches glass,
            hard-water etching permanently dulls the surface, and trapped grime
            rots seals and sashes from the inside.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Regular professional cleaning removes that abrasive buildup before it
            does lasting damage, which means your windows — and the frames around
            them — last noticeably longer.
          </p>

          {/* Section 3 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Safety and hard-to-reach window access
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Second-story windows, tall picture panes, windows over staircases —
            these are exactly where DIY cleaning gets risky. Balancing a ladder
            while stretching with a squeegee is how slips and falls happen, and
            climbing on a roof for a few panes of glass simply isn't worth it.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Professional window cleaners are trained, equipped, and insured for
            this exact work. They reach the high, awkward spots safely and
            thoroughly — the windows you'd normally skip are the ones that get
            done first.
          </p>

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Spotting damage early before costly repairs
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            A trained eye sees more than smudges. During a clean, a pro notices
            the early warning signs most homeowners miss: a seal that's starting
            to fog, caulking pulling away from the frame, a sash that's dragging,
            or the first signs of wood rot.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            Catching those issues early means a quick, inexpensive fix instead of
            a full window replacement or water damage inside your walls. One
            cleaning can quietly save you thousands.
          </p>

          {/* Section 5 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Improved indoor light and energy efficiency
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            A film of grime on your glass is literally filtering the daylight
            coming into your home. Clean windows let in measurably more natural
            light, which brightens every room and lifts the whole feel of the
            space.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            That extra light has a real payoff: less need for lamps during the
            day, and a bit of welcome passive warmth from the winter sun on south
            and west-facing windows.
          </p>

          {/* Benefit highlights */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BENEFITS.map((b) => (
              <div
                key={b.title}
                className="p-6 rounded-2xl bg-background-50 border border-background-200/70"
              >
                <span className="w-10 h-10 rounded-full bg-secondary-100 text-secondary-900 flex items-center justify-center">
                  <span className="w-5 h-5 flex items-center justify-center">
                    <i className={`${b.icon} text-[18px]`} />
                  </span>
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground-950">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                  {b.body}
                </p>
              </div>
            ))}
          </div>

          {/* Section 6 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            How often should you schedule professional cleaning?
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            There's no one-size-fits-all answer, but here's a simple way to think
            about it for an Ozarks home:
          </p>
          <div className="mt-6 space-y-4">
            {FREQUENCY.map((x, i) => (
              <div key={x.t} className="flex gap-4">
                <span className="shrink-0 w-9 h-9 rounded-full bg-accent-100 text-accent-900 flex items-center justify-center text-sm font-semibold">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground-950">
                    {x.t}
                  </h3>
                  <p className="mt-1 text-foreground-700 text-sm md:text-base leading-relaxed">
                    {x.d}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            Wondering what a professional clean runs in the 417? We break it all
            down in our guide to{" "}
            <Link to="/blog/window-cleaning-cost-springfield-mo" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              window cleaning costs in Springfield
            </Link>
            , or browse everything we offer on our{" "}
            <Link to="/#services" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              services page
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
              Ready to see your home in a new light?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              Get a free, honest on-site quote from Henry's Window Cleaning LLC —
              clear glass, protected frames, and a brighter home.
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