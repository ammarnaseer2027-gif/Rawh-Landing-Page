import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function useInView<T extends Element>({
  threshold = 0.01,
  rootMargin = "0px 0px -8% 0px",
  once = true,
}: { threshold?: number; rootMargin?: string; once?: boolean } = {}): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, inView];
}

export function Reveal({
  children,
  delay = 0,
  y = 30,
  x = 0,
  scale = 1,
  blur = true,
  className = "",
  rootMargin,
}: {
  children: ReactNode;
  delay?: number;
  /** Override for content at the very bottom of the page, which never clears the default inset. */
  rootMargin?: string;
  y?: number;
  x?: number;
  scale?: number;
  blur?: boolean;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>(rootMargin ? { rootMargin } : {});
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translate3d(0,0,0) scale(1)" : `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
        ...(blur ? { filter: inView ? "blur(0px)" : "blur(12px)" } : {}),
        transition: `opacity 900ms cubic-bezier(.16,.84,.3,1) ${delay}ms, transform 1100ms cubic-bezier(.16,.84,.3,1) ${delay}ms, filter 900ms ease ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

export function LineReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="-my-[0.18em] overflow-hidden py-[0.18em]">
      <div
        className={className}
        style={{
          transform: inView ? "translateY(0)" : "translateY(115%)",
          opacity: inView ? 1 : 0,
          transition: `transform 1200ms cubic-bezier(.19,1,.22,1) ${delay}ms, opacity 700ms ease ${delay}ms`,
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function GrowLine({
  className = "",
  delay = 0,
  width = "100%",
}: {
  className?: string;
  delay?: number;
  width?: string;
}) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  return (
    <span
      ref={ref}
      className={className}
      style={{
        display: "block",
        width,
        transform: inView ? "scaleX(1)" : "scaleX(0)",
        transformOrigin: "center",
        transition: `transform 1400ms cubic-bezier(.16,.84,.3,1) ${delay}ms`,
      }}
    />
  );
}

export function useCountUp(target: number, start: boolean, duration = 1500) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion()) {
      setValue(target);
      return;
    }
    let frame = 0;
    const began = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - began) / duration);
      setValue(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target, duration]);
  return value;
}

export function useScrollMeta() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(1, doc.scrollTop / max) : 0);
      setScrolled(doc.scrollTop > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return { progress, scrolled };
}
