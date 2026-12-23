import { HOLIDAY_IMAGE } from "@/mocks/images";

const STEPS = [
  {
    n: "01",
    title: "We walk the property",
    desc: "Roof-line and gutter-line runs get planned first, then trees, railings and entries — so the whole thing reads clean from the street.",
  },
  {
    n: "02",
    title: "We hang and set it",
    desc: "Commercial-grade C9 and LED strands, clipped straight and hung high, with timers and weatherproof connections handled before we leave.",
  },
  {
    n: "03",
    title: "We maintain it",
    desc: "A strand goes out or a timer acts up, you text Dylan and the crew comes back out. Mid-season visits are part of the install.",
  },
  {
    n: "04",
    title: "We take it down",
    desc: "Every strand comes down in January. You never climb a ladder, and nothing is left hanging into February.",
  },
];

export function requestChristmasQuote() {
  window.dispatchEvent(new Event("henrys:preselect-christmas"));
}

export default function ChristmasLights() {
  return (
    <section
      id="christmas-lights"
      className="bg-background-50 py-16 md:py-[90px] px-5 md:px-[7vw] scroll-mt-24"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="eyebrow">Now booking the 2026 season</div>
          <h2 className="mt-3 font-heading text-[clamp(32px,5vw,64px)] leading-[1.06] tracking-[-0.03em] text-foreground-950">
            Be the house the whole street slows down for.
          </h2>
          <p className="mt-6 text-foreground-700 text-[15px] md:text-base leading-[1.75] max-w-[520px]">
            This isn't a box of strands from the hardware store. We design the
            runs for your roofline, install commercial-grade lighting, keep it
            glowing through the season, and take every strand back down in
            January. Every display is designed and quoted per property, with the
            take-down included.
          </p>

          <ol className="mt-8 divide-y divide-background-200 border-t border-background-200">
            {STEPS.map((s) => (
              <li key={s.n} className="py-4 flex gap-5">
                <span className="text-[10px] tracking-[0.22em] text-accent-600 pt-1.5">{s.n}</span>
                <div>
                  <h3 className="font-heading text-[19px] md:text-[21px] text-foreground-950 leading-snug">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-foreground-600 text-[13px] md:text-sm leading-[1.6]">
                    {s.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href="#quote"
              onClick={requestChristmasQuote}
              className="btn-cream cursor-pointer"
            >
              Book Holiday Lighting
            </a>
            <a href="tel:+14172470493" className="btn-outline cursor-pointer">
              (417) 247-0493
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2 relative">
          <div className="w-full aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] max-h-[620px] overflow-hidden bg-background-200">
            <img
              src={HOLIDAY_IMAGE}
              alt="Two-story Springfield home outlined in multicolor C9 holiday lights installed by Henry's"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}