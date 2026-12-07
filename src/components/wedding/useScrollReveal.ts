import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "@/lib/effects";

/**
 * Fade-up + blur-in for sections and cards, triggered once.
 * Classes are only added by JS, so content stays visible without it.
 */
export function useScrollReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const sections = Array.from(el.querySelectorAll<HTMLElement>("section:not(.hero-scene)"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    for (const section of sections) {
      section.classList.add("reveal");
      section.querySelectorAll<HTMLElement>("article, [data-reveal-item]").forEach((item, i) => {
        item.classList.add("reveal-item");
        item.style.transitionDelay = `${120 + (i % 6) * 100}ms`;
      });
      io.observe(section);
    }
    return () => io.disconnect();
  }, [root]);
}
