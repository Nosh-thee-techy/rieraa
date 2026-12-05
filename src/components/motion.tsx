"use client";

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from "react";

declare global {
  interface Window {
    __rieraaMotionFailsafe?: ReturnType<typeof setTimeout>;
  }
}

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReduced(callback: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/** True when the visitor has asked the system for reduced motion. False on the server. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
}

/**
 * One observer for the whole site. Any element with `data-reveal` gets
 * `data-shown` the first time it enters the viewport; CSS does the rest.
 * Children stagger through the `--i` custom property.
 */
export function MotionRoot() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const query = window.matchMedia(REDUCED);
    let intersections: IntersectionObserver | null = null;
    let mutations: MutationObserver | null = null;

    clearTimeout(window.__rieraaMotionFailsafe);

    const showAll = () => {
      document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((element) => {
        element.setAttribute("data-shown", "");
      });
    };

    const stop = () => {
      intersections?.disconnect();
      mutations?.disconnect();
      intersections = null;
      mutations = null;
    };

    const start = () => {
      if (query.matches || !("IntersectionObserver" in window)) {
        root.removeAttribute("data-motion");
        showAll();
        return;
      }

      root.setAttribute("data-motion", "on");
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.setAttribute("data-shown", "");
            observer.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      intersections = observer;

      const scan = (scope: ParentNode) => {
        scope.querySelectorAll("[data-reveal]:not([data-shown])").forEach((element) => observer.observe(element));
      };
      scan(document);

      mutations = new MutationObserver((records) => {
        for (const record of records) {
          record.addedNodes.forEach((node) => {
            if (!(node instanceof Element)) return;
            if (node.matches("[data-reveal]:not([data-shown])")) observer.observe(node);
            scan(node);
          });
        }
      });
      mutations.observe(document.body, { childList: true, subtree: true });
    };

    const restart = () => {
      stop();
      start();
    };

    start();
    query.addEventListener("change", restart);
    return () => {
      stop();
      query.removeEventListener("change", restart);
    };
  }, []);

  return null;
}

/**
 * Counts up to a number the first time it scrolls into view.
 * The server renders the final value, so the figure is correct with no script,
 * with reduced motion, and for assistive technology at all times.
 */
export function CountUp({ value, duration = 1100 }: { value: number; duration?: number }) {
  const live = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = live.current;
    if (!element) return;
    if (document.documentElement.getAttribute("data-motion") !== "on") return;
    if (!("IntersectionObserver" in window)) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const started = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - started) / duration);
          const eased = 1 - Math.pow(1 - progress, 4);
          element.textContent = String(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        element.textContent = "0";
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = String(value);
    };
  }, [value, duration]);

  return (
    <span className="relative inline-block tabular">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="invisible">
        {value}
      </span>
      <span ref={live} aria-hidden="true" className="absolute top-0 left-0">
        {value}
      </span>
    </span>
  );
}
