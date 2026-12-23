import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { label: "Our Work", to: "/#gallery" },
  { label: "Services", to: "/#services" },
  {
    label: "Commercial",
    to: "/commercial-window-cleaning-springfield-mo",
  },
  { label: "Reviews", to: "/#reviews" },
  { label: "Blog", to: "/blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-background-50/95 backdrop-blur-md border-b border-background-200"
          : "bg-gradient-to-b from-black/55 to-transparent"
      }`}
    >
      <div className="w-full h-[74px] md:h-[86px] px-5 md:px-10 lg:px-14 flex items-center justify-between">
        <Link to="/" className="flex flex-col leading-none cursor-pointer">
          <span className="font-body text-[19px] md:text-[21px] font-extrabold tracking-[0.2em] text-foreground-950">
            HENRY'S
          </span>
          <span className="mt-1.5 text-[8px] md:text-[9px] font-normal tracking-[0.26em] text-foreground-700 uppercase">
            Exterior Home Services
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-[11px] xl:text-[12px] tracking-[0.12em] uppercase text-foreground-800 hover:text-accent-500 transition-colors whitespace-nowrap cursor-pointer"
            >
              {l.label}
            </Link>
          ))}
          <span className="w-px h-4 bg-background-300" />
          <a
            href="tel:+14172470493"
            className="text-[11px] xl:text-[12px] tracking-[0.12em] uppercase text-foreground-700 hover:text-accent-500 transition-colors whitespace-nowrap cursor-pointer"
          >
            (417) 247-0493
          </a>
          <Link
            to="/#quote"
            className="btn-cream !px-6 !py-3.5 !text-[11px] cursor-pointer"
          >
            Get a Quote
          </Link>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <Link
            to="/#quote"
            className="btn-cream !px-4 !py-2.5 !text-[10px] md:!px-5 md:!py-3 md:!text-[11px] cursor-pointer"
          >
            Get a Quote
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="w-10 h-10 flex items-center justify-center text-foreground-950 cursor-pointer"
          >
            <i className={`text-[22px] ${open ? "ri-close-line" : "ri-menu-3-line"}`} />
          </button>
        </div>
      </div>

      {open ? (
        <div className="lg:hidden bg-background-50 border-t border-background-200 px-5 py-5">
          <div className="flex flex-col divide-y divide-background-200">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3.5 text-[12px] tracking-[0.16em] uppercase text-foreground-800 hover:text-accent-500 cursor-pointer"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/faq"
              onClick={() => setOpen(false)}
              className="py-3.5 text-[12px] tracking-[0.16em] uppercase text-foreground-800 hover:text-accent-500 cursor-pointer"
            >
              FAQ
            </Link>
            <a
              href="tel:+14172470493"
              className="py-3.5 text-[12px] tracking-[0.16em] uppercase text-accent-500 cursor-pointer"
            >
              Call (417) 247-0493
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}