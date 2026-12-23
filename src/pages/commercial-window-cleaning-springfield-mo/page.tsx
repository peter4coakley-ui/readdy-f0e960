import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import {
  FEATURED_BANK,
  FEATURED_COMMERCIAL,
  FEATURED_LOWES,
} from "@/mocks/images";

const STOREFRONT_ENTRY =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/e1286e70-56a4-4e45-8097-9e161c08db9a_compressed_project-11.webp";

export const COMMERCIAL_FAQS = [
  {
    q: "Do you clean storefront glass inside and out?",
    a: "Yes — interior and exterior glass on the same visit. Frames, sills, screens and track vacuuming are included rather than sold as add-ons, so the entrance looks finished from the sidewalk and from inside the store. If a case, display or fixture needs to move to reach the glass, we work that out with whoever is on site before we start.",
  },
  {
    q: "How often should a Springfield business schedule window cleaning?",
    a: "It depends on the property. A storefront on a busy road with a parking lot out front collects road film and brake dust quickly, so monthly or every other month keeps the glass reading clean from the street. An office park or a building set back from traffic can usually stretch to quarterly. Holiday weeks and the run-up to a busy season are worth an extra visit — that is when first impressions are doing the most work.",
  },
  {
    q: "How is commercial pricing determined?",
    a: "Every commercial job is quoted individually after we look at the glass, the access and how often you want us out. Linear feet of glass, number of stories, what kind of ladder or pole work is needed to reach it, and whether there are interior fixtures or furniture to work around all factor in. There is no published commercial rate card because a bank branch and a single storefront are not the same job. Estimates are free and honored for 30 days.",
  },
  {
    q: "Are you insured, and who does the work?",
    a: "Henry's Window Cleaning LLC is a registered LLC and fully insured. Dylan Henry owns the business and the crew doing the work is his — we are not a lead-generation service that hands your property to a subcontractor. If your property manager or risk department needs a certificate of insurance before we arrive, ask and we will send it over.",
  },
  {
    q: "Can you also pressure wash sidewalks and canopies?",
    a: "Yes. Alongside glass we clean storefront concrete, sidewalks, canopies and parking areas, and we handle gutter face brightening on the same visit when the schedule allows. We assess the surface and the surrounding plants and doors before anything gets wet, and we rinse the area down at the end. Architectural holiday lighting for businesses is available seasonally as well.",
  },
];

const INCLUDED = [
  {
    title: "Glass, both sides",
    body: "Interior and exterior panes cleaned on the same visit, so a customer looking in from the sidewalk and a customer looking out from the counter see the same clean glass.",
  },
  {
    title: "Frames and sills",
    body: "Aluminum and storefront frames wiped down along the base, where dust and pollen collect and then streak the glass the first time it rains.",
  },
  {
    title: "Screens",
    body: "Removed, washed and re-hung where they exist, so the view through an open screen is as clear as the glass around it.",
  },
  {
    title: "Track vacuuming",
    body: "Sliding door and window tracks vacuumed out rather than blown down, because grit left in a track works its way back onto the glass.",
  },
  {
    title: "Pure-water and squeegee",
    body: "Glass is hand-cleaned with a pure-water system and squeegees. Deionized water dries without the mineral spotting that tap water leaves behind.",
  },
  {
    title: "Walkthrough at the end",
    body: "Before we pack up, we walk the frontage with you or your manager and take care of anything that catches the light at an angle.",
  },
];

const PROPERTY_TYPES = [
  {
    icon: "ri-store-2-line",
    title: "Retail storefronts",
    body: "Entrance doors, display glass and side windows, cleaned around hours so the frontage reads sharp before you unlock.",
  },
  {
    icon: "ri-bank-line",
    title: "Bank branches",
    body: "Branch entrances and teller glass, plus the frame and sill detail that shows up most under lobby lighting.",
  },
  {
    icon: "ri-hotel-line",
    title: "Hotels and hospitality",
    body: "Lobby, entry and ground-floor glass, where guests form their first impression before they reach the desk.",
  },
  {
    icon: "ri-building-4-line",
    title: "Offices",
    body: "Suite entrances, corridor glass and windows across a floor plate, scheduled around your team's working day.",
  },
  {
    icon: "ri-layout-masonry-line",
    title: "Large glass facades",
    body: "Multi-story glass and stone frontage reached with water-fed poles and ladders, with the access planned before we arrive.",
  },
];

const STOREFRONT_TIPS = [
  {
    title: "The entrance is what people read first",
    body: "Customers walking in are not studying the signage — they are looking through the door. Smudged glass and a dull frame undercut a clean interior more than almost anything else on the property.",
  },
  {
    title: "Entrance glass and door frames soil fastest",
    body: "Hands, bags and carts touch the door constantly, and the frame catches parking-lot dust, brake film and road spray from every passing car. That is why the glass beside an entrance usually looks worse than the panes ten feet away.",
  },
  {
    title: "Keep the exterior mat working for you",
    body: "An entry mat that actually traps grit stops it from being tracked in and wiped onto the inside of the door glass. Replace one that has flattened out — it is one of the cheapest durability upgrades a storefront has.",
  },
  {
    title: "Watch the sprinklers",
    body: "A head pointed at the glass leaves hard-water spots that build up over weeks and are much harder to remove than ordinary dust. Aiming it away from the frontage saves a lot of polishing.",
  },
  {
    title: "Report the first film, not the whole pane",
    body: "Pollen and dust are easy to lift while they are fresh. Left through a humid stretch they cure onto warm glass and take more time — and more of your budget — to clear.",
  },
];

export default function CommercialWindowCleaningPage() {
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

          <div className="relative w-full max-w-4xl mx-auto px-5 md:px-10 pt-36 pb-16 md:pt-44 md:pb-20">
            <nav className="flex items-center gap-2 text-xs text-background-100/70">
              <Link to="/" className="hover:text-background-50 cursor-pointer">
                Home
              </Link>
              <span className="w-3 h-3 flex items-center justify-center">
                <i className="ri-arrow-right-s-line text-[12px]" />
              </span>
              <Link
                to="/#services"
                className="hover:text-background-50 cursor-pointer"
              >
                Services
              </Link>
              <span className="w-3 h-3 flex items-center justify-center">
                <i className="ri-arrow-right-s-line text-[12px]" />
              </span>
              <span className="text-background-100/50">Commercial</span>
            </nav>

            <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold bg-accent-500/15 text-accent-300 border border-accent-500/30">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-store-2-line text-[13px]" />
              </span>
              Commercial glass · Springfield, MO
            </div>

            <h1 className="mt-6 font-heading text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight">
              Commercial Window Cleaning in{" "}
              <span className="italic text-accent-300">Springfield, MO</span>
            </h1>

            <p className="mt-6 text-background-100/80 text-base md:text-lg leading-relaxed max-w-2xl">
              Henry&apos;s commercial window cleaning in Springfield, MO covers
              glass inside and out — storefronts, bank branches, hotels, offices
              and larger glass facades across the surrounding Ozarks. Frames,
              sills, screens and track vacuuming are part of the job, and every
              pane is hand-cleaned with pure-water systems and squeegees.
              Estimates are free, given on-site or from a couple of photos, and
              honored for 30 days. Call or text (417) 247-0493.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+14172470493"
                className="btn-cream cursor-pointer"
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-phone-fill text-[14px]" />
                </span>
                Call or text (417) 247-0493
              </a>
              <Link to="/#quote" className="btn-outline !text-foreground-950 cursor-pointer">
                Request a free estimate
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line text-[14px]" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Credibility strip */}
        <section className="bg-background-100 border-b border-background-200">
          <div className="w-full px-5 md:px-[7vw] py-5 md:py-6">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-foreground-600">
              <span>Fully Insured</span>
              <span className="hidden sm:block w-px h-3 bg-background-400" />
              <span>Registered LLC</span>
              <span className="hidden sm:block w-px h-3 bg-background-400" />
              <span>Locally Owned in Ozark, MO</span>
              <span className="hidden sm:block w-px h-3 bg-background-400" />
              <span>Free Travel Within 25 Miles</span>
            </div>
          </div>
        </section>

        {/* What a visit includes */}
        <section className="w-full max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="max-w-2xl">
            <div className="eyebrow">The visit</div>
            <h2 className="mt-3 font-heading text-[clamp(30px,4.6vw,54px)] leading-[1.08] tracking-[-0.025em] text-foreground-950">
              What a commercial window cleaning visit includes
            </h2>
            <p className="mt-5 text-foreground-600 text-[15px] md:text-base leading-[1.7]">
              No line items you have to chase. This is what shows up on the work
              order whether we are cleaning a single storefront or a full glass
              facade.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-background-200">
            {INCLUDED.map((item, i) => (
              <div
                key={item.title}
                className="bg-background-50 p-6 md:p-8 flex flex-col"
              >
                <span className="font-body text-[10px] tracking-[0.24em] uppercase text-accent-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-heading text-[22px] md:text-[24px] leading-[1.2] text-foreground-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-[13px] md:text-sm text-foreground-600 leading-[1.7]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Property types */}
        <section className="bg-background-100 border-y border-background-200">
          <div className="w-full max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24">
            <div className="max-w-2xl">
              <div className="eyebrow">Property types</div>
              <h2 className="mt-3 font-heading text-[clamp(30px,4.6vw,54px)] leading-[1.08] tracking-[-0.025em] text-foreground-950">
                Commercial properties we clean
              </h2>
              <p className="mt-5 text-foreground-600 text-[15px] md:text-base leading-[1.7]">
                Different frontages need different access, different timing and
                different care around customers. Here is where most of our
                commercial work happens.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {PROPERTY_TYPES.map((p) => (
                <div
                  key={p.title}
                  className="bg-background-200/60 border border-background-300/60 p-6 md:p-7 flex flex-col"
                >
                  <span className="w-10 h-10 flex items-center justify-center border border-background-400 text-accent-500">
                    <i className={`${p.icon} text-[19px]`} />
                  </span>
                  <h3 className="mt-5 font-heading text-[21px] md:text-[23px] leading-[1.2] text-foreground-950">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[13px] md:text-sm text-foreground-600 leading-[1.7]">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Photo band */}
            <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <figure className="relative aspect-[4/3] overflow-hidden bg-background-200">
                <img
                  src={FEATURED_BANK}
                  alt="Henry's technician on a ladder squeegee-cleaning the entrance glass at a bank branch storefront"
                  className="w-full h-full object-cover object-center"
                />
              </figure>
              <figure className="relative aspect-[4/3] overflow-hidden bg-background-200">
                <img
                  src={FEATURED_LOWES}
                  alt="Retail store entrance with clean glass entry doors, a blue facade sign and plants displayed on the sidewalk"
                  className="w-full h-full object-cover object-center"
                />
              </figure>
              <figure className="relative aspect-[4/3] overflow-hidden bg-background-200">
                <img
                  src={FEATURED_COMMERCIAL}
                  alt="Hotel exterior with clean glass entrance doors and signage after a commercial window cleaning visit"
                  className="w-full h-full object-cover object-center"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* Between visits */}
        <section className="w-full max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="eyebrow">Between visits</div>
              <h2 className="mt-3 font-heading text-[clamp(28px,4.2vw,48px)] leading-[1.1] tracking-[-0.025em] text-foreground-950">
                Keeping a storefront presentable between visits
              </h2>
              <p className="mt-5 text-foreground-600 text-[15px] md:text-base leading-[1.7]">
                A professional cleaning resets the glass. What happens in the
                weeks after decides how long it holds up — and most of it costs
                nothing.
              </p>
              <div className="mt-8 relative aspect-[4/3] w-full overflow-hidden bg-background-200">
                <img
                  src={STOREFRONT_ENTRY}
                  alt="Clean commercial entry glass and door frames looking out over a parking lot"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-background-200 border-t border-background-200">
                {STOREFRONT_TIPS.map((tip, i) => (
                  <div key={tip.title} className="py-6 first:pt-6">
                    <div className="flex items-baseline gap-4">
                      <span className="font-body text-[10px] tracking-[0.22em] uppercase text-accent-600 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-heading text-[20px] md:text-[23px] leading-[1.25] text-foreground-950">
                          {tip.title}
                        </h3>
                        <p className="mt-2.5 text-[13px] md:text-sm text-foreground-600 leading-[1.75]">
                          {tip.body}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Scheduling */}
        <section className="bg-background-100 border-y border-background-200">
          <div className="w-full max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-6">
                <div className="eyebrow">Scheduling</div>
                <h2 className="mt-3 font-heading text-[clamp(28px,4.2vw,48px)] leading-[1.1] tracking-[-0.025em] text-foreground-950">
                  Estimates and timing that fit your business
                </h2>
                <p className="mt-5 text-foreground-600 text-[15px] md:text-base leading-[1.7]">
                  We would rather look at the property than guess at it. Send a
                  couple of photos of the frontage and your ZIP code, or ask us
                  to walk it with you on site — either way the estimate is free,
                  firm, and good for 30 days.
                </p>
                <p className="mt-4 text-foreground-600 text-[15px] md:text-base leading-[1.7]">
                  Once you have a number, call or text and we will work out a
                  visit window that suits your opening hours, so glass is being
                  cleaned before the doors open rather than in the middle of a
                  busy afternoon.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Link to="/#quote" className="btn-cream cursor-pointer">
                    Send photos for a quote
                  </Link>
                  <a
                    href="tel:+14172470493"
                    className="btn-outline cursor-pointer"
                  >
                    <span className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-phone-fill text-[13px]" />
                    </span>
                    Text (417) 247-0493
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 lg:pl-10 lg:border-l lg:border-background-200">
                <div className="text-[10px] tracking-[0.24em] uppercase text-foreground-500">
                  What we need to quote it
                </div>
                <ol className="mt-6 space-y-5">
                  {[
                    "Photos of the frontage, or an on-site walk-through",
                    "How many stories, and whether the glass is reachable from the ground",
                    "Rough linear footage of glass, or just the number of entrances",
                    "Any interior fixtures, cases or furniture to work around",
                    "How often you would like the glass cleaned",
                  ].map((step, i) => (
                    <li key={step} className="flex items-baseline gap-4">
                      <span className="font-heading text-[18px] text-accent-600 shrink-0 w-6">
                        {i + 1}
                      </span>
                      <span className="text-[13px] md:text-sm text-foreground-700 leading-[1.7]">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="mt-7 text-xs text-foreground-500 leading-relaxed">
                  No published commercial rate card — every property is quoted on
                  its own glass, access and frequency.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Other exterior work */}
        <section className="w-full max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="max-w-2xl">
            <div className="eyebrow">Beyond the glass</div>
            <h2 className="mt-3 font-heading text-[clamp(30px,4.6vw,54px)] leading-[1.08] tracking-[-0.025em] text-foreground-950">
              Other exterior work for commercial properties
            </h2>
            <p className="mt-5 text-foreground-600 text-[15px] md:text-base leading-[1.7]">
              The same crew handles the surfaces around the glass, so the whole
              frontage comes back into line in one visit instead of three
              separate contractors.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {[
              {
                icon: "ri-drop-line",
                title: "Commercial pressure washing",
                body: "Storefront concrete, sidewalks, canopies and parking areas — hot water where the grime needs it, low pressure where the surface demands it, and a rinse down at the end.",
                to: "/blog/pressure-washing-cost-springfield-mo",
                linkLabel: "What pressure washing costs",
              },
              {
                icon: "ri-brush-line",
                title: "Gutter brightening",
                body: "The black tiger stripes on a gutter face are oxidation and a biofilm of algae and road grime, not loose dirt. We treat it, hand-scrub it and rinse it, and it is included with a house wash.",
                to: "/blog/black-streaks-on-gutters",
                linkLabel: "Why gutters streak",
              },
              {
                icon: "ri-lightbulb-flash-line",
                title: "Architectural holiday lighting",
                body: "Commercial-grade C9 and LED strands designed to your roofline and gutter line, with timers and weatherproof connections, maintenance through the season, and January take-down.",
                to: "/blog/christmas-light-installation-springfield-mo",
                linkLabel: "How the install works",
              },
            ].map((s) => (
              <div
                key={s.title}
                className="bg-background-100/70 border border-background-200 p-6 md:p-7 flex flex-col"
              >
                <span className="w-10 h-10 flex items-center justify-center border border-background-400 text-accent-500">
                  <i className={`${s.icon} text-[19px]`} />
                </span>
                <h3 className="mt-5 font-heading text-[21px] md:text-[23px] leading-[1.2] text-foreground-950">
                  {s.title}
                </h3>
                <p className="mt-3 text-[13px] md:text-sm text-foreground-600 leading-[1.7]">
                  {s.body}
                </p>
                <Link
                  to={s.to}
                  className="mt-auto pt-6 inline-flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase text-accent-500 hover:text-accent-300 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {s.linkLabel}
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-arrow-right-line text-[13px]" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Service area */}
        <section className="bg-background-100 border-y border-background-200">
          <div className="w-full max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-7">
                <div className="eyebrow">Service area</div>
                <h2 className="mt-3 font-heading text-[clamp(28px,4.2vw,48px)] leading-[1.1] tracking-[-0.025em] text-foreground-950">
                  Serving Springfield businesses and the 417
                </h2>
                <p className="mt-5 text-foreground-600 text-[15px] md:text-base leading-[1.7] max-w-[540px]">
                  We are based in Ozark, Missouri, and travel free within 25
                  miles — which covers Springfield and most of the surrounding
                  Ozarks. If your property is in one of these towns, we are
                  already working nearby.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {[
                    "Springfield",
                    "Ozark",
                    "Nixa",
                    "Republic",
                    "Battlefield",
                    "Willard",
                    "Rogersville",
                    "Strafford",
                    "Fair Grove",
                    "Clever",
                    "Billings",
                    "Highlandville",
                  ].map((c) => (
                    <span
                      key={c}
                      className="px-3.5 py-2 border border-background-300 text-[11px] tracking-[0.08em] text-foreground-700"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 lg:pl-10 lg:border-l lg:border-background-200">
                <div className="text-[10px] tracking-[0.24em] uppercase text-foreground-500">
                  Commercial line
                </div>
                <a
                  href="tel:+14172470493"
                  className="mt-2 block font-heading text-[clamp(26px,3.4vw,34px)] text-foreground-950 hover:text-accent-500 transition-colors whitespace-nowrap cursor-pointer"
                >
                  (417) 247-0493
                </a>
                <div className="mt-5 space-y-2.5 text-[13px] md:text-sm text-foreground-600">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[9px] tracking-[0.2em] uppercase text-foreground-500 w-20 shrink-0">
                      Based
                    </span>
                    Ozark, Missouri
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-[9px] tracking-[0.2em] uppercase text-foreground-500 w-20 shrink-0">
                      Hours
                    </span>
                    Always open · text-friendly
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-[9px] tracking-[0.2em] uppercase text-foreground-500 w-20 shrink-0">
                      Email
                    </span>
                    <a
                      href="mailto:dylanhenry399@gmail.com"
                      className="hover:text-accent-500 break-all cursor-pointer"
                    >
                      dylanhenry399@gmail.com
                    </a>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-[9px] tracking-[0.2em] uppercase text-foreground-500 w-20 shrink-0">
                      Owner
                    </span>
                    Dylan Henry · locally owned
                  </div>
                </div>
                <p className="mt-6 text-xs text-foreground-500 leading-relaxed">
                  Family operated, registered LLC and fully insured. Certificates
                  of insurance available for property managers on request.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="w-full max-w-3xl mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="eyebrow">Commercial questions</div>
          <h2 className="mt-3 font-heading text-[clamp(28px,4.2vw,48px)] leading-[1.1] tracking-[-0.025em] text-foreground-950">
            What businesses ask before booking
          </h2>
          <p className="mt-5 text-foreground-600 text-[15px] md:text-base leading-[1.7]">
            The five questions we get from storefronts, branch managers and
            property managers — answered without the runaround.
          </p>

          <div className="mt-9 border-t border-background-200">
            {COMMERCIAL_FAQS.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={item.q} className="border-b border-background-200">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start justify-between gap-6 text-left py-5 cursor-pointer"
                  >
                    <span className="font-heading text-[18px] md:text-[21px] font-normal leading-snug text-foreground-950">
                      {item.q}
                    </span>
                    <span className="shrink-0 w-7 h-7 flex items-center justify-center text-accent-500">
                      <i
                        className={`text-[18px] ${
                          isOpen ? "ri-subtract-line" : "ri-add-line"
                        }`}
                      />
                    </span>
                  </button>
                  {isOpen ? (
                    <p className="pb-6 pr-8 text-[13px] md:text-sm text-foreground-600 leading-[1.75]">
                      {item.a}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>

        {/* Related links */}
        <section className="bg-background-100 border-t border-background-200">
          <div className="w-full max-w-6xl mx-auto px-5 md:px-10 py-14 md:py-20">
            <div className="eyebrow">Keep reading</div>
            <h2 className="mt-3 font-heading text-[clamp(26px,3.8vw,42px)] leading-[1.12] tracking-[-0.025em] text-foreground-950">
              Pricing guides and local details
            </h2>
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
              {[
                {
                  to: "/blog/window-cleaning-cost-springfield-mo",
                  label: "What window cleaning costs in Springfield",
                },
                {
                  to: "/blog/pressure-washing-cost-springfield-mo",
                  label: "What pressure washing costs here",
                },
                {
                  to: "/faq",
                  label: "Answers to common questions",
                },
                {
                  to: "/ozark-mo",
                  label: "Our Ozark, Missouri service page",
                },
                {
                  to: "/",
                  label: "Henry's Window Cleaning home",
                },
                {
                  to: "/#quote",
                  label: "Request a free estimate",
                },
              ].map((l) => (
                <Link
                  key={l.to + l.label}
                  to={l.to}
                  className="group flex items-center justify-between gap-4 py-3 border-b border-background-300/60 hover:border-accent-500 transition-colors cursor-pointer"
                >
                  <span className="text-[13px] md:text-sm text-foreground-700 group-hover:text-foreground-950 transition-colors">
                    {l.label}
                  </span>
                  <span className="w-4 h-4 flex items-center justify-center text-accent-500">
                    <i className="ri-arrow-right-line text-[13px]" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="w-full max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="bg-primary-900 text-background-50 p-8 md:p-12 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full bg-secondary-700/20 blur-3xl pointer-events-none" />
            <div className="relative">
              <div className="text-[10px] tracking-[0.24em] uppercase text-accent-500">
                Free estimates
              </div>
              <h2 className="mt-3 font-heading text-[clamp(28px,4.2vw,48px)] leading-[1.1] tracking-[-0.025em]">
                Ready for a cleaner storefront?
              </h2>
              <p className="mt-4 text-background-100/85 text-sm md:text-base leading-[1.75] max-w-2xl">
                Call or text Dylan at (417) 247-0493, or send a couple of photos
                of your frontage with your ZIP code and we will put a free
                estimate together — on-site or from the photos, your choice.
                Firm for 30 days, no obligation.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a href="tel:+14172470493" className="btn-cream cursor-pointer">
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-phone-fill text-[14px]" />
                  </span>
                  Call (417) 247-0493
                </a>
                <Link
                  to="/#quote"
                  className="btn-outline !text-foreground-950 cursor-pointer"
                >
                  Request a free estimate
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-arrow-right-line text-[14px]" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}