const LOGO_URL =
  "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/9ec14eb9-b32b-44f5-b64c-881503a87a7a_compressed_760487895_122098898265415262_3319745245280611546_n.webp";

export default function Intro() {
  return (
    <section id="about" className="bg-background-50 py-24 md:py-32">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="aspect-[4/5] w-full rounded-3xl overflow-hidden bg-background-100">
                <img
                  src="https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/5c6e06ec-b426-4edc-b475-78a2d1b35e4f_compressed_762512979_122099016267415262_154959857215400216_n.webp"
                  alt="Beautifully restored composite deck after Henry's pressure washing"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-8 -right-6 lg:-right-10 w-40 h-40 bg-background-50 rounded-full p-4 border border-background-200 flex items-center justify-center">
                <img
                  src={LOGO_URL}
                  alt="Henry's logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="absolute -bottom-6 -left-4 md:-left-8 bg-primary-900 text-background-50 rounded-2xl px-5 py-4 max-w-[220px]">
                <div className="text-3xl font-heading font-semibold">417</div>
                <div className="text-xs text-background-100/80 mt-1 leading-snug">
                  Proudly serving the 417 area since day one — from Republic
                  to Rogersville.
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 text-xs tracking-[0.24em] uppercase text-primary-600 font-semibold">
              <span className="w-8 h-px bg-primary-500" />
              Meet Dylan Henry
            </div>
            <h2 className="mt-6 font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground-950 leading-[1.05] tracking-tight">
              Small business.{" "}
              <span className="italic text-primary-600">Big pride</span> in
              every pane.
            </h2>
            <p className="mt-8 text-foreground-700 text-base md:text-lg leading-relaxed">
              Henry's Window Cleaning & Pressure Washing was built in
              Ozark, Missouri on one simple idea: treat every home and
              storefront like it's your grandma's. That means arriving on time,
              respecting your property, and never leaving until the last streak
              is gone.
            </p>
            <p className="mt-4 text-foreground-700 text-base md:text-lg leading-relaxed">
              Whether it's a two-story farmhouse in Ozark, a Route 66 fuel
              canopy, or a weathered deck that just needs its color back — we
              show up with the right tools, the right chemistry, and the
              honest hustle of a local team that answers the phone.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-5">
              {[
                { k: "500+", v: "Panes cleaned this season" },
                { k: "40+", v: "Homes restored" },
                { k: "0", v: "Ladders left leaning on your gutters" },
                { k: "24/7", v: "Quote line — text friendly" },
              ].map((s) => (
                <div
                  key={s.v}
                  className="bg-background-100/70 border border-background-200 rounded-2xl px-5 py-5"
                >
                  <div className="font-heading text-3xl md:text-4xl font-semibold text-primary-700">
                    {s.k}
                  </div>
                  <div className="text-xs md:text-sm text-foreground-600 mt-1 leading-snug">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#quote"
                className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-background-50 font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                Request my free quote
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line text-[14px]" />
                </span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 text-primary-700 hover:text-primary-800 font-semibold text-sm px-2 py-3 whitespace-nowrap cursor-pointer"
              >
                See what we clean
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-down-line text-[14px]" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}