import { type ReactNode, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";

type LegalLayoutProps = {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
};

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-heading text-[22px] md:text-[27px] leading-[1.2] text-foreground-950">
        {heading}
      </h2>
      <div className="mt-3.5 space-y-3.5 text-foreground-700 text-[14px] md:text-[15px] leading-[1.8]">
        {children}
      </div>
    </section>
  );
}

export function LegalList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 pl-0">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span className="shrink-0 mt-[9px] w-1 h-1 bg-accent-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function LegalLayout({
  title,
  updated,
  intro,
  children,
}: LegalLayoutProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [title]);

  return (
    <div className="bg-background-50 min-h-screen">
      <Navbar />
      <main>
        <section className="border-b border-background-200 px-5 md:px-[7vw] pt-[118px] md:pt-[168px] pb-10 md:pb-12">
          <div className="w-full">
            <div className="eyebrow">Legal</div>
            <h1 className="mt-3 font-heading text-[clamp(34px,5vw,62px)] leading-[1.07] tracking-[-0.025em] text-foreground-950">
              {title}
            </h1>
            <p className="mt-4 text-[11px] tracking-[0.18em] uppercase text-foreground-500">
              Last updated {updated}
            </p>
            <p className="mt-5 max-w-[620px] text-foreground-600 text-[14px] md:text-[15px] leading-[1.75]">
              {intro}
            </p>
          </div>
        </section>

        <article className="px-5 md:px-[7vw] py-12 md:py-16">
          <div className="w-full max-w-[820px] space-y-10 md:space-y-11">
            {children}
          </div>

          <div className="mt-12 md:mt-14 max-w-[820px] border border-background-300 bg-background-100 px-6 py-6 md:px-8 md:py-7">
            <div className="text-[10px] tracking-[0.22em] uppercase text-foreground-500">
              Questions about this policy
            </div>
            <p className="mt-3 text-foreground-700 text-[14px] leading-[1.75]">
              Henry&apos;s Window Cleaning LLC · Ozark, Missouri ·{" "}
              <a
                href="tel:+14172470493"
                className="underline hover:text-accent-500 cursor-pointer whitespace-nowrap"
              >
                (417) 247-0493
              </a>{" "}
              ·{" "}
              <a
                href="mailto:dylanhenry399@gmail.com"
                className="underline hover:text-accent-500 cursor-pointer break-all"
              >
                dylanhenry399@gmail.com
              </a>
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[12px]">
              <Link to="/privacy-policy" className="text-accent-500 hover:text-accent-300 cursor-pointer">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="text-accent-500 hover:text-accent-300 cursor-pointer">
                Terms of Service
              </Link>
              <Link to="/cookie-policy" className="text-accent-500 hover:text-accent-300 cursor-pointer">
                Cookie Policy
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}