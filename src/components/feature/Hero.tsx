import { Link } from "react-router-dom";
import { HERO_IMAGE } from "@/mocks/images";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[600px] md:min-h-[min(95vh,860px)] w-full flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Brick Ozarks home outlined in warm-white C9 holiday lights, lighting the driveway and entry"
          className="w-full h-full object-cover object-[54%_center] md:object-[center_46%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#101112_0%,rgba(16,17,18,0.20)_65%,rgba(16,17,18,0.06)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,6,0.70)_0%,rgba(5,5,6,0.34)_45%,transparent_78%)]" />
      </div>

      <div className="relative z-10 w-full px-5 md:px-[8vw] pb-[70px] md:pb-[110px] pt-32">
        <div className="eyebrow max-w-[520px]">
          Southwest Missouri · Residential &amp; Commercial
        </div>

        <h1 className="mt-5 md:mt-6 font-heading font-normal text-foreground-950 text-[clamp(48px,7.2vw,106px)] leading-[1.02] tracking-[-0.035em] max-w-[1050px]">
          Exceptional Work.
          <br />
          Lasting Impressions.
        </h1>

        <p className="mt-6 md:mt-8 max-w-[480px] text-foreground-700 text-[15px] md:text-base leading-[1.65]">
          Premium exterior care and architectural holiday lighting for homes and
          businesses across Southwest Missouri.
        </p>

        <div className="mt-8 md:mt-9 flex flex-wrap gap-3.5">
          <Link to="/#quote" className="btn-cream cursor-pointer">
            Request a Free Quote
          </Link>
          <a href="#gallery" className="btn-outline cursor-pointer">
            Explore Our Work
          </a>
        </div>
      </div>
    </section>
  );
}