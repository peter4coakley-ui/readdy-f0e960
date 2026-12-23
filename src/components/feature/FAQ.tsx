import { useState } from "react";

const FAQS = [
  {
    q: "What does a Christmas light installation include?",
    a: "We design the roof-line, gutter-line and tree runs, supply and hang commercial-grade C9 and LED strands, set the timers and weatherproof the connections, swing back out for mid-season maintenance, and take every strand down in January. You never touch a ladder.",
  },
  {
    q: "When should I book Christmas lights in Springfield?",
    a: "We're booking the 2026 season now. Holiday installs fill the calendar before December arrives, so the earlier you text us a photo of the house and roofline, the more install dates are open. Call or text (417) 247-0493 anytime — we're always open and text-friendly.",
  },
  {
    q: "Do I need to be home when you clean?",
    a: "Nope. For exterior-only jobs we just need access to a working outdoor spigot and a heads-up on any pets in the yard. For interior windows we'll coordinate a time that works for your schedule.",
  },
  {
    q: "Is pressure washing safe for my siding and paint?",
    a: "We use a soft-wash approach for anything painted or vinyl — low pressure with a professional-grade detergent that lifts algae and mildew at the root. Actual high pressure is reserved for concrete, brick, and select composite decking.",
  },
  {
    q: "How soon can you come out?",
    a: "Most quotes are booked within 48 hours. Text or call (417) 247-0493 with photos and your zip code for the fastest scheduling — same-day appointments are common in the Springfield metro.",
  },
  {
    q: "What areas of Missouri do you serve?",
    a: "We're based in Ozark and travel free of charge to Springfield, Nixa, Republic, Battlefield, Willard, Rogersville and everywhere in the 25-mile radius. Farther out? Give us a call — we'll happily quote the travel honestly.",
  },
  {
    q: "Are you insured and licensed?",
    a: "Yes. Henry's Window Cleaning LLC is a fully insured Missouri business. Certificates of insurance can be sent directly to your property manager or realtor on request.",
  },
  {
    q: "What if I'm not happy with a spot after you leave?",
    a: "Call or text within 48 hours and we come back. Every job includes our streak-free guarantee and a walk-through before we accept payment.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="bg-background-100/70 py-24 md:py-32">
      <div className="w-full max-w-6xl mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-3 text-xs tracking-[0.24em] uppercase text-primary-600 font-semibold">
              <span className="w-8 h-px bg-primary-500" />
              FAQ
            </div>
            <h4 className="mt-6 font-heading text-4xl md:text-5xl font-semibold text-foreground-950 leading-[1.05] tracking-tight">
              <a href="#faq" className="cursor-pointer">
                Answers before you ask.
              </a>
            </h4>
            <p className="mt-5 text-foreground-700 text-base leading-relaxed">
              Still have a question? Text Dylan directly at (417) 247-0493 —
              you'll get a real human, usually within the hour.
            </p>
            <a
              href="#quote"
              className="mt-8 inline-flex items-center gap-2 bg-primary-700 hover:bg-primary-800 text-background-50 font-semibold text-sm px-6 py-3 rounded-full whitespace-nowrap cursor-pointer"
            >
              Ask us anything
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-arrow-right-line text-[14px]" />
              </span>
            </a>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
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
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full flex items-start justify-between gap-5 text-left p-6 cursor-pointer"
                  >
                    <span className={`font-heading text-lg md:text-xl font-semibold leading-snug ${isOpen ? "text-primary-800" : "text-foreground-950"}`}>
                      {item.q}
                    </span>
                    <span
                      className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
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
                    <div className="px-6 pb-6 text-sm md:text-base text-foreground-700 leading-relaxed">
                      {item.a}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}