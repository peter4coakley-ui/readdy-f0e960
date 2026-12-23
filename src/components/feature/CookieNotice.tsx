import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const STORAGE_KEY = "henrys-cookie-notice-ack";

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) !== "1") {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // storage blocked — nothing to remember, just hide it
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed z-[60] left-4 right-4 bottom-[84px] lg:left-6 lg:right-auto lg:bottom-6 lg:max-w-[400px] border border-background-300 bg-background-100 px-5 py-5 shadow-2xl"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 w-4 h-4 shrink-0 flex items-center justify-center text-accent-500">
          <i className="ri-shield-check-line text-[16px]" />
        </span>
        <div>
          <div className="text-[10px] tracking-[0.22em] uppercase text-foreground-500">
            Cookies
          </div>
          <p className="mt-2 text-[12.5px] leading-[1.7] text-foreground-700">
            This site stores one small browser preference so this notice stays
            dismissed. No advertising cookies, no cross-site tracking.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <button
              type="button"
              onClick={dismiss}
              className="btn-cream !px-5 !py-2.5 !text-[10px] cursor-pointer"
            >
              Got it
            </button>
            <Link
              to="/cookie-policy"
              className="text-[11px] tracking-[0.1em] uppercase text-foreground-600 underline hover:text-accent-500 whitespace-nowrap cursor-pointer"
            >
              Cookie policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}