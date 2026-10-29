"use client";

import { useEffect, useRef, useState } from "react";

function BadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M12 3 5 5.6v5.1c0 4.1 2.8 7.5 7 8.8 4.2-1.3 7-4.7 7-8.8V5.6L12 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="m8.8 11.6 2.2 2.2 4.2-4.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M4 6.2A2.2 2.2 0 0 1 6.2 4h11.6A2.2 2.2 0 0 1 20 6.2v7.6a2.2 2.2 0 0 1-2.2 2.2H10l-4.6 3.4V16H6.2A2.2 2.2 0 0 1 4 13.8V6.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="10" r="1" fill="currentColor" />
      <circle cx="12" cy="10" r="1" fill="currentColor" />
      <circle cx="15" cy="10" r="1" fill="currentColor" />
    </svg>
  );
}

function InspectIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-4.6h-5V20H5a1 1 0 0 1-1-1v-8.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReceiptIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M6 3h12v18l-2.4-1.6L13.2 21l-2.4-1.6L8.4 21 6 19.4V3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M9 8.5h6M9 12h6M9 15.5h3.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const steps = [
  {
    title: "Verified profiles",
    body: "ID-confirmed agents and vendors.",
    icon: <BadgeIcon />,
  },
  {
    title: "Chat in app",
    body: "Ask anything, keep the record.",
    icon: <ChatIcon />,
  },
  {
    title: "Inspect first",
    body: "See the room before you pay.",
    icon: <InspectIcon />,
  },
  {
    title: "Tracked receipt",
    body: "Every payment stays in history.",
    icon: <ReceiptIcon />,
  },
];

export function TrustFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px", threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`trust__flow${visible ? " is-visible" : ""}`}
      ref={ref}
      role="list"
      aria-label="How Kova keeps a transaction safe"
    >
      <span className="trust__flow-line" aria-hidden="true">
        <span />
      </span>

      {steps.map((step, index) => (
        <div
          className="trust__flow-node"
          key={step.title}
          role="listitem"
          style={{ transitionDelay: `${0.12 + index * 0.14}s` }}
        >
          <span className="trust__flow-icon" aria-hidden="true">
            {step.icon}
          </span>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </div>
      ))}
    </div>
  );
}
