"use client";

import { useEffect, useRef, useState } from "react";

import { Chevron } from "@/components/Nav";
import { Picture } from "@/components/Picture";

const features = [
  {
    title: "Verified lodges",
    body: "Self-contained rooms, flats and shared lodges with real walkthroughs and real prices.",
  },
  {
    title: "Upfront pricing",
    body: "Yearly rents stated plainly — no hidden charges, no unverified markups.",
  },
  {
    title: "Inspect before you pay",
    body: "Chat with the agent and book an inspection before any commitment.",
  },
];

const slides = [
  {
    base: "/assets/images/room-b",
    widths: [480, 800, 1200],
    width: 800,
    height: 600,
    alt: "A light-filled student studio with a bed, desk, kitchenette and a large window",
    badge: "For rent",
    title: "Self contained apartment",
    location: "Sabo · Auchi, Edo State",
    price: "₦120,000",
    period: "/ year",
  },
  {
    base: "/assets/images/room-a",
    widths: [480, 800, 1200],
    width: 800,
    height: 600,
    alt: "A student bedroom with a wooden headboard, double bed and soft neutral walls",
    badge: "For rent",
    title: "Two bedroom flat · bedroom",
    location: "Sabo · Auchi, Edo State",
    price: "₦2,000,000",
    period: "/ year",
  },
  {
    base: "/assets/images/room-c",
    widths: [480, 800],
    width: 800,
    height: 1067,
    alt: "A bright student sitting room with two sofas and a patterned rug",
    badge: "For rent",
    title: "Two bedroom flat · sitting room",
    location: "Sabo · Auchi, Edo State",
    price: "₦2,000,000",
    period: "/ year",
  },
];

export function FindIt() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const resumeRef = useRef<number | undefined>(undefined);
  const slide = slides[active];

  useEffect(() => {
    const node = carouselRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Cycle the listing like the how-it-works steps, pausing when out of view.
  useEffect(() => {
    if (!inView || paused) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActive((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [inView, paused]);

  useEffect(() => () => window.clearTimeout(resumeRef.current), []);

  const hold = () => {
    setPaused(true);
    window.clearTimeout(resumeRef.current);
    resumeRef.current = window.setTimeout(() => setPaused(false), 12000);
  };

  const go = (direction: number) => {
    setActive((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <section className="find" id="apartments" aria-labelledby="find-title">
      <div className="container">
        <div className="find__grid">
          <div className="find__copy">
            <h2 className="display display--lg" id="find-title">
              Verified campus housing.
            </h2>
            <p className="body-lg">
              Find verified lodges around campus and get settled without the
              usual hostel stress.
            </p>

            <ul className="feature-list" data-auto-rail>
              {features.map((feature) => (
                <li key={feature.title}>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="find__carousel"
            aria-roledescription="carousel"
            ref={carouselRef}
            onPointerDown={hold}
            onFocusCapture={hold}
          >
            <div className="find__stage">
              {slides.map((item, index) => (
                <figure
                  className={`find__slide${index === active ? " is-active" : ""}`}
                  key={item.base}
                  aria-hidden={index !== active}
                >
                  <Picture
                    base={item.base}
                    widths={item.widths}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 960px) 92vw, 46vw"
                    alt={item.alt}
                    priority={index === 0}
                  />
                </figure>
              ))}

              <div className="find__overlay">
                <div className="find__badges">
                  <span className="find__badge">{slide.badge}</span>
                  <span className="find__badge find__badge--verified">
                    Verified agent
                  </span>
                </div>
                <p className="find__price">
                  {slide.price} <span>{slide.period}</span>
                </p>
              </div>
            </div>

            <div className="find__bar">
              <div className="find__caption">
                <p className="find__title">{slide.title}</p>
                <p className="find__loc">{slide.location}</p>
              </div>

              <div className="find__controls">
                <div className="find__dots">
                  {slides.map((item, index) => (
                    <button
                      key={item.base}
                      type="button"
                      aria-label={`Show ${item.title}`}
                      aria-current={index === active}
                      className={index === active ? "is-active" : ""}
                      onClick={() => setActive(index)}
                    />
                  ))}
                </div>
                <div className="find__arrows">
                  <button
                    type="button"
                    aria-label="Previous apartment"
                    onClick={() => go(-1)}
                  >
                    <Chevron direction="left" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next apartment"
                    onClick={() => go(1)}
                  >
                    <Chevron direction="right" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
