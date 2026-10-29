"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type TocItem = { id: string; label: string };

export function LegalToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    let frame = 0;

    const update = () => {
      frame = 0;

      const nav = document.querySelector(".nav");
      const offset = (nav?.getBoundingClientRect().height ?? 74) + 48;
      let current = sections[0].id;

      for (const section of sections) {
        if (section.getBoundingClientRect().top > offset) break;
        current = section.id;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom) {
        current = sections[sections.length - 1].id;
      }

      setActive((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <nav className="legal__toc" aria-label="On this page">
      <span className="legal__toc-label">On this page</span>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={item.id === active ? "is-active" : undefined}
              aria-current={item.id === active ? "location" : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
      <Link className="legal__back" href="/#top">
        ← Back to Kova
      </Link>
    </nav>
  );
}
