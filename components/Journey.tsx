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

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeRef = useRef<number | undefined>(undefined);
  const [active, setActive] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      if (!track.clientWidth) return;
      const next = Math.min(
        journeySteps.length - 1,
        Math.round(track.scrollLeft / track.clientWidth),
      );
      setMobileIndex((current) => (current === next ? current : next));
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile: advance the carousel on its own, pausing after any interaction.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const pause = () => {
      pausedRef.current = true;
      window.clearTimeout(resumeRef.current);
      resumeRef.current = window.setTimeout(() => {
        pausedRef.current = false;
      }, 12000);
    };

    track.addEventListener("pointerdown", pause);
    track.addEventListener("touchstart", pause, { passive: true });

    const timer = window.setInterval(() => {
      if (pausedRef.current || document.hidden || !track.clientWidth) return;
      const current = Math.round(track.scrollLeft / track.clientWidth);
      const next = (current + 1) % journeySteps.length;
      track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
    }, 5200);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(resumeRef.current);
      track.removeEventListener("pointerdown", pause);
      track.removeEventListener("touchstart", pause);
    };
  }, []);

  const goToStep = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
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
