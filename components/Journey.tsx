"use client";

import { useEffect, useRef, useState } from "react";

import { AppScreen } from "@/components/AppScreens";
import {
  ConnectArt,
  DealArt,
  DiscoverArt,
  FurnishArt,
} from "@/components/art";
import { journeySteps } from "@/lib/site";

const screens = ["explore", "market", "chat", "receipt"] as const;
const stepArt = [DiscoverArt, FurnishArt, ConnectArt, DealArt] as const;

/** Distance from one slide to the next, including the track gap. */
function stepStride(track: HTMLDivElement) {
  const first = track.firstElementChild as HTMLElement | null;
  const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
  const width = first?.getBoundingClientRect().width || track.clientWidth;
  return width + gap;
}

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      if (!track.clientWidth) return;
      const stride = stepStride(track);
      if (!stride) return;
      const next = Math.min(
        journeySteps.length - 1,
        Math.round(track.scrollLeft / stride),
      );
      setMobileIndex((current) => (current === next ? current : next));
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile: let the steps cycle, but never fight the reader.
  useEffect(() => {
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!track || !section) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    let visible = false;
    let pausedUntil = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.4 },
    );
    observer.observe(section);

    const pause = () => {
      pausedUntil = Date.now() + 14000;
    };

    track.addEventListener("pointerdown", pause);
    track.addEventListener("touchstart", pause, { passive: true });
    track.addEventListener("focusin", pause);

    const timer = window.setInterval(() => {
      if (!visible || document.hidden || Date.now() < pausedUntil) return;

      const overflow = track.scrollWidth - track.clientWidth;
      if (overflow < 24) return;

      const stride = stepStride(track);
      if (!stride) return;

      const index = Math.round(track.scrollLeft / stride);
      const next = (index + 1) * stride;

      track.scrollTo({
        left: next > overflow + 4 ? 0 : Math.min(next, overflow),
        behavior: "smooth",
      });
    }, 6500);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      track.removeEventListener("pointerdown", pause);
      track.removeEventListener("touchstart", pause);
      track.removeEventListener("focusin", pause);
    };
  }, []);

  const goToStep = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * stepStride(track), behavior: "smooth" });
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const query = window.matchMedia(
      "(min-width: 961px) and (prefers-reduced-motion: no-preference)",
    );
    if (!query.matches) return;

    let cancelled = false;
    let stop: (() => void) | undefined;

    const setup = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const next = Math.min(3, Math.floor(self.progress * 4));
          setActive((current) => (current === next ? current : next));
        },
      });

      const device = section.querySelector(".journey__stage-devices");
      const drift = device
        ? gsap.fromTo(
            device,
            { y: 18, rotate: 0.8 },
            {
              y: -18,
              rotate: -0.8,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom bottom",
                scrub: true,
              },
            },
          )
        : undefined;

      stop = () => {
        trigger.kill();
        drift?.scrollTrigger?.kill();
        drift?.kill();
      };
    };

    void setup();

    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <section className="journey" id="app" ref={sectionRef} aria-labelledby="journey-title">
      <div className="journey__pin">
        <div className="container journey__inner">
          <div className="journey__head">
            <div className="journey__intro">
              <h2 className="display display--lg" id="journey-title">
                How Kova works
              </h2>
              <p>
                A clear path from discovery to a trackable transaction, designed
                to make campus life effortless and transparent.
              </p>
            </div>
          </div>

          <div className="journey__steps">
            <div className="journey__track" ref={trackRef}>
              {journeySteps.map((step, index) => {
                const Art = stepArt[index];

                return (
                  <article
                    className={`journey__step${index === active ? " is-active" : ""}`}
                    key={step.id}
                  >
                    <h3 className="display display--sm">{step.title}</h3>
                    <p>{step.body}</p>
                    <Art className="journey__art" />
                    <div className="journey__mobile-phone" aria-hidden="true">
                      <AppScreen name={screens[index]} />
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="journey__mobile-nav">
              <div
                className="journey__dots"
                role="tablist"
                aria-label="How Kova works steps"
              >
                {journeySteps.map((step, index) => (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={index === mobileIndex}
                    aria-label={`Step ${index + 1}: ${step.title}`}
                    className={index === mobileIndex ? "is-active" : ""}
                    onClick={() => goToStep(index)}
                  />
                ))}
              </div>
              <span className="journey__mobile-count">
                Step {mobileIndex + 1} of {journeySteps.length}
              </span>
            </div>

            <div className="journey__progress" aria-hidden="true">
              <span className="journey__progress-count">
                Step {active + 1} of {journeySteps.length}
              </span>
              <span className="journey__progress-track">
                <span
                  style={{
                    width: `${((active + 1) / journeySteps.length) * 100}%`,
                  }}
                />
              </span>
            </div>
          </div>

          <div className="journey__stage" aria-hidden="true">
            <div className="journey__stage-devices">
              {screens.map((screen, index) => (
                <div
                  className={`journey__device${index === active ? " is-active" : ""}`}
                  key={screen}
                >
                  <AppScreen name={screen} variant="tablet" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
