import { Link } from "react-router-dom";

const GOOGLE_PROFILE_URL = "https://share.google/HvQKYe3GN4l01waMD";

const SERVICES = [
  { label: "Window Cleaning", to: "/#quote" },
  {
    label: "Commercial Window Cleaning",
    to: "/commercial-window-cleaning-springfield-mo",
  },
  { label: "House Soft-Wash", to: "/#quote" },
  { label: "Concrete & Driveways", to: "/#quote" },
  { label: "Deck & Fence", to: "/#quote" },
  { label: "Gutter Brightening", to: "/#quote" },
  { label: "Holiday Lighting", to: "/#christmas-lights" },
];

const COMPANY = [
  { label: "Our Work", to: "/#gallery" },
  { label: "Services", to: "/#services" },
  { label: "Reviews", to: "/#reviews" },
  { label: "Service Area", to: "/#area" },
  { label: "Blog", to: "/blog" },
  { label: "FAQ", to: "/faq" },
];

const LEGAL = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms of Service", to: "/terms-of-service" },
  { label: "Cookie Policy", to: "/cookie-policy" },
];

export default function Footer() {
  return (
    <footer className="bg-background-50">
      <div className="w-full px-5 md:px-[7vw] py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex flex-col leading-none cursor-pointer">
              <span className="font-body text-[21px] font-extrabold tracking-[0.2em] text-foreground-950">
                HENRY'S
              </span>
              <span className="mt-1.5 text-[9px] tracking-[0.26em] text-foreground-600 uppercase">
                Exterior Home Services
              </span>
            </Link>
            <p className="mt-6 text-[13px] text-foreground-600 leading-[1.75] max-w-[360px]">
              Locally owned by Dylan Henry in Ozark, Missouri. Window
              cleaning, exterior washing and architectural holiday lighting for
              homes and businesses across the 417.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[10px] tracking-[0.18em] uppercase text-foreground-500">
              <span>Fully Insured</span>
              <span>Family Operated</span>
              <span>100% Satisfaction</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="text-[9px] tracking-[0.24em] uppercase text-foreground-500">
              Services
            </div>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-[13px] text-foreground-700 hover:text-accent-500 transition-colors cursor-pointer"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-[9px] tracking-[0.24em] uppercase text-foreground-500">
              Company
            </div>
            <ul className="mt-4 space-y-2.5">
              {COMPANY.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-[13px] text-foreground-700 hover:text-accent-500 transition-colors cursor-pointer"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-[9px] tracking-[0.24em] uppercase text-foreground-500">
              Contact
            </div>
            <ul className="mt-4 space-y-2.5 text-[13px] text-foreground-700">
              <li>
                <a
                  href="tel:+14172470493"
                  className="hover:text-accent-500 whitespace-nowrap cursor-pointer"
                >
                  (417) 247-0493
                </a>
              </li>
              <li>
                <a
                  href="mailto:dylanhenry399@gmail.com"
                  className="hover:text-accent-500 break-all cursor-pointer"
                >
                  dylanhenry399@gmail.com
                </a>
              </li>
              <li className="text-foreground-600">Ozark, Missouri</li>
              <li className="text-foreground-600">Always open · text-friendly</li>
              <li>
                <a
                  href={GOOGLE_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-accent-500 cursor-pointer"
                >
                  <span className="w-3.5 h-3.5 flex items-center justify-center text-accent-500">
                    <i className="ri-star-fill text-[11px]" />
                  </span>
                  Google Reviews
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-background-200">
        <div className="w-full px-5 md:px-[7vw] py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-foreground-500">
          <div>© Henry&apos;s Window Cleaning LLC · Ozark, Missouri</div>
          <div className="sm:order-2">
            <a href="#top" className="hover:text-accent-500 cursor-pointer">
              Back to Top ↑
            </a>
          </div>
          <div className="sm:order-1 text-foreground-400">
            Springfield · Ozark · Nixa · Southwest Missouri
          </div>
        </div>
      </div>

      <div className="border-t border-background-200">
        <div className="w-full px-5 md:px-[7vw] py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-foreground-500">
            {LEGAL.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="hover:text-accent-500 transition-colors whitespace-nowrap cursor-pointer"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px]">
            <a
              href="https://app.nocoos.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground-500 hover:text-accent-500 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-lock-2-line text-[12px]" />
              </span>
              Client Login
            </a>
            <a
              href="https://nocoos.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-baseline gap-1.5 text-foreground-500 hover:text-accent-500 transition-colors whitespace-nowrap cursor-pointer"
            >
              Built On
              <span className="font-body font-extrabold tracking-[0.18em] text-[10px] text-foreground-400">
                NOCO OS
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}