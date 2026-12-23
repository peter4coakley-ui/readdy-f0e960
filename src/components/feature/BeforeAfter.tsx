import { useRef, useState } from "react";

type Pair = {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  service: string;
  before: string;
  after: string;
};

const PAIRS: Pair[] = [
  {
    id: "deck",
    title: "12-Year Composite Deck",
    subtitle: "Dirt & shadow lifted in one visit",
    location: "Ozark, MO",
    service: "Deck Restoration",
    before:
      "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/3a6d72f5-40cf-4b67-bbeb-2c6a9a2bd4fc_compressed_759955134_122099016249415262_1586258112362187039_n.webp",
    after:
      "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/5c6e06ec-b426-4edc-b475-78a2d1b35e4f_compressed_762512979_122099016267415262_154959857215400216_n.webp",
  },
  {
    id: "siding",
    title: "Weathered Vinyl Siding",
    subtitle: "Algae, pollen and grime — gone.",
    location: "Springfield, MO",
    service: "Soft-Wash House Wash",
    before:
      "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/1fc8a1cc-6d95-4b95-84ff-511ff1474efb_compressed_Screenshot-2026-08-01-at-7.37.47PM.webp",
    after:
      "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/0356b7dc-285e-4c88-8f1b-9e7ba389b3ed_compressed_Screenshot-2026-08-01-at-7.38.04PM.webp",
  },
  {
    id: "storefront",
    title: "Retail Storefront Glass",
    subtitle: "Film, dust and hard-water haze — cleared inside and out.",
    location: "Springfield, MO",
    service: "Commercial Windows",
    before:
      "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/c4fa199f-0903-4d88-8fc6-5db651a5516b_compressed_IMG_2082.webp",
    after:
      "https://storage.helloreaddy.io/project_files/ca93acc6-e82e-4e5c-8273-9611970d51a3/c2c72466-4b36-46dc-8871-35f297d2ad8a_compressed_IMG_2083.webp",
  },
];

function Slider({ pair }: { pair: Pair }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState(50);
  const draggingRef = useRef(false);

  const setFromClientX = (clientX: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, x)));
  };

  const onDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    setFromClientX(e.clientX);
  };
  const onUp = () => {
    draggingRef.current = false;
  };

  return (
    <div className="w-full">
      <div
        ref={wrapRef}
        className="relative w-full aspect-[4/3] md:aspect-[16/10] rounded-3xl overflow-hidden bg-background-200 select-none"
      >
        <img
          src={pair.after}
          alt={`${pair.title} — after`}
          className="absolute inset-0 w-full h-full object-cover object-center"
          draggable={false}
        />
        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${pos}%` }}
        >
          <img
            src={pair.before}
            alt={`${pair.title} — before`}
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{ width: `${100 / (pos / 100 || 1)}%`, minWidth: "100%" }}
            draggable={false}
          />
          <div className="absolute top-4 left-4 bg-primary-950/80 text-background-50 text-[11px] tracking-[0.22em] uppercase font-semibold px-3 py-1.5 rounded-full">
            Before
          </div>
        </div>
        <div className="absolute top-4 right-4 bg-accent-500 text-foreground-950 text-[11px] tracking-[0.22em] uppercase font-semibold px-3 py-1.5 rounded-full">
          After
        </div>

        <div
          className="absolute inset-y-0"
          style={{ left: `calc(${pos}% - 1px)` }}
        >
          <div className="w-0.5 h-full bg-background-50/95" />
        </div>

        <button
          type="button"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          className="ba-handle absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background-50 border border-background-300 flex items-center justify-center cursor-grab active:cursor-grabbing"
          style={{ left: `calc(${pos}% - 24px)` }}
          aria-label="Drag to compare"
        >
          <span className="w-6 h-6 flex items-center justify-center text-primary-700">
            <i className="ri-arrow-left-right-line text-[18px]" />
          </span>
        </button>
      </div>

      <div className="mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div>
          <div className="text-[11px] tracking-[0.22em] uppercase text-primary-600 font-semibold">
            {pair.service} · {pair.location}
          </div>
          <h4 className="mt-2 font-heading text-2xl md:text-3xl font-semibold text-foreground-950">
            <a href="#gallery" className="hover:text-primary-700 cursor-pointer">
              {pair.title}
            </a>
          </h4>
          <p className="mt-1 text-foreground-600 text-sm">{pair.subtitle}</p>
        </div>
        <div className="text-xs text-foreground-500">
          Drag the handle to compare →
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  const [active, setActive] = useState(0);
  const pair = PAIRS[active];

  return (
    <section id="before-after" className="bg-background-50 py-24 md:py-32">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 text-xs tracking-[0.24em] uppercase text-primary-600 font-semibold">
              <span className="w-8 h-px bg-primary-500" />
              Real results, real customers
            </div>
            <h2 className="mt-6 font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground-950 leading-[1.05] tracking-tight">
              The difference is{" "}
              <span className="italic text-primary-600">the details.</span>
            </h2>
            <p className="mt-6 text-foreground-700 text-base md:text-lg leading-relaxed">
              Every one of these transformations was a single visit from the
              Henry's team. Drag the sliders below to see the same surface —
              before we arrived, and after we left.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {PAIRS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActive(i)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide whitespace-nowrap cursor-pointer transition-colors ${
                  active === i
                    ? "bg-primary-700 text-background-50"
                    : "bg-background-100 text-foreground-700 hover:bg-background-200"
                }`}
              >
                {p.service}
              </button>
            ))}
          </div>
        </div>

        <Slider pair={pair} />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              t: "Assessment",
              d: "We inspect surfaces, materials, plants and shutoffs before a single trigger is pulled.",
            },
            {
              t: "Right Chemistry",
              d: "Detergents matched to the surface — algae, tannins, oxidation, grease — no shortcuts.",
            },
            {
              t: "Final Walk-Through",
              d: "We walk it with you. If you spot anything, we handle it before we pack up.",
            },
          ].map((c, i) => (
            <div
              key={c.t}
              className="bg-background-100/70 rounded-2xl border border-background-200 p-6"
            >
              <div className="text-[11px] tracking-[0.22em] uppercase text-foreground-500 font-semibold">
                Step {String(i + 1).padStart(2, "0")}
              </div>
              <div className="mt-2 font-heading text-xl font-semibold text-foreground-950">
                {c.t}
              </div>
              <p className="mt-2 text-sm text-foreground-700 leading-relaxed">
                {c.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}