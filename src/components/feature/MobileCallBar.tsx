import { Link } from "react-router-dom";

export default function MobileCallBar() {
  return (
    <>
      <div className="h-[68px] lg:hidden" aria-hidden="true" />
      <div className="fixed bottom-0 inset-x-0 z-50 lg:hidden border-t border-background-300 bg-background-100/95 backdrop-blur-md">
        <div className="flex items-center gap-2.5 px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))]">
          <a
            href="tel:+14172470493"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-accent-500 text-foreground-950 font-bold text-[11px] tracking-[0.12em] uppercase h-[44px] whitespace-nowrap cursor-pointer"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-phone-fill text-[14px]" />
            </span>
            Call Dylan
          </a>
          <Link
            to="/#quote"
            className="flex-1 inline-flex items-center justify-center gap-2 border border-foreground-600/50 text-foreground-900 font-bold text-[11px] tracking-[0.12em] uppercase h-[44px] whitespace-nowrap cursor-pointer"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-file-text-line text-[14px]" />
            </span>
            Free Quote
          </Link>
        </div>
      </div>
    </>
  );
}