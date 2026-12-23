import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

const HERO_IMAGE =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/3a6d72f5-40cf-4b67-bbeb-2c6a9a2bd4fc_compressed_759955134_122099016249415262_1586258112362187039_n.webp";

const COMPARISON_ROWS = [
  { label: "Pressure used", soft: "Household-hose level, under 500 PSI", power: "1,500 to 4,000+ PSI" },
  { label: "What does the work", soft: "Cleaning solution, then a low rinse", power: "Raw force of water" },
  { label: "Damage risk", soft: "Very low on siding, roofs, wood", power: "High on siding, roofs, wood, paint" },
  { label: "Right surfaces", soft: "Vinyl and painted siding, shingle roofs, stucco, decks", power: "Concrete drives, walks, patios, commercial slabs" },
  { label: "How long results hold", soft: "Growth is killed, so it stays gone longer", power: "Surface grime removed, growth returns faster" },
];

const SURFACE_GUIDE = [
  {
    surface: "Vinyl & painted siding",
    method: "Soft wash",
    why: "High pressure can force water behind the panels, peel paint, and leave permanent etch lines. A soft wash lifts the green and black growth without touching the surface.",
  },
  {
    surface: "Asphalt shingle roofs",
    method: "Soft wash only",
    why: "The black streaks are algae eating the shingle. Pressure blows the granules off and can void a warranty. Roof-safe solution kills it instead.",
  },
  {
    surface: "Wood & composite decks",
    method: "Soft wash",
    why: "Pressure splinters wood grain and fuzzes up composite boards, which then need sanding. Gentle solution plus a low rinse keeps the boards intact.",
  },
  {
    surface: "Concrete drives & walks",
    method: "Pressure wash",
    why: "Hard, dense, and forgiving. Pressure strips red-clay staining, tire marks, and embedded dirt that a soft wash would only loosen.",
  },
  {
    surface: "Stucco & fiber cement",
    method: "Soft wash",
    why: "Both are porous. Driven water finds hairline cracks and shows up as a stain inside months later.",
  },
];

const FAQS = [
  {
    q: "Will soft washing hurt my grass, shrubs, or landscaping?",
    a: "Not when it's done properly. We pre-wet plants, control where the runoff goes, and rinse everything down afterward. That's one of the reasons we'd rather do it than hand you a jug of solution — the rinse-down is the part people skip.",
  },
  {
    q: "Can the cleaning solution get behind my window seals or screens?",
    a: "We keep solution off the glass and out of the weep holes on purpose, and we don't spray upward into window frames. If your windows need cleaning too, that's a separate step done with the right tools rather than the house-wash mix.",
  },
  {
    q: "Do you use the same mix on a roof as on siding?",
    a: "No. Roof shingles get a weaker, roof-safe dilution because the goal is to kill the algae without soaking the decking underneath. Siding can take a stronger mix. One jug for everything is how roofs get damaged.",
  },
  {
    q: "Can I just rent a pressure washer and do this myself?",
    a: "On a concrete driveway, sure — with care. On siding, a roof, or a deck, the failure mode isn't a bad cleaning, it's water behind the wall or etched boards that cost more to fix than the cleaning would have. If you're renting for anything other than concrete, call first.",
  },
];

export default function BlogSoftWashingVsPressureWashing() {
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
              <span className="text-background-100/50">Soft Washing vs Pressure Washing</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-sparkling-2-line text-[13px]" />
              </span>
              Homeowner Guide
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              Soft Washing vs Pressure Washing:{" "}
              <span className="italic text-accent-300">Which One Does Your Springfield Home Need?</span>
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-background-100/70">
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center text-accent-300">
                  <i className="ri-user-3-line text-[14px]" />
                </span>
                Henry's Window Cleaning & Pressure Washing
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center text-accent-300">
                  <i className="ri-calendar-line text-[14px]" />
                </span>
                Oct 21, 2026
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
              alt="Clean vinyl siding on a Springfield, MO home after a soft wash house washing service"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Article body */}
        <article className="w-full max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-foreground-700 text-lg md:text-xl leading-relaxed">
            The short answer: if the surface is finished, painted, or porous —
            siding, roofs, stucco, decks — it gets <strong>soft washing</strong>.
            If it's raw, dense concrete — driveways, sidewalks, patios, dumpster
            pads — it gets <strong>pressure washing</strong>. Same crew, same
            truck, completely different tool. Getting that backwards around
            Springfield is how siding ends up holding water and decks end up
            looking fuzzy.
          </p>

          {/* Section 1 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What soft washing actually is
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Soft washing is a low-pressure wash — nothing more forceful than a
            garden hose on steroids — paired with a cleaning solution. The
            solution goes on, it sits, and it does the killing. Then we rinse.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            That is the whole difference, and it matters in the Ozarks
            specifically. Around here the green on your north-facing wall and the
            black streaks running down a roof aren't dirt. They're living
            organisms — algae, mildew, mold — that have rooted into the surface.
            Blast the top off and the roots stay. Kill the roots and the wall
            stays clean through a humid Missouri summer instead of greening back
            up in six weeks.
          </p>

          {/* Section 2 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            What pressure washing actually is
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            Pressure washing removes things by force. Water comes out at 1,500 to
            4,000+ PSI and physically shears dirt, clay, tire marks, and embedded
            grit off a surface. On concrete it's the right call and nothing else
            comes close.
          </p>
          <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
            The problem is that force doesn't know what it's pointed at. It will
            just as happily peel paint, open a seam in vinyl siding, splinter a
            deck board, or strip the granules off a shingle. There's no setting
            that makes high pressure safe for a soft surface — there's only
            choosing a different method.
          </p>

          {/* Comparison */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            The two methods, side by side
          </h2>

          <div className="mt-8 overflow-hidden rounded-2xl border border-background-200">
            <div className="grid grid-cols-3 bg-primary-900 text-background-50 text-sm font-semibold">
              <div className="p-4">Factor</div>
              <div className="p-4">Soft washing</div>
              <div className="p-4">Pressure washing</div>
            </div>
            {COMPARISON_ROWS.map((row, i) => (
              <div
                key={row.label}
                className={`grid grid-cols-3 text-sm ${
                  i % 2 === 0 ? "bg-background-50" : "bg-background-100/60"
                }`}
              >
                <div className="p-4 font-semibold text-foreground-950">{row.label}</div>
                <div className="p-4 text-foreground-700">{row.soft}</div>
                <div className="p-4 text-foreground-700">{row.power}</div>
              </div>
            ))}
          </div>

          {/* Section 4 */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            Which surfaces around Springfield take which
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            This is the part we walk through on every estimate, because most
            houses need both — just not on the same wall.
          </p>

          <div className="mt-7 space-y-4">
            {SURFACE_GUIDE.map((s) => (
              <div
                key={s.surface}
                className="p-6 rounded-2xl bg-background-50 border border-background-200/70"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-heading text-lg font-semibold text-foreground-950">
                    {s.surface}
                  </h3>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.12em] font-semibold ${
                      s.method === "Soft wash"
                        ? "bg-primary-100 text-primary-800"
                        : "bg-accent-100 text-accent-900"
                    }`}
                  >
                    <span className="w-3 h-3 flex items-center justify-center">
                      <i
                        className={`text-[12px] ${
                          s.method === "Soft wash" ? "ri-drop-line" : "ri-flashlight-line"
                        }`}
                      />
                    </span>
                    {s.method}
                  </span>
                </div>
                <p className="mt-2 text-sm text-foreground-700 leading-relaxed">{s.why}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
            A typical Springfield job splits that way: the house wash, gutters,
            and any deck work get soft washed, then the driveway, walkway, and
            patio get pressure washed in the same visit. You can see the
            difference for yourself in our{" "}
            <Link to="/#before-after" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              before and after photos
            </Link>
            .
          </p>

          {/* Section 5 - mistakes */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            The two mistakes we see most often
          </h2>

          <h3 className="mt-8 font-heading text-xl font-semibold text-foreground-950">
            Pointing a pressure washer at vinyl siding
          </h3>
          <p className="mt-3 text-foreground-700 text-base md:text-lg leading-relaxed">
            It looks like it's working — the green disappears instantly — and
            then a few things happen that you can't undo. Water gets driven up
            behind the panels and sits against the house wrap. The locking tabs
            that hold the courses together get bent, so panels flutter in the
            wind afterward. On painted siding, the paint lifts at the edges. And
            because the algae's root structure is still in the vinyl, it comes
            back faster than before. The instant result is real; the damage is
            also real and it isn't covered by cleaning it again.
          </p>

          <h3 className="mt-8 font-heading text-xl font-semibold text-foreground-950">
            Skipping the dwell time
          </h3>
          <p className="mt-3 text-foreground-700 text-base md:text-lg leading-relaxed">
            This is the quiet one. Soft-wash solution needs to sit on the surface
            for several minutes — long enough that the growth actually dies —
            before anything gets rinsed. Rinse too soon and you've done nothing
            but get the wall wet with soap. It looks clean for a week and then
            comes right back. Anyone who sprays solution on and immediately
            rinses is selling you a pressure wash with better marketing.
          </p>

          {/* Section 6 - when not */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            When you should not pressure wash
          </h2>
          <p className="mt-5 text-foreground-700 text-base md:text-lg leading-relaxed">
            A few situations where the answer is "don't," regardless of how
            tempting the result looks:
          </p>
          <ul className="mt-5 space-y-3">
            {[
              "Loose, cracked, or already-failing caulk and window seals — pressure drives water straight into the wall.",
              "Any roof. Not once, not gently, not with a wide tip. It's a soft-wash-only surface.",
              "Weathered or untreated wood, where the grain is already open and will fuzz up permanently.",
              "Old single-pane windows, which can crack from the temperature and pressure change.",
              "Surfaces with flaking paint, where the pressure takes the rest of the paint with it.",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-foreground-700 text-base md:text-lg leading-relaxed">
                <span className="shrink-0 mt-1 w-5 h-5 flex items-center justify-center text-accent-700">
                  <i className="ri-close-circle-line text-[18px]" />
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>

          {/* Section 7 - questions */}
          <h2 className="mt-14 font-heading text-2xl md:text-3xl font-semibold text-foreground-950 leading-tight tracking-tight">
            The questions we actually get asked
          </h2>

          <h3 className="mt-8 font-heading text-xl font-semibold text-foreground-950">
            Does soft washing really kill mold?
          </h3>
          <p className="mt-3 text-foreground-700 text-base md:text-lg leading-relaxed">
            It kills the growth on the surface, which is what you can see and
            what you're paying to get rid of. It doesn't sterilize the wall, and
            no exterior wash does — spores are in the air all the time. What it
            does is remove the colony and the food source it was feeding on, which
            is why a proper soft wash holds far longer than a rinse. Shaded,
            north-facing, and tree-covered walls will always need it again sooner
            than a sunny south wall. That's the Ozarks, not a bad job.
          </p>

          <h3 className="mt-8 font-heading text-xl font-semibold text-foreground-950">
            Is pressure washing ever safe on vinyl siding?
          </h3>
          <p className="mt-3 text-foreground-700 text-base md:text-lg leading-relaxed">
            Not at the pressure that actually cleans it. You can rinse dust off
            vinyl with low pressure, but the moment you turn it up enough to strip
            algae, you're in the range that opens seams and forces water behind
            the panels. There isn't a middle setting that does both. That's why
            siding is a soft-wash surface, full stop.
          </p>

          <h3 className="mt-8 font-heading text-xl font-semibold text-foreground-950">
            Which is better for a deck?
          </h3>
          <p className="mt-3 text-foreground-700 text-base md:text-lg leading-relaxed">
            Soft washing, and it's not close. On wood, high pressure raises the
            grain, which means sanding before you can stain — a job that costs
            more than the cleaning. On composite, pressure fuzzes the surface and
            can leave marks that don't come out. Deck restoration is one of our
            core services for exactly this reason: clean it gently first, then
            address the boards, then protect it.
          </p>

          <h3 className="mt-8 font-heading text-xl font-semibold text-foreground-950">
            How often should a house be washed around here?
          </h3>
          <p className="mt-3 text-foreground-700 text-base md:text-lg leading-relaxed">
            Most Springfield-area homes land on once every 12 to 24 months. Pollen
            season puts a heavy coat on everything in spring, summer humidity
            feeds anything shaded, and homes under trees or on the north side of
            a ridge need the shorter end of that range. If you can see green
            starting on a shaded wall, you're already due — waiting just means the
            growth has had longer to root in.
          </p>

          <p className="mt-8 text-foreground-700 text-base md:text-lg leading-relaxed">
            We handle{" "}
            <Link to="/" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              window cleaning and exterior washing across the 417
            </Link>
            , and the full list of what we do is on the{" "}
            <Link to="/#services" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              services page
            </Link>
            . If you just want the plain answer for your own house,{" "}
            <Link to="/faq" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              our FAQ page
            </Link>{" "}
            covers the questions that come up most, and a{" "}
            <Link to="/#quote" className="text-primary-700 font-semibold hover:text-primary-800 cursor-pointer">
              free on-site quote
            </Link>{" "}
            settles it in about fifteen minutes.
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
              Want a straight answer on your house?
            </h2>
            <p className="mt-3 text-background-100/80 text-sm md:text-base leading-relaxed">
              We'll look at every surface, tell you which method each one needs,
              and give you the number on the spot. Springfield, Ozark, Nixa, and
              the rest of the greater Ozarks — free quote, no pressure.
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