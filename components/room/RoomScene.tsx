"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

import { Room } from "./Room";

type RoomSceneProps = {
  reducedMotion?: boolean;
};

function Lighting({ detailed }: { detailed: boolean }) {
  return (
    <>
      <hemisphereLight args={["#d4d9c9", "#3b2b1b", 0.78]} />
      <ambientLight intensity={0.5} color="#ffe9ca" />

      {/* Late-afternoon sun through the window. */}
      <directionalLight
        position={[3.6, 6.4, -7.2]}
        intensity={2.9}
        color="#ffd7a0"
        castShadow
        shadow-mapSize-width={detailed ? 2048 : 1024}
        shadow-mapSize-height={detailed ? 2048 : 1024}
        shadow-camera-left={-5.5}
        shadow-camera-right={5.5}
        shadow-camera-top={5.5}
        shadow-camera-bottom={-5.5}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-bias={-0.0004}
        shadow-normalBias={0.024}
      />

      {/* Cool bounce from the open side of the room. */}
      <directionalLight position={[-5, 3.4, 5]} intensity={0.62} color="#b8cfc7" />
      <directionalLight position={[4.5, 2.6, 4]} intensity={0.38} color="#ffe4c4" />
      <pointLight position={[0.9, 1.75, -1.95]} intensity={2.4} distance={4.8} decay={2} color="#ffc78a" />
      <pointLight position={[-1.2, 2.4, 1.6]} intensity={0.35} distance={5} decay={2} color="#ffe1bb" />

      {detailed && (
        <Environment resolution={128} frames={1}>
          <color attach="background" args={["#0b1a12"]} />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#ffe0b4"
            position={[3, 4, -4]}
            scale={[5, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={0.8}
            color="#c9d9d0"
            position={[-4, 2.5, 3]}
            scale={[4, 3, 1]}
          />
          <Lightformer form="circle" intensity={0.6} color="#ffffff" position={[0, 5, 0]} scale={[3, 3, 1]} />
        </Environment>
      )}
    </>
  );
}

function RoomRig({
  detailed,
  reducedMotion,
}: {
  detailed: boolean;
  reducedMotion: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const intro = useRef(0);
  const { gl, camera } = useThree();

  useEffect(() => {
    camera.lookAt(0, 0.9, 0);
  }, [camera]);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = gl.domElement;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointer.current.x = THREE.MathUtils.clamp(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -1,
        1,
      );
      pointer.current.y = THREE.MathUtils.clamp(
        ((event.clientY - rect.top) / rect.height) * 2 - 1,
        -1,
        1,
      );
    };

    const onLeave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    return () => {
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [gl, reducedMotion]);

  useFrame((state, delta) => {
    const node = group.current;
    if (!node) return;

    const t = state.clock.elapsedTime;
    intro.current = Math.min(1, intro.current + delta / 1.4);
    const ease = 1 - Math.pow(1 - intro.current, 3);

    const drift = reducedMotion ? 0 : Math.sin(t * 0.16) * 0.006;
    const goalY = pointer.current.x * 0.2 + drift + 0.04;
    const goalX = reducedMotion ? 0 : pointer.current.y * 0.035;

    node.rotation.y = THREE.MathUtils.damp(node.rotation.y, goalY, 4, delta);
    node.rotation.x = THREE.MathUtils.damp(node.rotation.x, goalX, 4, delta);
    node.position.y = THREE.MathUtils.damp(node.position.y, -0.04 + (1 - ease) * -0.22, 4, delta);
  });

  return (
    <group ref={group} rotation={[0, 0.2, 0]} position={[0, -0.04, 0]}>
      <Room detailed={detailed} />
    </group>
  );
}

export default function RoomScene({ reducedMotion = false }: RoomSceneProps) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [detailed, setDetailed] = useState(false);

  useEffect(() => {
    const node = host.current;
    if (!node) return;

    const query = window.matchMedia("(min-width: 900px) and (pointer: fine)");
    const update = () => setDetailed(query.matches);
    update();
    query.addEventListener("change", update);

    if (!("IntersectionObserver" in window)) {
      return () => query.removeEventListener("change", update);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "200px" },
    );
    observer.observe(node);

    return () => {
      query.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={host} className="room-scene" aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, detailed ? 1.8 : 1.35]}
        frameloop={reducedMotion ? "demand" : visible ? "always" : "never"}
        camera={{ position: [6.35, 5.35, 8.15], fov: 30, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.02;
        }}
      >
        <RoomRig detailed={detailed} reducedMotion={reducedMotion} />
        <Lighting detailed={detailed} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.655, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <shadowMaterial transparent opacity={0.22} color="#1b2416" />
        </mesh>
      </Canvas>
    </div>
  );
}
