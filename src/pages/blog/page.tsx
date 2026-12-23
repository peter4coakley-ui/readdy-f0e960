import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import {
  FEATURED_GLASS,
  FEATURED_HEIGHT,
  FEATURED_STOREFRONT,
  FEATURED_WASHING,
  HOLIDAY_IMAGE,
} from "@/mocks/images";

type Post = {
  to: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  read: string;
  image: string;
  alt: string;
};

const POSTS: Post[] = [
  {
    to: "/blog/what-window-cleaning-includes-springfield",
    title: "What Professional Window Cleaning Includes in Springfield, MO",
    excerpt:
      "Frames, sills, screens, tracks and both sides of the glass — what a professional window cleaning actually covers, and the questions that separate a pane wipe from a full visit.",
    category: "Homeowner Guide",
    date: "Dec 17, 2026",
    read: "6 min read",
    image: FEATURED_STOREFRONT,
    alt: "Commercial storefront with clean plate-glass windows and a spotless glass entry door after a professional window cleaning visit",
  },
  {
    to: "/blog/clean-window-screens-tracks",
    title:
      "How to Clean Window Screens and Tracks: A Springfield Homeowner Guide",
    excerpt:
      "Work dry, vacuum the tracks before anything gets wet, wash the screens away from the glass, and clean the panes last. The order that keeps dirt off your windows.",
    category: "Homeowner Guide",
    date: "Dec 10, 2026",
    read: "6 min read",
    image: FEATURED_GLASS,
    alt: "Large floor-to-ceiling windows on a stone Springfield, Missouri home cleaned to a clear streak-free finish",
  },
  {
    to: "/blog/clean-second-story-windows-safely",
    title: "How to Clean Second-Story and Hard-to-Reach Windows Safely",
    excerpt:
      "Ladder work is where window cleaning goes wrong. What you can safely handle yourself, how pros reach upper glass from the ground, and when to stop and call someone.",
    category: "Homeowner Guide",
    date: "Dec 3, 2026",
    read: "6 min read",
    image: FEATURED_HEIGHT,
    alt: "Henry's technician reaching second-story windows and rooftop solar panels with a water-fed pole in Springfield, Missouri",
  },
  {
    to: "/blog/foggy-windows-between-panes-springfield",
    title: "Foggy Windows in Springfield, MO: Why Cleaning Won't Fix It",
    excerpt:
      "Haze between the panes means the sealed glass unit has failed. How to tell the difference from a dirty window, what actually fixes it, and what to do in the meantime.",
    category: "Homeowner Guide",
    date: "Nov 26, 2026",
    read: "6 min read",
    image: FEATURED_GLASS,
    alt: "Large exterior windows on a stone Springfield, Missouri home cleaned to a clear, streak-free finish",
  },
  {
    to: "/blog/solar-panel-cleaning-ozarks",
    title: "Solar Panel Cleaning in the Ozarks: When It's Worth It",
    excerpt:
      "Pollen, red clay dust and droppings dull an array faster than rain can wash it. How pros clean panels safely with pure water — and when it actually pays off.",
    category: "Homeowner Guide",
    date: "Nov 18, 2026",
    read: "6 min read",
    image: FEATURED_HEIGHT,
    alt: "Henry's technician reaching rooftop solar panels with a water-fed pole on a Springfield, Missouri home",
  },
  {
    to: "/blog/black-streaks-on-gutters",
    title: "Why Your Gutters Have Black Streaks (and How to Fix It)",
    excerpt:
      "Black tiger stripes are oxidation and biofilm, not dirt a hose rinses off — what causes them, why high pressure makes it worse, and how hand-scrubbed brightening fixes them.",
    category: "Homeowner Guide",
    date: "Nov 11, 2026",
    read: "6 min read",
    image:
      "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/0672ce33-48c3-410e-a34b-ec1adad5d466_compressed_project-4.webp",
    alt: "Ozarks home with a clean gutter line along the roofline after exterior cleaning",
  },
  {
    to: "/blog/christmas-light-installation-springfield-mo",
    title: "Christmas Light Installation in Springfield, MO",
    excerpt:
      "What Christmas light installation costs in Springfield, MO, and what Henry's includes — design, commercial LED strands, mid-season maintenance and January take-down.",
    category: "Holiday Guide",
    date: "Nov 4, 2026",
    read: "6 min read",
    image: HOLIDAY_IMAGE,
    alt: "Springfield home outlined in multicolor C9 holiday lights installed by Henry's",
  },
  {
    to: "/blog/remove-red-clay-stains-concrete-springfield",
    title: "How to Remove Red Clay Stains from Concrete in Springfield",
    excerpt:
      "Red clay stains on your Springfield driveway? Learn what works, what makes it worse, and when to call a pro for hot-water concrete cleaning.",
    category: "How-To Guide",
    date: "Oct 28, 2026",
    read: "6 min read",
    image: FEATURED_WASHING,
    alt: "Exterior washing work on a Springfield area home with concrete driveway",
  },
  {
    to: "/blog/soft-washing-vs-pressure-washing",
    title: "Soft Washing vs Pressure Washing: Which One Does Your Springfield Home Need?",
    excerpt:
      "Which is safer for your siding? A Springfield, MO homeowner's guide to when each method fits — and what high pressure can ruin.",
    category: "Homeowner Guide",
    date: "Oct 21, 2026",
    read: "5 min read",
    image: FEATURED_WASHING,
    alt: "Soft washing the siding of a two-story Springfield home",
  },
  {
    to: "/blog/window-cleaning-cost-springfield-mo",
    title: "Window Cleaning Cost in Springfield, MO: What to Expect in 2026",
    excerpt:
      "What window cleaning costs in Springfield, MO, what moves the number, and how often most 417 homeowners schedule a visit.",
    category: "Pricing Guide",
    date: "Oct 13, 2026",
    read: "6 min read",
    image: FEATURED_GLASS,
    alt: "Large exterior windows cleaned to a streak-free finish on a stone home",
  },
  {
    to: "/blog/streaky-windows-after-cleaning",
    title: "Why Do Your Windows Look Streaky After Cleaning?",
    excerpt:
      "Streaky windows after cleaning? The most common causes, and how a true streak-free finish is actually reached.",
    category: "How-To Guide",
    date: "Oct 6, 2026",
    read: "5 min read",
    image: FEATURED_GLASS,
    alt: "Exterior window detail showing a clean, streak-free pane",
  },
  {
    to: "/blog/remove-algae-mold-from-siding",
    title: "How to Remove Green Algae and Mold From Your Siding",
    excerpt:
      "Green algae or black mold on your siding? Safe soft-wash removal, when to DIY, and when to call a Springfield, MO pro.",
    category: "Homeowner Guide",
    date: "Sep 29, 2026",
    read: "5 min read",
    image: FEATURED_WASHING,
    alt: "Siding being washed to remove green algae and dark buildup",
  },
  {
    to: "/blog/how-to-remove-hard-water-stains-from-windows",
    title: "How to Remove Hard Water Stains from Your Windows (Springfield, MO)",
    excerpt:
      "Hard water spots ruining your glass? What causes them, DIY-safe removal methods, and when to call a pro.",
    category: "Homeowner Guide",
    date: "Sep 22, 2026",
    read: "5 min read",
    image: FEATURED_GLASS,
    alt: "Window glass with hard water spotting before professional cleaning",
  },
  {
    to: "/blog/how-often-clean-windows",
    title: "How Often Should You Clean Your Windows? A Springfield, MO Homeowner's Guide",
    excerpt:
      "How often to clean your windows in Springfield, MO — a seasonal guide, plus the signs it is time to call a pro.",
    category: "Homeowner Guide",
    date: "Sep 14, 2026",
    read: "5 min read",
    image: FEATURED_GLASS,
    alt: "Clean residential windows with a view of the Ozarks outdoors",
  },
  {
    to: "/blog/professional-window-cleaning-benefits",
    title: "Professional Window Cleaning Benefits Every Homeowner Should Know",
    excerpt:
      "From spotless glass and better curb appeal to longer-lasting windows — why the detail work pays off.",
    category: "Homeowner Guide",
    date: "Aug 31, 2026",
    read: "5 min read",
    image: FEATURED_GLASS,
    alt: "Professional window cleaning on a large residential glass wall",
  },
  {
    to: "/blog/pressure-washing-cost-springfield-mo",
    title: "Pressure Washing Cost Springfield MO: What Homeowners Should Expect in 2026",
    excerpt:
      "What drives pressure washing pricing in Springfield, MO, typical ranges for homes, decks and driveways, and how to budget.",
    category: "Pricing Guide",
    date: "Aug 31, 2026",
    read: "6 min read",
    image: FEATURED_WASHING,
    alt: "Pressure washing exterior surfaces on a Springfield area property",
  },
  {
    to: "/blog/house-washing-cost-springfield-mo",
    title: "House Washing Cost in Springfield, MO | 2026 Pricing Guide",
    excerpt:
      "Soft-wash pricing for siding, plus what changes the number on a two-story home in the 417.",
    category: "Pricing Guide",
    date: "Aug 29, 2026",
    read: "6 min read",
    image: FEATURED_WASHING,
    alt: "House washing a two-story home with soft-wash detergent",
  },
  {
    to: "/blog/deck-restoration-cost-springfield-mo",
    title: "Deck Restoration Cost in Springfield, MO",
    excerpt:
      "What deck cleaning, staining and sealing run in the Ozarks, and how to tell whether restoration is worth it.",
    category: "Pricing Guide",
    date: "Aug 29, 2026",
    read: "5 min read",
    image: FEATURED_WASHING,
    alt: "Restoring an outdoor deck surface before the season",
  },
];

const [featured, ...rest] = POSTS;

export default function Blog() {
  return (
    <div className="bg-background-50 min-h-screen">
      <Navbar />
      <main>
        <section className="relative bg-background-50 pt-[120px] md:pt-[160px] pb-12 md:pb-16 px-5 md:px-[7vw] border-b border-background-200">
          <div className="w-full">
            <div className="eyebrow">The journal</div>
            <h1 className="mt-4 font-heading text-[clamp(38px,7vw,92px)] leading-[1.03] tracking-[-0.035em] text-foreground-950 max-w-[900px]">
              Notes from the Ozarks.
            </h1>
            <p className="mt-6 text-foreground-600 text-[15px] md:text-base leading-[1.7] max-w-[560px]">
              Straight answers on window care, exterior washing, concrete and
              holiday lighting — written by the crew doing the work in
              Springfield, Ozark, Nixa and the surrounding 417.
            </p>
          </div>
        </section>

        <section className="px-5 md:px-[7vw] py-12 md:py-16">
          <Link
            to={featured.to}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-0 border border-background-200 hover:border-background-400 transition-colors cursor-pointer"
          >
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-background-200">
              <img
                src={featured.image}
                alt={featured.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-7 md:p-12 flex flex-col justify-center bg-background-100">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] tracking-[0.2em] uppercase text-foreground-500">
                <span className="text-accent-500">{featured.category}</span>
                <span>{featured.date}</span>
                <span>{featured.read}</span>
              </div>
              <h2 className="mt-5 font-heading text-[clamp(26px,3.4vw,42px)] leading-[1.1] text-foreground-950">
                {featured.title}
              </h2>
              <p className="mt-4 text-foreground-600 text-sm md:text-[15px] leading-[1.7]">
                {featured.excerpt}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-accent-500">
                Read the guide
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line text-[13px]" />
                </span>
              </span>
            </div>
          </Link>

          <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {rest.map((post) => (
              <Link
                key={post.to}
                to={post.to}
                className="group border border-background-200 hover:border-background-400 transition-colors flex flex-col cursor-pointer"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-background-200">
                  <img
                    src={post.image}
                    alt={post.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] tracking-[0.2em] uppercase text-foreground-500">
                    <span className="text-accent-500">{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h2 className="mt-3.5 font-heading text-[21px] md:text-[23px] leading-[1.2] text-foreground-950">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-foreground-600 text-[13px] leading-[1.65]">
                    {post.excerpt}
                  </p>
                  <span className="mt-auto pt-5 inline-flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-accent-500">
                    {post.read}
                    <span className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-arrow-right-line text-[12px]" />
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 md:mt-16 border border-background-200 p-7 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 bg-background-100">
            <div>
              <div className="eyebrow">Projects in the queue</div>
              <h2 className="mt-3 font-heading text-[clamp(24px,3vw,34px)] leading-[1.15] text-foreground-950 max-w-[520px]">
                More field notes are on the way.
              </h2>
              <p className="mt-2 text-foreground-600 text-[13px] leading-relaxed max-w-[520px]">
                Soft-washing an Ozarks house through the seasons, and a full
                walk-through of a professional Christmas light installation.
              </p>
            </div>
            <Link to="/#quote" className="btn-cream cursor-pointer shrink-0">
              Request a Free Quote
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}