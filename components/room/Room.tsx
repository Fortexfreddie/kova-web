"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

import {
  makePlasterTexture,
  makePlinthTexture,
  makePosterTexture,
  makeRugTexture,
  makeWoodTexture,
} from "./textures";

type RoomProps = {
  detailed?: boolean;
};

const ROOM_W = 4.8;
const ROOM_D = 4.4;
const WALL_H = 2.85;

const bookPalette = ["#1d3a2a", "#a95638", "#cfb994", "#c3a04d", "#e8dfcd", "#243b4a"];

function Book({
  position,
  rotation = 0,
  width = 0.055,
  height = 0.22,
  depth = 0.16,
  color,
}: {
  position: [number, number, number];
  rotation?: number;
  width?: number;
  height?: number;
  depth?: number;
  color: string;
}) {
  return (
    <mesh position={position} rotation={[0, rotation, 0]} castShadow receiveShadow>
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial color={color} roughness={0.82} />
    </mesh>
  );
}

export function Room({ detailed = true }: RoomProps) {
  const wood = useMemo(() => makeWoodTexture(), []);
  const rug = useMemo(() => makeRugTexture(), []);
  const plaster = useMemo(() => makePlasterTexture(), []);
  const poster = useMemo(() => makePosterTexture(), []);
  const plinth = useMemo(() => makePlinthTexture(), []);

  const books = useMemo(
    () =>
      Array.from({ length: 14 }, (_, index) => ({
        key: index,
        color: bookPalette[index % bookPalette.length],
        height: 0.16 + ((index * 37) % 9) * 0.012,
        width: 0.036 + ((index * 17) % 5) * 0.008,
        tilt: index === 6 || index === 11 ? 0.12 : 0,
      })),
    [],
  );

  const leaves = useMemo(
    () =>
      Array.from({ length: 9 }, (_, index) => {
        const angle = (index / 9) * Math.PI * 2 + 0.3;
        const radius = 0.08 + (index % 3) * 0.045;
        return {
          key: index,
          position: [
            Math.cos(angle) * radius,
            0.42 + (index % 4) * 0.075,
            Math.sin(angle) * radius,
          ] as [number, number, number],
          rotation: [0.5 + (index % 3) * 0.12, angle, Math.sin(angle) * 0.6] as [
            number,
            number,
            number,
          ],
          color: index % 3 === 0 ? "#3f7a4c" : index % 3 === 1 ? "#2c9b43" : "#1d5b34",
        };
      }),
    [],
  );

  return (
    <group>
      {/* Floor slab */}
      <mesh position={[0, -0.07, 0]} receiveShadow castShadow>
        <boxGeometry args={[ROOM_W, 0.14, ROOM_D]} />
        <meshStandardMaterial
          map={wood}
          color="#c9a273"
          roughness={0.62}
          metalness={0.02}
        />
      </mesh>

      {/* Plinth */}
      <RoundedBox
        args={[5.16, 0.5, 4.76]}
        radius={0.05}
        smoothness={3}
        position={[0, -0.39, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#0b1a12" roughness={0.58} metalness={0.06} />
      </RoundedBox>

      <mesh position={[0, -0.135, 0]}>
        <boxGeometry args={[5.18, 0.012, 4.78]} />
        <meshStandardMaterial color="#6c5834" roughness={0.4} metalness={0.55} />
      </mesh>

      <mesh position={[0, -0.39, 2.381]} rotation={[0, 0, 0]}>
        <planeGeometry args={[2.5, 0.3125]} />
        <meshBasicMaterial map={plinth} toneMapped={false} />
      </mesh>

      {/* Back wall, split around the window */}
      <group position={[0, 0, -2.2]}>
        <mesh position={[-1.025, WALL_H / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.75, WALL_H, 0.14]} />
          <meshStandardMaterial map={plaster} color="#e3d9c7" roughness={0.95} />
        </mesh>
        <mesh position={[2.175, WALL_H / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.45, WALL_H, 0.14]} />
          <meshStandardMaterial map={plaster} color="#e3d9c7" roughness={0.95} />
        </mesh>
        <mesh position={[1.15, 0.475, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.95, 0.14]} />
          <meshStandardMaterial map={plaster} color="#e3d9c7" roughness={0.95} />
        </mesh>
        <mesh position={[1.15, 2.625, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.45, 0.14]} />
          <meshStandardMaterial map={plaster} color="#e3d9c7" roughness={0.95} />
        </mesh>

        {/* Window glow */}
        <mesh position={[1.15, 1.675, -0.1]}>
          <planeGeometry args={[1.56, 1.41]} />
          <meshBasicMaterial color="#ffd9a2" toneMapped={false} />
        </mesh>

        {/* Window frame */}
        <group position={[1.15, 1.675, 0.02]}>
          {[
            [-0.8, 0, 0.06, 1.5],
            [0.8, 0, 0.06, 1.5],
          ].map(([x, , w, h]) => (
            <mesh key={`vw-${x}`} position={[x, 0, 0]} castShadow>
              <boxGeometry args={[w, h, 0.09]} />
              <meshStandardMaterial color="#efe7d8" roughness={0.7} />
            </mesh>
          ))}
          {[0.73, -0.73].map((y) => (
            <mesh key={`vh-${y}`} position={[0, y, 0]} castShadow>
              <boxGeometry args={[1.66, 0.06, 0.09]} />
              <meshStandardMaterial color="#efe7d8" roughness={0.7} />
            </mesh>
          ))}
          <mesh position={[0, 0, 0.01]} castShadow>
            <boxGeometry args={[0.035, 1.46, 0.07]} />
            <meshStandardMaterial color="#efe7d8" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.02, 0.01]} castShadow>
            <boxGeometry args={[1.56, 0.035, 0.07]} />
            <meshStandardMaterial color="#efe7d8" roughness={0.7} />
          </mesh>
        </group>

        {/* Sill */}
        <mesh position={[1.15, 0.93, 0.1]} castShadow receiveShadow>
          <boxGeometry args={[1.76, 0.055, 0.3]} />
          <meshStandardMaterial color="#efe7d8" roughness={0.66} />
        </mesh>
      </group>

      {/* Left wall */}
      <mesh position={[-2.4, WALL_H / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.14, WALL_H, ROOM_D]} />
        <meshStandardMaterial map={plaster} color="#ded4c1" roughness={0.95} />
      </mesh>

      {/* Skirting */}
      <mesh position={[-1.05, 0.055, -2.11]} receiveShadow>
        <boxGeometry args={[2.7, 0.11, 0.035]} />
        <meshStandardMaterial color="#f0e8d9" roughness={0.8} />
      </mesh>
      <mesh position={[-2.31, 0.055, 0.1]} receiveShadow>
        <boxGeometry args={[0.035, 0.11, 4.2]} />
        <meshStandardMaterial color="#f0e8d9" roughness={0.8} />
      </mesh>

      {/* Door on the left wall */}
      <group position={[-2.315, 0, 1.48]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 1.03, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.84, 2.06, 0.055]} />
          <meshStandardMaterial color="#173b28" roughness={0.72} />
        </mesh>
        <mesh position={[0, 1.72, 0.035]}>
          <boxGeometry args={[0.62, 0.52, 0.02]} />
          <meshStandardMaterial color="#1d4832" roughness={0.76} />
        </mesh>
        <mesh position={[0, 0.92, 0.035]}>
          <boxGeometry args={[0.62, 0.96, 0.02]} />
          <meshStandardMaterial color="#1d4832" roughness={0.76} />
        </mesh>
        <mesh position={[0.29, 0.98, 0.07]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.018, 0.018, 0.12, 12]} />
          <meshStandardMaterial color="#c3a04d" metalness={0.85} roughness={0.28} />
        </mesh>
        <mesh position={[0, 1.06, -0.04]}>
          <boxGeometry args={[0.9, 2.13, 0.02]} />
          <meshStandardMaterial color="#e8dfcd" roughness={0.85} />
        </mesh>
      </group>

      {/* Curtains */}
      <group position={[0.19, 1.7, -2.05]}>
        {[0, 1, 2].map((index) => (
          <mesh key={`cl-${index}`} position={[index * 0.075, 0, index % 2 ? 0.035 : 0]} castShadow>
            <boxGeometry args={[0.05, 1.52, 0.05]} />
            <meshStandardMaterial color="#cbb894" roughness={0.98} />
          </mesh>
        ))}
      </group>
      <group position={[2.11, 1.7, -2.05]}>
        {[0, 1, 2].map((index) => (
          <mesh key={`cr-${index}`} position={[index * 0.065, 0, index % 2 ? 0.035 : 0]} castShadow>
            <boxGeometry args={[0.045, 1.52, 0.05]} />
            <meshStandardMaterial color="#cbb894" roughness={0.98} />
          </mesh>
        ))}
      </group>
      <mesh position={[1.15, 2.5, -2.08]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.014, 0.014, 2.15, 10]} />
        <meshStandardMaterial color="#4a4438" metalness={0.5} roughness={0.45} />
      </mesh>

      {/* Wall art above the bed */}
      <group position={[-1.16, 2.0, -2.12]}>
        <mesh castShadow>
          <boxGeometry args={[0.98, 0.74, 0.045]} />
          <meshStandardMaterial color="#4a3b27" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.026]}>
          <planeGeometry args={[0.9, 0.66]} />
          <meshStandardMaterial map={poster} roughness={0.9} />
        </mesh>
      </group>

      {/* Bed */}
      <group position={[-1.14, 0, -1.1]}>
        <RoundedBox args={[1.6, 0.26, 2.03]} radius={0.04} smoothness={3} position={[0, 0.2, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#7c5c3d" roughness={0.66} />
        </RoundedBox>
        <RoundedBox args={[1.51, 0.2, 1.94]} radius={0.07} smoothness={3} position={[0, 0.42, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#efe8d9" roughness={0.92} />
        </RoundedBox>
        <mesh position={[0, 0.72, -1.01]} castShadow>
          <boxGeometry args={[1.68, 0.9, 0.07]} />
          <meshStandardMaterial color="#5c432c" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.72, -0.965]} castShadow>
          <boxGeometry args={[1.5, 0.78, 0.04]} />
          <meshStandardMaterial color="#a95638" roughness={0.88} />
        </mesh>
        {[-0.37, 0.37].map((x) => (
          <RoundedBox
            key={`pillow-${x}`}
            args={[0.62, 0.15, 0.37]}
            radius={0.07}
            smoothness={3}
            position={[x, 0.57, -0.74]}
            rotation={[0.04, x * 0.16, 0]}
            castShadow
          >
            <meshStandardMaterial color="#f5eddf" roughness={0.96} />
          </RoundedBox>
        ))}
        <RoundedBox
          args={[1.53, 0.1, 1.12]}
          radius={0.05}
          smoothness={3}
          position={[0, 0.55, 0.21]}
          rotation={[0, 0, 0]}
          castShadow
        >
          <meshStandardMaterial color="#9d4f37" roughness={0.97} />
        </RoundedBox>
        <RoundedBox
          args={[1.53, 0.055, 0.36]}
          radius={0.025}
          smoothness={2}
          position={[0, 0.62, 0.72]}
          rotation={[0, 0, 0]}
          castShadow
        >
          <meshStandardMaterial color="#e6d6b9" roughness={0.98} />
        </RoundedBox>
        {[
          [-0.68, -0.86],
          [0.68, -0.86],
          [-0.68, 0.86],
          [0.68, 0.86],
        ].map(([x, z]) => (
          <mesh key={`bedleg-${x}-${z}`} position={[x, 0.08, z]} castShadow>
            <cylinderGeometry args={[0.035, 0.03, 0.16, 10]} />
            <meshStandardMaterial color="#3d2c1c" roughness={0.7} />
          </mesh>
        ))}
      </group>

      {/* Bedside stool */}
      <group position={[-0.16, 0, -1.75]}>
        <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.19, 0.19, 0.05, 20]} />
          <meshStandardMaterial color="#8e6a45" roughness={0.6} />
        </mesh>
        {[0, 1, 2].map((index) => {
          const angle = (index / 3) * Math.PI * 2;
          return (
            <mesh
              key={`stool-${index}`}
              position={[Math.cos(angle) * 0.12, 0.2, Math.sin(angle) * 0.12]}
              rotation={[Math.cos(angle) * 0.08, 0, Math.sin(angle) * 0.08]}
              castShadow
            >
              <cylinderGeometry args={[0.015, 0.015, 0.4, 8]} />
              <meshStandardMaterial color="#3d2c1c" roughness={0.7} />
            </mesh>
          );
        })}
        <mesh position={[-0.02, 0.445, 0.02]} rotation={[0, 0.4, 0]} castShadow>
          <boxGeometry args={[0.17, 0.025, 0.12]} />
          <meshStandardMaterial color="#c3a04d" roughness={0.8} />
        </mesh>
        <mesh position={[0.05, 0.47, -0.05]} rotation={[0, 0.2, 0]} castShadow>
          <boxGeometry args={[0.14, 0.022, 0.1]} />
          <meshStandardMaterial color="#233d2c" roughness={0.8} />
        </mesh>
        <mesh position={[0.07, 0.51, -0.06]} castShadow>
          <cylinderGeometry args={[0.032, 0.026, 0.07, 14]} />
          <meshStandardMaterial color="#efe7d8" roughness={0.7} />
        </mesh>
      </group>

      {/* Rug */}
      <mesh position={[0.3, 0.012, 0.78]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.42, 1.68]} />
        <meshStandardMaterial map={rug} roughness={1} />
      </mesh>

      {/* Desk */}
      <group position={[1.16, 0, -1.84]}>
        <RoundedBox args={[1.58, 0.07, 0.62]} radius={0.015} smoothness={2} position={[0, 0.75, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#a57c50" roughness={0.55} />
        </RoundedBox>
        {[
          [-0.7, -0.22],
          [0.7, -0.22],
          [-0.7, 0.22],
          [0.7, 0.22],
        ].map(([x, z]) => (
          <mesh key={`deskleg-${x}-${z}`} position={[x, 0.37, z]} castShadow>
            <boxGeometry args={[0.045, 0.75, 0.045]} />
            <meshStandardMaterial color="#2f3a30" metalness={0.35} roughness={0.5} />
          </mesh>
        ))}
        <mesh position={[0, 0.66, -0.28]} castShadow>
          <boxGeometry args={[1.4, 0.14, 0.03]} />
          <meshStandardMaterial color="#8e6a45" roughness={0.6} />
        </mesh>

        {/* Laptop */}
        <group position={[0, 0.79, 0.02]}>
          <mesh castShadow>
            <boxGeometry args={[0.42, 0.017, 0.29]} />
            <meshStandardMaterial color="#b9b6ad" metalness={0.7} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.012, 0.005]}>
            <boxGeometry args={[0.36, 0.003, 0.2]} />
            <meshStandardMaterial color="#2c2c28" roughness={0.5} />
          </mesh>
          <group position={[0, 0.13, -0.155]} rotation={[-0.24, 0, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.42, 0.27, 0.012]} />
              <meshStandardMaterial color="#b9b6ad" metalness={0.65} roughness={0.36} />
            </mesh>
            <mesh position={[0, 0, 0.008]}>
              <boxGeometry args={[0.39, 0.24, 0.004]} />
              <meshStandardMaterial color="#13251c" emissive="#1c4a33" emissiveIntensity={0.35} roughness={0.4} />
            </mesh>
          </group>
        </group>

        {/* Desk lamp */}
        <group position={[0.56, 0.79, -0.16]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.075, 0.085, 0.02, 16]} />
            <meshStandardMaterial color="#1c2b22" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.2, 0]} castShadow>
            <cylinderGeometry args={[0.012, 0.012, 0.4, 8]} />
            <meshStandardMaterial color="#1c2b22" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.4, 0]} rotation={[0, 0, 0]} castShadow>
            <cylinderGeometry args={[0.13, 0.055, 0.14, 18, 1, true]} />
            <meshStandardMaterial color="#d8c9a9" roughness={0.62} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.36, 0]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshBasicMaterial color="#ffdba4" toneMapped={false} />
          </mesh>
          <pointLight position={[0, 0.34, 0]} intensity={0.9} distance={1.6} decay={2} color="#ffbd7d" />
        </group>

        {/* Desk books + mug */}
        <mesh position={[-0.48, 0.8, 0.02]} rotation={[0, 0.08, 0]} castShadow>
          <boxGeometry args={[0.2, 0.022, 0.15]} />
          <meshStandardMaterial color="#8b3f2c" roughness={0.85} />
        </mesh>
        <mesh position={[-0.47, 0.825, 0.01]} rotation={[0, -0.06, 0]} castShadow>
          <boxGeometry args={[0.18, 0.02, 0.14]} />
          <meshStandardMaterial color="#cfb994" roughness={0.85} />
        </mesh>
        <group position={[-0.17, 0.79, 0.12]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.038, 0.032, 0.085, 16]} />
            <meshStandardMaterial color="#efe7d8" roughness={0.45} />
          </mesh>
          <mesh position={[0.045, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.027, 0.006, 8, 14, Math.PI]} />
            <meshStandardMaterial color="#efe7d8" roughness={0.45} />
          </mesh>
        </group>
      </group>

      {/* Chair */}
      <group position={[1.12, 0, -1.08]} rotation={[0, 0.2, 0]}>
        <RoundedBox args={[0.46, 0.055, 0.44]} radius={0.02} smoothness={2} position={[0, 0.45, 0]} castShadow>
          <meshStandardMaterial color="#d9cdb6" roughness={0.85} />
        </RoundedBox>
        <RoundedBox args={[0.44, 0.44, 0.05]} radius={0.03} smoothness={2} position={[0, 0.68, -0.2]} rotation={[0.12, 0, 0]} castShadow>
          <meshStandardMaterial color="#d9cdb6" roughness={0.85} />
        </RoundedBox>
        {[
          [-0.18, -0.16],
          [0.18, -0.16],
          [-0.18, 0.16],
          [0.18, 0.16],
        ].map(([x, z]) => (
          <mesh key={`chairleg-${x}-${z}`} position={[x, 0.22, z]} rotation={[z * 0.25, 0, x * 0.25]} castShadow>
            <cylinderGeometry args={[0.016, 0.012, 0.45, 8]} />
            <meshStandardMaterial color="#6d5237" roughness={0.6} />
          </mesh>
        ))}
      </group>

      {/* Shelving on the left wall */}
      <group position={[-2.24, 0, 0.5]}>
        <mesh position={[0, 0.78, -0.49]} castShadow>
          <boxGeometry args={[0.3, 1.56, 0.04]} />
          <meshStandardMaterial color="#7c5c3d" roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.78, 0.49]} castShadow>
          <boxGeometry args={[0.3, 1.56, 0.04]} />
          <meshStandardMaterial color="#7c5c3d" roughness={0.62} />
        </mesh>
        {[0.18, 0.62, 1.06, 1.5].map((y) => (
          <mesh key={`shelf-${y}`} position={[0, y, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.3, 0.045, 1.02]} />
            <meshStandardMaterial color="#a57c50" roughness={0.62} />
          </mesh>
        ))}

        {books.map((book, index) => {
          const shelf = index < 5 ? 1.52 : index < 10 ? 0.64 : 0.2;
          const offset = (index % 5) * 0.055;
          return (
            <Book
              key={book.key}
              position={[0.02, shelf + book.height / 2, -0.32 + offset]}
              width={0.2}
              height={book.height}
              depth={book.width}
              color={book.color}
            />
          );
        })}

        <mesh position={[0.02, 1.57, 0.3]} rotation={[0, 0.2, 0]} castShadow>
          <boxGeometry args={[0.17, 0.05, 0.22]} />
          <meshStandardMaterial color="#cfb994" roughness={0.9} />
        </mesh>
        <mesh position={[0.02, 0.27, 0.28]} castShadow>
          <cylinderGeometry args={[0.075, 0.06, 0.12, 14]} />
          <meshStandardMaterial color="#a95638" roughness={0.8} />
        </mesh>
        {[0, 1, 2, 3].map((index) => (
          <mesh
            key={`shelfplant-${index}`}
            position={[0.02 + Math.cos(index * 1.4) * 0.05, 0.39 + index * 0.03, 0.28 + Math.sin(index * 1.4) * 0.05]}
            rotation={[0.4, index * 1.4, 0.2]}
            castShadow
          >
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial color={index % 2 ? "#2c9b43" : "#1d5b34"} roughness={0.8} />
          </mesh>
        ))}
      </group>

      {/* Floor plant */}
      <group position={[2.04, 0, 1.62]}>
        <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.17, 0.13, 0.32, 20]} />
          <meshStandardMaterial color="#a95638" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.315, 0]}>
          <cylinderGeometry args={[0.155, 0.155, 0.02, 20]} />
          <meshStandardMaterial color="#3b2e20" roughness={1} />
        </mesh>
        <mesh position={[0, 0.48, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.022, 0.3, 8]} />
          <meshStandardMaterial color="#3f6b3b" roughness={0.8} />
        </mesh>
        {leaves.map((leaf) => (
          <mesh
            key={`leaf-${leaf.key}`}
            position={leaf.position}
            rotation={leaf.rotation}
            scale={[0.07, 0.22, 0.014]}
            castShadow
          >
            <sphereGeometry args={[1, 7, 7]} />
            <meshStandardMaterial color={leaf.color} roughness={0.78} />
          </mesh>
        ))}
      </group>

      {/* Slippers by the bed */}
      {[0, 1].map((index) => (
        <RoundedBox
          key={`slipper-${index}`}
          args={[0.11, 0.035, 0.25]}
          radius={0.015}
          smoothness={2}
          position={[-0.62 + index * 0.14, 0.02, 0.18]}
          rotation={[0, 0.14 + index * 0.05, 0]}
          castShadow
        >
          <meshStandardMaterial color="#8b3f2c" roughness={0.96} />
        </RoundedBox>
      ))}

      {/* Wall socket */}
      <mesh position={[-1.9, 0.35, -2.125]}>
        <boxGeometry args={[0.085, 0.085, 0.016]} />
        <meshStandardMaterial color="#e8dfcd" roughness={0.5} />
      </mesh>

      {detailed && (
        <group>
          {/* A few dust motes catching the window light */}
          {[
            [0.6, 1.2, -1.2],
            [1.2, 1.8, -0.8],
            [0.2, 1.5, 0.2],
            [1.7, 1.1, 0.4],
            [-0.5, 1.9, -0.4],
            [0.9, 2.2, 0.1],
            [1.4, 0.7, -0.9],
            [0.4, 2.3, 0.9],
          ].map(([x, y, z], index) => (
            <mesh key={`mote-${index}`} position={[x, y, z]}>
              <sphereGeometry args={[0.012 + (index % 3) * 0.004, 6, 6]} />
              <meshBasicMaterial color="#ffe0b1" transparent opacity={0.55} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}
