"use client";

import { useEffect } from "react";

const ADVANCE_MS = 5600;
const PAUSE_AFTER_INPUT_MS = 14000;

/**
 * Gently advances any horizontally scrollable `[data-auto-rail]` element on
 * phones. Pauses while the rail is off screen, while the tab is hidden, and
 * for a while after the visitor interacts with it.
 */
export function RailMotion() {
  useEffect(() => {
    const rails = Array.from(
      document.querySelectorAll<HTMLElement>("[data-auto-rail]"),
    );
    if (!rails.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const state = new Map<HTMLElement, { visible: boolean; pausedUntil: number }>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const current = state.get(entry.target as HTMLElement);
          if (current) current.visible = entry.isIntersecting;
        });
      },
      { threshold: 0.5 },
    );

    const cleanups: Array<() => void> = [];

    rails.forEach((rail) => {
      state.set(rail, { visible: false, pausedUntil: 0 });
      observer.observe(rail);

      const pause = () => {
        const current = state.get(rail);
        if (current) current.pausedUntil = Date.now() + PAUSE_AFTER_INPUT_MS;
      };

      const events: Array<keyof HTMLElementEventMap> = [
        "pointerdown",
        "wheel",
        "touchstart",
        "keydown",
        "focusin",
      ];

      events.forEach((name) => {
        rail.addEventListener(name, pause, { passive: true });
        cleanups.push(() => rail.removeEventListener(name, pause));
      });
    });

    const timer = window.setInterval(() => {
      if (document.hidden) return;

      rails.forEach((rail) => {
        const current = state.get(rail);
        if (!current?.visible || Date.now() < current.pausedUntil) return;

        const overflow = rail.scrollWidth - rail.clientWidth;
        if (overflow < 48) return;

        const first = rail.firstElementChild as HTMLElement | null;
        if (!first) return;

        const gap = Number.parseFloat(getComputedStyle(rail).columnGap) || 0;
        const stride = first.getBoundingClientRect().width + gap;
        if (!stride) return;

        const index = Math.round(rail.scrollLeft / stride);
        const next = (index + 1) * stride;

        rail.scrollTo({
          left: next > overflow + 4 ? 0 : Math.min(next, overflow),
          behavior: "smooth",
        });
      });
    }, ADVANCE_MS);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
