import { googleReviews } from "@/mocks/reviews";

const GOOGLE_PROFILE_URL = "https://share.google/HvQKYe3GN4l01waMD";

const STARS = [0, 1, 2, 3, 4];

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="bg-background-100 py-16 md:py-[90px] px-5 md:px-[7vw] scroll-mt-24"
    >
      <div className="w-full">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-9 lg:gap-14">
          <div className="lg:max-w-[600px]">
            <div className="eyebrow">Our reputation</div>
            <h2 className="mt-3 font-heading text-[clamp(32px,5vw,66px)] leading-[1.07] tracking-[-0.025em] text-foreground-950">
              Customer Reviews.
            </h2>
            <p className="mt-4 md:mt-5 text-foreground-600 text-[15px] md:text-base leading-[1.7]">
              Every quote below was left on Henry&apos;s Google Business Profile
              by a Springfield-area homeowner or business owner. Nothing edited,
              nothing invented.
            </p>
          </div>

          <div className="w-full lg:w-[318px] shrink-0 border border-background-400/60 bg-background-50 px-6 py-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-end gap-2.5">
                  <span className="font-heading text-[44px] leading-none text-foreground-950">
                    5.0
                  </span>
                  <span className="flex items-center gap-0.5 pb-1.5">
                    {STARS.map((s) => (
                      <span key={s} className="w-3.5 h-3.5 flex items-center justify-center text-accent-500">
                        <i className="ri-star-fill text-[13px]" />
                      </span>
                    ))}
                  </span>
                </div>
                <div className="mt-3 text-[10px] tracking-[0.2em] uppercase text-foreground-500">
                  Google reviews · quoted below
                </div>
              </div>
              <span className="w-9 h-9 shrink-0 rounded-full border border-foreground-600/50 flex items-center justify-center font-heading text-[16px] text-foreground-900">
                G
              </span>
            </div>

            <div className="mt-5 pt-5 border-t border-background-400/50 text-[11px] leading-[1.7] text-foreground-500">
              Henry&apos;s Window Cleaning LLC
              <br />
              Ozark, MO · Serving Springfield &amp; the Ozarks
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-12 max-w-[760px]">
          {googleReviews.map((r) => (
            <figure key={r.name} className="border-t border-background-400/60 py-7">
              <span className="flex items-center gap-0.5 mb-3">
                {STARS.map((s) => (
                  <span key={s} className="w-3 h-3 flex items-center justify-center text-accent-500">
                    <i className="ri-star-fill text-[11px]" />
                  </span>
                ))}
              </span>
              <blockquote className="italic text-foreground-600 text-[15px] md:text-[17px] leading-[1.7]">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-[10px] tracking-[0.2em] uppercase text-foreground-500">
                {r.name} <span className="text-foreground-400">— {r.where}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-4 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cream"
          >
            Leave a Google review
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-arrow-right-up-line text-[15px]" />
            </span>
          </a>
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Read all reviews on Google
          </a>
        </div>

        <p className="mt-5 text-[11px] text-foreground-500 leading-relaxed max-w-[640px]">
          Worked with us recently? A short Google review is the single biggest
          help to a local crew. Fully insured · 100% satisfaction guaranteed.
        </p>
      </div>
    </section>
  );
}