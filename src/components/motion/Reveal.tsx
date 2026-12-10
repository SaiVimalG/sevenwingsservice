import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}

/** Smoothly reveals below-the-fold blocks just before they enter the viewport without blocking tall sections. */
export function Reveal({ children, delay = 0, y = 14, className, once = true }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            if (once) io.disconnect();
          } else if (!once) {
            setShown(false);
          }
        }
      },
      { threshold: 0.01, rootMargin: "120px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  const effectiveDelay = Math.min(delay, 0.2);
  const style: React.CSSProperties = shown
    ? {
        transition: "opacity 350ms cubic-bezier(0.2,0.8,0.2,1), transform 350ms cubic-bezier(0.2,0.8,0.2,1)",
        transitionDelay: `${effectiveDelay * 1000}ms`,
        opacity: 1,
        transform: "translateY(0)",
      }
    : {
        transition: "opacity 350ms cubic-bezier(0.2,0.8,0.2,1), transform 350ms cubic-bezier(0.2,0.8,0.2,1)",
        transitionDelay: `${effectiveDelay * 1000}ms`,
        opacity: 0,
        transform: `translateY(${y}px)`,
      };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

export function RevealWords({ text, className }: { text: string; className?: string }) {
  return <span className={className}>{text}</span>;
}
