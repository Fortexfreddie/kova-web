"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";

import { FanArt } from "@/components/art";

const RoomScene = dynamic(() => import("@/components/room/RoomScene"), {
  ssr: false,
  loading: () => <RoomPoster />,
});

function RoomPoster() {
  return <div className="room-poster" role="presentation" />;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("Kova 3D scene unavailable, showing the static room.", error);
  }

  render() {
    if (this.state.failed) return <RoomPoster />;
    return this.props.children;
  }
}

export function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);

    return () => motion.removeEventListener("change", updateMotion);
  }, []);

  const handlePointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const panel = stageRef.current;
    if (!panel) return;
    const rect = panel.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    panel.style.setProperty("--mx", `${x * 20}px`);
    panel.style.setProperty("--my", `${y * 16}px`);
  };

  const resetPointer = () => {
    const panel = stageRef.current;
    if (!panel) return;
    panel.style.setProperty("--mx", "0px");
    panel.style.setProperty("--my", "0px");
  };

  return (
    <div className="hero__stage">
      <div
        className="hero__room"
        ref={stageRef}
        onPointerMove={handlePointer}
        onPointerLeave={resetPointer}
        role="img"
        aria-label="A three-dimensional student room with a bed, desk, window and rug, surrounded by previews of the Kova app."
      >
        <WebGLErrorBoundary>
          <RoomScene reducedMotion={reducedMotion} />
        </WebGLErrorBoundary>

        <div className="float-layer" aria-hidden="true">
          <div className="float float--listing" data-depth="1.25">
            <div className="float-card float-card--app">
              <div className="float-app__media">
                <img
                  src="/assets/images/room-b-800.webp"
                  srcSet="/assets/images/room-b-480.webp 480w, /assets/images/room-b-800.webp 800w, /assets/images/room-b-1200.webp 1200w"
                  sizes="180px"
                  alt=""
                  width="800"
                  height="534"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className="float-app__body">
                <p className="float-app__title">Self contained</p>
                <p className="float-app__loc">Sabo, Auchi</p>
                <p className="float-app__price">
                  <strong>₦120,000</strong> <span>- Per year</span>
                </p>
              </div>
            </div>
          </div>

          <div className="float float--chat" data-depth="0.85">
            <div className="float-card float-card--chat">
              <div className="float-chat__head">
                <span className="float-chat__avatar">KA</span>
                <span>
                  <strong>Kova agent</strong>
                  <small>Verified agent</small>
                </span>
              </div>
              <div className="float-chat__thread">
                <p className="float-chat__msg float-chat__msg--in">
                  Is the water running? Any agent fee?
                </p>
                <p className="float-chat__msg float-chat__msg--out">
                  Borehole and overhead tank. No agent fee. Inspect first.
                </p>
                <div className="float-chat__inspection">
                  <span className="float-chat__cal">
                    SAT<br />12
                  </span>
                  <span>
                    <strong>Inspection booked</strong>
                    <small>10:00 · Sabo, Auchi</small>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="float float--market" data-depth="1.55">
            <div className="float-card float-card--app">
              <span className="float-app__media float-app__media--art">
                <FanArt />
              </span>
              <div className="float-app__body">
                <p className="float-app__title">Rechargeable fan</p>
                <p className="float-app__loc">Campus Essentials Store</p>
                <p className="float-app__price">
                  <strong>₦28,500</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
