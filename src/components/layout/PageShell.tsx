import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const PopupLeadForm = lazy(() =>
  import("./PopupLeadForm").then((m) => ({ default: m.PopupLeadForm })),
);

const POPUP_SUPPRESSED_PREFIXES = [
  "/contact",
  "/book-consultation",
  "/leads",
  "/eligibility",
  "/canada/noc-finder",
  "/germany/shortage-occupations",
  "/admin",
];

function shouldLoadPopup(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.localStorage.getItem("7w_popup_shown_v1") === "true") return false;
  } catch {
    // ignore storage errors
  }
  const path = window.location.pathname;
  return !POPUP_SUPPRESSED_PREFIXES.some((prefix) => path.startsWith(prefix));
}

export function PageShell({ children }: { children: ReactNode }) {
  const [showPopup, setShowPopup] = useState(false);
  useEffect(() => {
    if (!shouldLoadPopup()) return;
    let triggered = false;
    const trigger = () => {
      if (triggered) return;
      triggered = true;
      setShowPopup(true);
    };
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max > 0 && doc.scrollTop / max >= 0.45) {
        trigger();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const timer = window.setTimeout(trigger, 18000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      {showPopup && (
        <Suspense fallback={null}>
          <PopupLeadForm />
        </Suspense>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-hero pb-10 pt-28 text-white md:pb-12 md:pt-32 lg:pt-36">
      {image && <img src={image} alt="" width={1200} height={630} className="absolute inset-0 h-full w-full object-cover opacity-20" />}
      <div className="absolute inset-0 [background:radial-gradient(500px_220px_at_85%_30%,color-mix(in_oklab,var(--gold)_22%,transparent),transparent_60%)]" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        {eyebrow && (
          <p className="mb-3 inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-soft backdrop-blur">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-2xl font-bold leading-tight md:text-4xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/90 md:text-base">{subtitle}</p>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
    </section>
  );
}
