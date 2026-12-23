import { Link } from "react-router-dom";
import {
  FEATURED_BANK,
  FEATURED_LOWES,
  FEATURED_WASHING,
} from "@/mocks/images";

const TILES = [
  {
    src: FEATURED_BANK,
    alt: "Henry's technician on a ladder squeegee-cleaning the entrance glass at The Seymour Bank storefront",
    label: "Commercial Window Cleaning",
    title: "Seymour Bank",
    position: "object-center",
    to: "/#gallery",
    large: true,
  },
  {
    src: FEATURED_LOWES,
    alt: "Lowe's store entrance with clean glass entry doors and a blue facade sign, with plants and bagged goods displayed on the sidewalk",
    label: "Storefront Care",
    title: "Retail Entrance",
    position: "object-center",
    to: "/#gallery",
    large: false,
  },
  {
    src: FEATURED_WASHING,
    alt: "Henry's crew member on a ladder washing second-story siding and glass on a residential home",
    label: "Exterior Washing",
    title: "Siding & Glass",
    position: "object-top",
    to: "/#gallery",
    large: false,
  },
];

export default function FeaturedWork() {
  return (
    <section id="featured" className="bg-background-100 py-16 md:py-[90px] px-5 md:px-[7vw]">
      <div className="w-full">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8 md:mb-8">
          <div>
            <div className="eyebrow">Trusted for projects big and small</div>
            <h2 className="mt-3 md:mt-2.5 font-heading text-[clamp(32px,5vw,66px)] leading-[1.07] tracking-[-0.025em] text-foreground-950">
              Commercial Excellence.
            </h2>
          </div>
          <p className="text-foreground-600 leading-[1.6] max-w-[400px] text-sm md:text-[15px]">
            From storefront glass to large-scale exterior care, see the
            properties behind the work.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr] gap-3.5 md:grid-rows-[290px_290px]">
          {TILES.map((tile) => (
            <Link
              key={tile.title}
              to={tile.to}
              className={`relative block overflow-hidden bg-background-200 group cursor-pointer ${
                tile.large
                  ? "sm:col-span-2 md:col-span-1 md:row-span-2 h-[320px] sm:h-[380px] md:h-auto"
                  : "h-[220px] md:h-auto"
              }`}
            >
              <img
                src={tile.src}
                alt={tile.alt}
                className={`w-full h-full object-cover ${tile.position} transition-transform duration-[600ms] group-hover:scale-[1.035]`}
              />
              <div className="absolute inset-0 bg-[linear-gradient(transparent_45%,rgba(0,0,0,0.78))]" />
              <span className="absolute left-5 md:left-7 bottom-5 md:bottom-6 flex flex-col gap-2 z-10">
                <small className="text-[10px] tracking-[0.19em] uppercase text-accent-500 font-body">
                  {tile.label}
                </small>
                <strong className="font-heading font-normal text-[clamp(22px,3vw,40px)] leading-[1.1] text-foreground-950">
                  {tile.title}
                </strong>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-6 md:mt-7 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
          <Link to="/#gallery" className="btn-outline cursor-pointer">
            View All Projects
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-arrow-right-up-line text-[14px]" />
            </span>
          </Link>
          <Link
            to="/commercial-window-cleaning-springfield-mo"
            className="group inline-flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase text-accent-500 hover:text-accent-300 transition-colors whitespace-nowrap cursor-pointer"
          >
            Commercial window cleaning in Springfield, MO
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-arrow-right-line text-[13px]" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}