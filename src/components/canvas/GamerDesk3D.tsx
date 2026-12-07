"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createMonitorScreenTexture } from "./MonitorScreenTexture";

interface GamerDesk3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

/**
 * Minimalist "Gamer Clean" Setup:
 * - Dark matte desk with sleek dark legs & subtle emerald LED back glow
 * - Black thin-bezel monitor with glowing dark code screen
 * - High-contrast WHITE 75% mechanical keyboard with crisp keycap rows
 * - High-contrast WHITE wireless gaming mouse on dark matte deskmat
 * - WHITE over-ear headset on a dark desk stand
 * - Sleek dark ergonomic gamer chair
 */
export function GamerDesk3D({ scrollProgressRef }: GamerDesk3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const screenTexture = useMemo(() => createMonitorScreenTexture(), []);

  const mats = useMemo(
    () => ({
      deskTop: new THREE.MeshStandardMaterial({
        color: "#15161a",
        roughness: 0.45,
        metalness: 0.25,
      }),
      deskLeg: new THREE.MeshStandardMaterial({
        color: "#0e0f12",
        roughness: 0.4,
        metalness: 0.6,
      }),
      deskMat: new THREE.MeshStandardMaterial({
        color: "#0c0d10",
        roughness: 0.92,
        metalness: 0.02,
      }),
      monitorBody: new THREE.MeshStandardMaterial({
        color: "#101115",
        roughness: 0.35,
        metalness: 0.45,
      }),
      peripheralWhite: new THREE.MeshStandardMaterial({
        color: "#f4f5f7",
        roughness: 0.32,
        metalness: 0.06,
      }),
      keycapWhite: new THREE.MeshStandardMaterial({
        color: "#ffffff",
        roughness: 0.28,
        metalness: 0.04,
      }),
      chairDark: new THREE.MeshStandardMaterial({
        color: "#141519",
        roughness: 0.65,
        metalness: 0.15,
      }),
      chairTrim: new THREE.MeshStandardMaterial({
        color: "#22242c",
        roughness: 0.5,
        metalness: 0.25,
      }),
      ledStrip: new THREE.MeshStandardMaterial({
        color: "#34d399",
        emissive: "#34d399",
        emissiveIntensity: 2.2,
        toneMapped: false,
      }),
    }),
    []
  );

  // Compact white keycap grid coordinates
  const keyRows = useMemo(() => {
    const keys: Array<[number, number]> = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 11; c++) {
        keys.push([-0.22 + c * 0.044, -0.055 + r * 0.036]);
      }
    }
    return keys;
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const p = scrollProgressRef.current;
    const show = THREE.MathUtils.smoothstep(p, 0.52, 0.88);
    const damp = 1 - Math.exp(-6.5 * Math.min(delta, 0.05));

    // Smooth rise from below & scale-in as user reaches "O Que Eu Faço"
    groupRef.current.visible = show > 0.01;
    const targetY = THREE.MathUtils.lerp(-1.2, 0, show);
    const targetScale = THREE.MathUtils.lerp(0.65, 1, show);

    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      damp
    );
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, damp)
    );
  });

  return (
    <group ref={groupRef} visible={false} position={[0, -1.2, 0]}>
      {/* ==================== DARK MATTE DESK ==================== */}
      <group position={[0, 0.56, 0.72]}>
        {/* Tabletop */}
        <mesh material={mats.deskTop} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.065, 1.02]} />
        </mesh>

        {/* Subtle Emerald LED Backlight Strip */}
        <mesh position={[0, 0.01, 0.52]} material={mats.ledStrip}>
          <boxGeometry args={[1.85, 0.022, 0.018]} />
        </mesh>
        <pointLight
          position={[0, 0.24, 0.45]}
          color="#34d399"
          intensity={1.6}
          distance={2.6}
          decay={2}
        />

        {/* Sleek Dark Metal Desk Legs */}
        <mesh position={[-0.92, -0.44, 0]} material={mats.deskLeg}>
          <boxGeometry args={[0.07, 0.84, 0.07]} />
        </mesh>
        <mesh position={[-0.92, -0.84, 0]} material={mats.deskLeg}>
          <boxGeometry args={[0.08, 0.04, 0.78]} />
        </mesh>
        <mesh position={[0.92, -0.44, 0]} material={mats.deskLeg}>
          <boxGeometry args={[0.07, 0.84, 0.07]} />
        </mesh>
        <mesh position={[0.92, -0.84, 0]} material={mats.deskLeg}>
          <boxGeometry args={[0.08, 0.04, 0.78]} />
        </mesh>

        {/* Dark Matte Deskmat */}
        <mesh position={[-0.08, 0.038, -0.06]} material={mats.deskMat} receiveShadow>
          <boxGeometry args={[1.18, 0.012, 0.56]} />
        </mesh>

        {/* ==================== WHITE MECHANICAL KEYBOARD ==================== */}
        <group position={[0.02, 0.056, -0.14]} rotation={[0.05, 0, 0]}>
          {/* Keyboard white chassis */}
          <mesh material={mats.peripheralWhite} castShadow>
            <boxGeometry args={[0.56, 0.028, 0.2]} />
          </mesh>
          {/* Subtle emerald underglow rim */}
          <mesh position={[0, -0.012, 0]} material={mats.ledStrip}>
            <boxGeometry args={[0.54, 0.006, 0.18]} />
          </mesh>
          {/* Crisp white keycaps */}
          {keyRows.map(([kx, kz], i) => (
            <mesh
              key={i}
              position={[kx, 0.02, kz]}
              material={mats.keycapWhite}
            >
              <boxGeometry args={[0.032, 0.016, 0.026]} />
            </mesh>
          ))}
        </group>

        {/* ==================== WHITE WIRELESS GAMING MOUSE ==================== */}
        <group position={[-0.44, 0.062, -0.1]}>
          <mesh material={mats.peripheralWhite} scale={[0.85, 0.55, 1.38]} castShadow>
            <sphereGeometry args={[0.068, 20, 20]} />
          </mesh>
          {/* Subtle dark scroll wheel */}
          <mesh position={[0, 0.032, 0.028]} material={mats.monitorBody}>
            <boxGeometry args={[0.012, 0.014, 0.026]} />
          </mesh>
        </group>

        {/* ==================== BLACK THIN-BEZEL MONITOR ==================== */}
        <group position={[0.04, 0.44, 0.25]}>
          {/* Monitor outer frame (black) */}
          <mesh material={mats.monitorBody} castShadow>
            <boxGeometry args={[1.12, 0.64, 0.045]} />
          </mesh>
          {/* Glowing code screen facing the avatar (-Z) */}
          <mesh position={[0, 0, -0.024]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[1.06, 0.58]} />
            <meshStandardMaterial
              map={screenTexture}
              emissiveMap={screenTexture}
              emissive="#ffffff"
              emissiveIntensity={0.65}
              roughness={0.25}
            />
          </mesh>
          {/* Stand neck */}
          <mesh position={[0, -0.34, 0.04]} material={mats.monitorBody}>
            <boxGeometry args={[0.1, 0.26, 0.045]} />
          </mesh>
          {/* Stand base */}
          <mesh position={[0, -0.4, 0.01]} material={mats.monitorBody}>
            <boxGeometry args={[0.38, 0.024, 0.24]} />
          </mesh>
        </group>

        {/* ==================== WHITE GAMING HEADSET ON STAND ==================== */}
        <group position={[-0.78, 0.04, 0.14]} rotation={[0, 0.45, 0]}>
          {/* Stand base & pole */}
          <mesh position={[0, 0.01, 0]} material={mats.monitorBody}>
            <boxGeometry args={[0.16, 0.02, 0.16]} />
          </mesh>
          <mesh position={[0, 0.18, 0]} material={mats.monitorBody}>
            <cylinderGeometry args={[0.014, 0.014, 0.34, 12]} />
          </mesh>
          {/* White headband arch */}
          <mesh position={[0, 0.26, 0]} material={mats.peripheralWhite}>
            <torusGeometry args={[0.105, 0.022, 12, 24, Math.PI]} />
          </mesh>
          {/* White earcups */}
          <mesh
            position={[-0.105, 0.21, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={mats.peripheralWhite}
          >
            <cylinderGeometry args={[0.058, 0.058, 0.055, 18]} />
          </mesh>
          <mesh
            position={[0.105, 0.21, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={mats.peripheralWhite}
          >
            <cylinderGeometry args={[0.058, 0.058, 0.055, 18]} />
          </mesh>
          {/* Dark ear cushions */}
          <mesh
            position={[-0.078, 0.21, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={mats.chairDark}
          >
            <cylinderGeometry args={[0.052, 0.052, 0.02, 18]} />
          </mesh>
          <mesh
            position={[0.078, 0.21, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={mats.chairDark}
          >
            <cylinderGeometry args={[0.052, 0.052, 0.02, 18]} />
          </mesh>
        </group>
      </group>

      {/* ==================== DARK ERGONOMIC GAMER CHAIR ==================== */}
      <group position={[0, 0.16, -0.22]}>
        {/* Seat cushion */}
        <mesh position={[0, 0.1, 0.14]} material={mats.chairDark} castShadow>
          <boxGeometry args={[0.66, 0.12, 0.62]} />
        </mesh>
        {/* High gamer backrest */}
        <mesh position={[0, 0.72, -0.15]} rotation={[-0.1, 0, 0]} material={mats.chairDark} castShadow>
          <boxGeometry args={[0.62, 1.18, 0.13]} />
        </mesh>
        {/* Side bolsters */}
        <mesh position={[-0.31, 0.7, -0.1]} rotation={[-0.1, 0.25, 0]} material={mats.chairTrim}>
          <boxGeometry args={[0.09, 1.05, 0.14]} />
        </mesh>
        <mesh position={[0.31, 0.7, -0.1]} rotation={[-0.1, -0.25, 0]} material={mats.chairTrim}>
          <boxGeometry args={[0.09, 1.05, 0.14]} />
        </mesh>
        {/* Headrest pillow */}
        <mesh position={[0, 1.12, -0.07]} material={mats.chairTrim}>
          <boxGeometry args={[0.32, 0.16, 0.09]} />
        </mesh>
        {/* Armrests */}
        <mesh position={[-0.36, 0.36, 0.12]} material={mats.chairTrim}>
          <boxGeometry args={[0.08, 0.05, 0.38]} />
        </mesh>
        <mesh position={[0.36, 0.36, 0.12]} material={mats.chairTrim}>
          <boxGeometry args={[0.08, 0.05, 0.38]} />
        </mesh>
        {/* Central hydraulic cylinder */}
        <mesh position={[0, -0.16, 0.1]} material={mats.deskLeg}>
          <cylinderGeometry args={[0.045, 0.05, 0.44, 16]} />
        </mesh>
        {/* Star base */}
        {[0, 1, 2, 3, 4].map((i) => {
          const angle = (i * Math.PI * 2) / 5;
          return (
            <mesh
              key={i}
              position={[
                Math.sin(angle) * 0.2,
                -0.38,
                0.1 + Math.cos(angle) * 0.2,
              ]}
              rotation={[0, angle, 0]}
              material={mats.deskLeg}
            >
              <boxGeometry args={[0.055, 0.045, 0.42]} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
