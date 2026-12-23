const ITEMS = [
  "Fully Insured",
  "Registered LLC",
  "Locally Owned",
  "Free Travel Within 25 Miles",
];

export default function TrustBar() {
  return (
    <section aria-label="Trust indicators" className="bg-background-100 border-b border-background-200">
      <div className="w-full px-5 md:px-10 py-[26px] md:py-[30px] flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:gap-x-[clamp(18px,5vw,85px)]">
        {ITEMS.map((item) => (
          <span
            key={item}
            className="text-[9px] md:text-[11px] tracking-[0.14em] uppercase text-foreground-600 text-center"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}