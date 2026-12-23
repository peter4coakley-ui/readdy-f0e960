import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

type Status = "idle" | "submitting" | "success" | "error";

const SUBMIT_URL = "https://readdy.ai/api/form/d9n8ai0bdkpk99j7gh2g";

const SERVICE_OPTIONS = [
  "Window Cleaning",
  "Exterior Washing",
  "Christmas Lights",
  "Permanent LEDs",
  "Commercial Services",
  "Other",
];

const FIELD_CLASS =
  "w-full box-border bg-background-50 border border-background-400 px-4 py-4 text-sm text-foreground-950 placeholder:text-foreground-500 focus:border-accent-500 outline-none transition-colors";

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string>("");
  const [service, setService] = useState("");
  const [messageLen, setMessageLen] = useState(0);

  useEffect(() => {
    const onPreselect = () => setService("Christmas Lights");
    window.addEventListener("henrys:preselect-christmas", onPreselect);
    return () => window.removeEventListener("henrys:preselect-christmas", onPreselect);
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);

    const honeypot = String(fd.get("website_alt") ?? "").trim();
    if (honeypot) {
      setStatus("success");
      setFormError("");
      form.reset();
      setService("");
      setMessageLen(0);
      return;
    }
    fd.delete("website_alt");

    const message = String(fd.get("details") ?? "");
    if (message.length > 500) {
      setStatus("error");
      setFormError("Please keep the project details under 500 characters.");
      return;
    }

    setStatus("submitting");
    setFormError("");

    try {
      const params = new URLSearchParams();
      fd.forEach((value, key) => {
        if (typeof value === "string") params.append(key, value);
      });

      const response = await fetch(SUBMIT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });

      const responseText = await response.text();
      let parsed: { code?: string; meta?: { message?: string; detail?: string } } | null = null;
      try {
        parsed = JSON.parse(responseText) as typeof parsed;
      } catch {
        parsed = null;
      }

      const serverMsg = parsed?.meta?.message || parsed?.meta?.detail || responseText || "";
      const isSpam = serverMsg.toLowerCase().includes("spam");

      if (response.ok && parsed?.code === "OK" && !isSpam) {
        setStatus("success");
        setFormError("");
        form.reset();
        setService("");
        setMessageLen(0);
        return;
      }

      setStatus("error");
      setFormError(
        serverMsg || "That didn't send. Try again in a moment or call (417) 247-0493.",
      );
    } catch {
      setStatus("error");
      setFormError("Network hiccup on our end. Please try again or call (417) 247-0493.");
    }
  };

  return (
    <section
      id="quote"
      className="bg-background-200 py-16 md:py-[95px] px-5 scroll-mt-24"
    >
      <div className="w-full max-w-[820px] mx-auto text-center">
        <div className="eyebrow">Let's work together</div>
        <h2 className="mt-3 font-heading text-[clamp(32px,5vw,64px)] leading-[1.07] tracking-[-0.03em] text-foreground-950">
          Ready for a Better View?
        </h2>
        <p className="mt-4 text-foreground-600 text-[15px] md:text-base leading-relaxed max-w-[560px] mx-auto">
          Tell us a little about the property and the service you need. Estimates
          are free, firm, and given on-site or from a couple of photos.
        </p>

        <form
          id="henry-quote-form"
          data-readdy-form
          onSubmit={handleSubmit}
          className="mt-8 md:mt-9 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left"
        >
          <input
            className={FIELD_CLASS}
            type="text"
            name="name"
            required
            aria-label="Your name"
            placeholder="Your name"
          />
          <input
            className={FIELD_CLASS}
            type="tel"
            name="phone"
            required
            aria-label="Phone number"
            placeholder="Phone number"
          />
          <input
            className={FIELD_CLASS}
            type="email"
            name="email"
            required
            aria-label="Email address"
            placeholder="Email address"
          />
          <input
            className={FIELD_CLASS}
            type="text"
            name="zip"
            required
            aria-label="Property address or zip code"
            placeholder="Property address or zip code"
          />

          <select
            className={`${FIELD_CLASS} appearance-none cursor-pointer`}
            name="service"
            required
            aria-label="Service needed"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            className={`${FIELD_CLASS} appearance-none cursor-pointer`}
            name="property_type"
            aria-label="Property type"
            defaultValue="Residential"
          >
            <option>Residential</option>
            <option>Commercial</option>
          </select>

          <textarea
            className={`${FIELD_CLASS} sm:col-span-2 min-h-[110px] resize-none`}
            name="details"
            rows={4}
            maxLength={500}
            aria-label="Project details"
            placeholder="Tell us about your project — square footage, stories, what's stained, and anything we should know before we quote."
            onChange={(e) => setMessageLen(e.target.value.length)}
          />
          <div className="sm:col-span-2 -mt-1 text-[10px] text-foreground-500 text-right">
            {messageLen}/500
          </div>

          <div className="rd-hp-field" aria-hidden="true">
            <label>
              Company
              <input
                type="text"
                name="website_alt"
                tabIndex={-1}
                autoComplete="off"
                readOnly
              />
            </label>
          </div>

          <label className="sm:col-span-2 min-w-0 mt-1 flex items-start gap-3 text-left cursor-pointer">
            <input
              type="checkbox"
              name="consent"
              value="Yes — may contact me about this request"
              required
              className="mt-0.5 w-4 h-4 shrink-0 cursor-pointer accent-accent-500"
            />
            <span className="text-[11px] leading-[1.65] text-foreground-500">
              I agree that Henry&apos;s Window Cleaning LLC may call, text or email
              me about this request. The form collects your name, phone, email,
              property address or ZIP, the service you need and your project
              details — only so we can prepare an estimate and schedule the work.
              We never sell your details. Read the{" "}
              <Link to="/privacy-policy" className="underline hover:text-accent-500 cursor-pointer">
                privacy policy
              </Link>
              ,{" "}
              <Link to="/terms-of-service" className="underline hover:text-accent-500 cursor-pointer">
                terms of service
              </Link>{" "}
              and{" "}
              <Link to="/cookie-policy" className="underline hover:text-accent-500 cursor-pointer">
                cookie policy
              </Link>
              .
            </span>
          </label>

          <button type="submit" disabled={status === "submitting"} className="btn-cream sm:col-span-2 w-full disabled:opacity-60">
            {status === "submitting" ? "Sending…" : "Prepare Quote Request"}
          </button>

          <p className="sm:col-span-2 text-[11px] leading-[1.6] text-foreground-500 text-center">
            Same-day replies. No spam, no pressure — or call/text Dylan directly
            at{" "}
            <a href="tel:+14172470493" className="underline hover:text-accent-500 cursor-pointer whitespace-nowrap">
              (417) 247-0493
            </a>
            .
          </p>

          {status === "success" ? (
            <div className="sm:col-span-2 border border-accent-800 bg-accent-500/10 px-5 py-4 text-sm text-foreground-900 flex items-start gap-3">
              <span className="w-5 h-5 flex items-center justify-center text-accent-500 mt-0.5">
                <i className="ri-check-double-line text-[18px]" />
              </span>
              <div>
                <div className="font-semibold text-foreground-950">
                  Thanks — your request is on its way to Dylan.
                </div>
                <div className="text-foreground-600 mt-1">
                  We usually reply in under an hour during the day.
                </div>
              </div>
            </div>
          ) : null}

          {status === "error" && formError ? (
            <div className="sm:col-span-2 border border-accent-800 bg-accent-500/10 px-5 py-4 text-sm text-foreground-900 flex items-start gap-3">
              <span className="w-5 h-5 flex items-center justify-center text-accent-500 mt-0.5">
                <i className="ri-error-warning-line text-[18px]" />
              </span>
              <div>{formError}</div>
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}