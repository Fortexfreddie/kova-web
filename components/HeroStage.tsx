"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";

import { FanArt } from "@/components/art";

const RoomScene = dynamic(() => import("@/components/room/RoomScene"), {
  ssr: false,
  loading: () => <RoomPoster />,
});

// Same breakpoint RoomScene uses to switch on its full-detail render, so the
// live scene and the static poster swap at the same size.
const SCENE_MEDIA = "(min-width: 900px) and (pointer: fine)";

function RoomPoster() {
  return (
    <div className="room-poster">
      <picture>
        {/* Single-column hero boxes are wider than this square render, so they
            get a framing of the same room instead of a hard crop. */}
        <source
          media="(min-width: 700px) and (max-width: 960px)"
          srcSet="/hero/room-poster-wide.webp"
          width={1400}
          height={936}
        />
        <img
          src="/hero/room-poster.webp"
          width={1000}
          height={1014}
          alt=""
          decoding="async"
        />
      </picture>
    </div>
  );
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
  const [sceneAllowed, setSceneAllowed] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);

    return () => motion.removeEventListener("change", updateMotion);
  }, []);

  // The room is decorative, and its bundle (Three.js + Drei) is by far the
  // heaviest script on the page. Phones and tablets keep the static poster and
  // never download or execute it — only large screens with a precise pointer
  // get the live scene, which is also where the scene renders its full detail.
  // Data-saver connections stay on the poster too.
  useEffect(() => {
    const query = window.matchMedia(SCENE_MEDIA);
    const update = () => {
      const connection = (
        navigator as Navigator & { connection?: { saveData?: boolean } }
      ).connection;
      setSceneAllowed(query.matches && !connection?.saveData);
    };

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Start the scene after the hero has painted and the main thread is idle, so
  // it never competes with the copy or hydration on desktop.
  useEffect(() => {
    if (!sceneAllowed) return;

    let cancelled = false;
    let idleId: number | null = null;
    let timeoutId: number | null = null;

    const start = () => {
      if (!cancelled) setSceneReady(true);
    };

    const supportsIdle = typeof window.requestIdleCallback === "function";

    const whenIdle = () => {
      if (supportsIdle) {
        idleId = window.requestIdleCallback(start, { timeout: 2000 });
      } else {
        timeoutId = window.setTimeout(start, 1200);
      }
    };

    if (document.readyState === "complete") {
      whenIdle();
    } else {
      window.addEventListener("load", whenIdle, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", whenIdle);
      if (idleId !== null) window.cancelIdleCallback(idleId);
      if (timeoutId !== null) window.clearTimeout(timeoutId);
    };
  }, [sceneAllowed]);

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
          {sceneAllowed && sceneReady ? (
            <RoomScene reducedMotion={reducedMotion} />
          ) : (
            <RoomPoster />
          )}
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
