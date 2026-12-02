"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { createMonitorScreenTexture } from "./MonitorScreenTexture";
import {
  createDeskSurfaceTexture,
  createFloorSpotlightTexture,
} from "./avatar/avatarTextures";

interface GamerDesk3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isDark: boolean;
}

/**
 * Minimalist "Gamer Clean" Setup — high legibility in BOTH Dark & Light mode:
 * - Satin graphite dark desk with brushed grain, rounded silhouette & crisp anodized trim edge
 * - Brushed steel T-legs + crossbar that catch studio reflections cleanly against #09090B
 * - Deep matte-black deskmat creating clear 3-tier contrast (Desk -> Deskmat -> White Peripherals)
 * - Thin-bezel black monitor with glowing IDE code screen & subtle desk downlight
 * - High-contrast WHITE 75% mechanical keyboard, WHITE wireless gaming mouse & WHITE headset on stand
 * - Sculpted ergonomic gamer chair in readable dark slate tones with rounded bolsters
 */
export function GamerDesk3D({ scrollProgressRef, isDark }: GamerDesk3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const screenTexture = useMemo(() => createMonitorScreenTexture(), []);
  const deskTexture = useMemo(() => createDeskSurfaceTexture(), []);
  const floorSpotTex = useMemo(() => createFloorSpotlightTexture(isDark), [isDark]);

  const mats = useMemo(
    () => ({
      // Readable dark satin charcoal desk top (distinctly separated from #09090B)
      deskTop: new THREE.MeshPhysicalMaterial({
        map: deskTexture,
        color: isDark ? "#c8d0dc" : "#9aa3b2",
        roughness: 0.34,
        metalness: 0.16,
        clearcoat: 0.25,
        clearcoatRoughness: 0.35,
      }),
      // Crisp anodized aluminum perimeter trim so the desk edges read clearly in Dark Mode
      deskTrim: new THREE.MeshStandardMaterial({
        color: isDark ? "#5d6678" : "#444b59",
        roughness: 0.3,
        metalness: 0.65,
      }),
      // Brushed dark-steel legs that pick up studio IBL highlights
      deskLeg: new THREE.MeshStandardMaterial({
        color: isDark ? "#3c4250" : "#272b35",
        roughness: 0.3,
        metalness: 0.62,
      }),
      // Matte charcoal-black deskmat (contrasts against both the lighter satin desk & white peripherals)
      deskMat: new THREE.MeshStandardMaterial({
        color: "#151820",
        roughness: 0.9,
        metalness: 0.04,
      }),
      deskMatBorder: new THREE.MeshStandardMaterial({
        color: isDark ? "#384152" : "#2b313e",
        roughness: 0.7,
        metalness: 0.12,
      }),
      monitorBody: new THREE.MeshStandardMaterial({
        color: isDark ? "#232730" : "#181a20",
        roughness: 0.32,
        metalness: 0.48,
      }),
      peripheralWhite: new THREE.MeshPhysicalMaterial({
        color: "#f4f6f8",
        roughness: 0.28,
        metalness: 0.05,
        clearcoat: 0.2,
        clearcoatRoughness: 0.25,
      }),
      keycapWhite: new THREE.MeshStandardMaterial({
        color: "#ffffff",
        roughness: 0.26,
        metalness: 0.04,
      }),
      chairDark: new THREE.MeshPhysicalMaterial({
        color: isDark ? "#282c36" : "#1c1f26",
        roughness: 0.6,
        metalness: 0.12,
        sheen: 0.32,
        sheenRoughness: 0.68,
        sheenColor: new THREE.Color("#4f5668"),
      }),
      chairTrim: new THREE.MeshStandardMaterial({
        color: isDark ? "#3b4150" : "#2d323e",
        roughness: 0.46,
        metalness: 0.22,
      }),
      ledStrip: new THREE.MeshStandardMaterial({
        color: "#34d399",
        emissive: "#34d399",
        emissiveIntensity: isDark ? 2.1 : 1.4,
        toneMapped: false,
      }),
      floorGlow: new THREE.MeshBasicMaterial({
        map: floorSpotTex,
        transparent: true,
        depthWrite: false,
      }),
    }),
    [deskTexture, floorSpotTex, isDark]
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

  useFrame(() => {
    if (!groupRef.current) return;
    const p = scrollProgressRef.current;
    const show = THREE.MathUtils.smoothstep(p, 0.52, 0.88);

    // Smooth rise from below & scale-in as user reaches "O Que Eu Faço"
    groupRef.current.visible = show > 0.01;
    const targetY = THREE.MathUtils.lerp(-1.2, 0, show);
    const targetScale = THREE.MathUtils.lerp(0.65, 1, show);

    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      0.1
    );
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.1)
    );
  });

  return (
    <group ref={groupRef} visible={false} position={[0, -1.2, 0]}>
      {/* Radial studio floor spotlight under setup (exact referencia 1.mp4 stage glow!) */}
      <mesh position={[0.05, -0.295, 0.45]} rotation={[-Math.PI / 2, 0, 0]} material={mats.floorGlow}>
        <planeGeometry args={[4.4, 4.4]} />
      </mesh>

      {/* ==================== SATIN GRAPHITE GAMER CLEAN DESK ==================== */}
      <group position={[0, 0.56, 0.72]}>
        {/* Rounded Tabletop with satin charcoal wood texture */}
        <RoundedBox
          args={[2.12, 0.068, 1.04]}
          radius={0.018}
          smoothness={4}
          material={mats.deskTop}
          castShadow
          receiveShadow
        />

        {/* Crisp Anodized Perimeter Edge Trim (keeps desk silhouette super readable in Dark Mode) */}
        <RoundedBox
          args={[2.132, 0.016, 1.052]}
          radius={0.008}
          smoothness={3}
          position={[0, -0.018, 0]}
          material={mats.deskTrim}
        />

        {/* Soft overhead desk illumination (highlights tabletop, keyboard, mouse & headset in Dark Mode) */}
        <pointLight
          position={[0, 1.05, -0.15]}
          color="#e2e8f0"
          intensity={isDark ? 3.2 : 1.2}
          distance={3.8}
          decay={1.8}
        />

        {/* Subtle Emerald LED Backlight Strip */}
        <mesh position={[0, 0.008, 0.53]} material={mats.ledStrip}>
          <boxGeometry args={[1.88, 0.02, 0.018]} />
        </mesh>
        <pointLight
          position={[0, 0.26, 0.46]}
          color="#34d399"
          intensity={isDark ? 2.2 : 1.1}
          distance={3.2}
          decay={2}
        />

        {/* Brushed Steel T-Frame Desk Legs + Under-Desk Crossbar */}
        <RoundedBox
          args={[0.074, 0.84, 0.074]}
          radius={0.012}
          smoothness={3}
          position={[-0.92, -0.44, 0]}
          material={mats.deskLeg}
          castShadow
        />
        <RoundedBox
          args={[0.088, 0.042, 0.82]}
          radius={0.012}
          smoothness={3}
          position={[-0.92, -0.84, 0]}
          material={mats.deskLeg}
        />
        <RoundedBox
          args={[0.074, 0.84, 0.074]}
          radius={0.012}
          smoothness={3}
          position={[0.92, -0.44, 0]}
          material={mats.deskLeg}
          castShadow
        />
        <RoundedBox
          args={[0.088, 0.042, 0.82]}
          radius={0.012}
          smoothness={3}
          position={[0.92, -0.84, 0]}
          material={mats.deskLeg}
        />
        {/* Structural metal crossbar & cable tray under rear desk */}
        <RoundedBox
          args={[1.82, 0.045, 0.055]}
          radius={0.01}
          smoothness={3}
          position={[0, -0.12, 0.24]}
          material={mats.deskLeg}
        />
        <RoundedBox
          args={[1.82, 0.036, 0.04]}
          radius={0.008}
          smoothness={3}
          position={[0, -0.58, 0.14]}
          material={mats.deskTrim}
        />

        {/* Deep Matte Deskmat with stitched contrast border */}
        <RoundedBox
          args={[1.2, 0.01, 0.58]}
          radius={0.004}
          smoothness={2}
          position={[-0.08, 0.036, -0.06]}
          material={mats.deskMatBorder}
        />
        <RoundedBox
          args={[1.18, 0.012, 0.56]}
          radius={0.004}
          smoothness={2}
          position={[-0.08, 0.038, -0.06]}
          material={mats.deskMat}
          receiveShadow
        />

        {/* ==================== WHITE MECHANICAL KEYBOARD ==================== */}
        <group position={[0.02, 0.056, -0.14]} rotation={[0.05, 0, 0]}>
          {/* Keyboard white chassis */}
          <RoundedBox
            args={[0.56, 0.028, 0.2]}
            radius={0.008}
            smoothness={3}
            material={mats.peripheralWhite}
            castShadow
          />
          {/* Subtle emerald underglow rim */}
          <mesh position={[0, -0.012, 0]} material={mats.ledStrip}>
            <boxGeometry args={[0.54, 0.005, 0.18]} />
          </mesh>
          {/* Crisp white keycaps */}
          {keyRows.map(([kx, kz], i) => (
            <mesh key={i} position={[kx, 0.02, kz]} material={mats.keycapWhite}>
              <boxGeometry args={[0.032, 0.015, 0.026]} />
            </mesh>
          ))}
        </group>

        {/* ==================== WHITE WIRELESS GAMING MOUSE ==================== */}
        <group position={[-0.44, 0.062, -0.1]}>
          <mesh material={mats.peripheralWhite} scale={[0.85, 0.55, 1.38]} castShadow>
            <sphereGeometry args={[0.068, 22, 20]} />
          </mesh>
          {/* Subtle dark scroll wheel */}
          <mesh position={[0, 0.032, 0.028]} material={mats.monitorBody}>
            <boxGeometry args={[0.012, 0.014, 0.026]} />
          </mesh>
        </group>

        {/* ==================== BLACK THIN-BEZEL MONITOR ==================== */}
        <group position={[0.04, 0.44, 0.25]}>
          {/* Monitor outer frame (dark graphite metallic so edges read clearly) */}
          <RoundedBox
            args={[1.14, 0.65, 0.044]}
            radius={0.012}
            smoothness={3}
            material={mats.monitorBody}
            castShadow
          />
          {/* Glowing code screen facing the avatar (-Z) */}
          <mesh position={[0, 0, -0.024]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[1.07, 0.585]} />
            <meshStandardMaterial
              map={screenTexture}
              emissiveMap={screenTexture}
              emissive="#ffffff"
              emissiveIntensity={0.78}
              roughness={0.22}
            />
          </mesh>
          {/* Stand neck */}
          <RoundedBox
            args={[0.1, 0.26, 0.045]}
            radius={0.01}
            smoothness={3}
            position={[0, -0.34, 0.04]}
            material={mats.deskLeg}
          />
          {/* Stand base */}
          <RoundedBox
            args={[0.4, 0.024, 0.24]}
            radius={0.008}
            smoothness={3}
            position={[0, -0.4, 0.01]}
            material={mats.deskLeg}
          />
        </group>

        {/* ==================== WHITE GAMING HEADSET ON STAND ==================== */}
        <group position={[-0.78, 0.04, 0.14]} rotation={[0, 0.45, 0]}>
          {/* Stand base & pole */}
          <RoundedBox
            args={[0.16, 0.022, 0.16]}
            radius={0.008}
            smoothness={3}
            position={[0, 0.01, 0]}
            material={mats.deskLeg}
          />
          <mesh position={[0, 0.18, 0]} material={mats.deskTrim}>
            <cylinderGeometry args={[0.014, 0.014, 0.34, 14]} />
          </mesh>
          {/* White headband arch */}
          <mesh position={[0, 0.26, 0]} material={mats.peripheralWhite}>
            <torusGeometry args={[0.105, 0.022, 14, 26, Math.PI]} />
          </mesh>
          {/* White earcups */}
          <mesh
            position={[-0.105, 0.21, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={mats.peripheralWhite}
            castShadow
          >
            <cylinderGeometry args={[0.058, 0.058, 0.055, 20]} />
          </mesh>
          <mesh
            position={[0.105, 0.21, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={mats.peripheralWhite}
            castShadow
          >
            <cylinderGeometry args={[0.058, 0.058, 0.055, 20]} />
          </mesh>
          {/* Dark ear cushions */}
          <mesh
            position={[-0.078, 0.21, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={mats.chairDark}
          >
            <cylinderGeometry args={[0.052, 0.052, 0.02, 20]} />
          </mesh>
          <mesh
            position={[0.078, 0.21, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={mats.chairDark}
          >
            <cylinderGeometry args={[0.052, 0.052, 0.02, 20]} />
          </mesh>
        </group>
      </group>

      {/* ==================== SCULPTED ERGONOMIC GAMER CHAIR ==================== */}
      <group position={[0, 0.16, -0.22]}>
        {/* Seat cushion */}
        <RoundedBox
          args={[0.68, 0.125, 0.64]}
          radius={0.04}
          smoothness={4}
          position={[0, 0.1, 0.14]}
          material={mats.chairDark}
          castShadow
        />
        {/* High gamer backrest */}
        <RoundedBox
          args={[0.62, 1.18, 0.135]}
          radius={0.05}
          smoothness={4}
          position={[0, 0.72, -0.15]}
          rotation={[-0.1, 0, 0]}
          material={mats.chairDark}
          castShadow
        />
        {/* Side bolsters */}
        <RoundedBox
          args={[0.095, 1.04, 0.145]}
          radius={0.032}
          smoothness={4}
          position={[-0.31, 0.7, -0.1]}
          rotation={[-0.1, 0.25, 0]}
          material={mats.chairTrim}
        />
        <RoundedBox
          args={[0.095, 1.04, 0.145]}
          radius={0.032}
          smoothness={4}
          position={[0.31, 0.7, -0.1]}
          rotation={[-0.1, -0.25, 0]}
          material={mats.chairTrim}
        />
        {/* Headrest pillow */}
        <RoundedBox
          args={[0.33, 0.16, 0.095]}
          radius={0.04}
          smoothness={4}
          position={[0, 1.12, -0.07]}
          material={mats.chairTrim}
        />
        {/* Armrests + posts */}
        <RoundedBox
          args={[0.085, 0.048, 0.38]}
          radius={0.016}
          smoothness={3}
          position={[-0.36, 0.36, 0.12]}
          material={mats.chairTrim}
        />
        <RoundedBox
          args={[0.085, 0.048, 0.38]}
          radius={0.016}
          smoothness={3}
          position={[0.36, 0.36, 0.12]}
          material={mats.chairTrim}
        />
        <mesh position={[-0.35, 0.22, 0.12]} material={mats.deskLeg}>
          <cylinderGeometry args={[0.022, 0.022, 0.26, 12]} />
        </mesh>
        <mesh position={[0.35, 0.22, 0.12]} material={mats.deskLeg}>
          <cylinderGeometry args={[0.022, 0.022, 0.26, 12]} />
        </mesh>
        {/* Central hydraulic cylinder */}
        <mesh position={[0, -0.16, 0.1]} material={mats.deskLeg}>
          <cylinderGeometry args={[0.046, 0.052, 0.44, 16]} />
        </mesh>
        {/* Star base */}
        {[0, 1, 2, 3, 4].map((i) => {
          const angle = (i * Math.PI * 2) / 5;
          return (
            <RoundedBox
              key={i}
              args={[0.055, 0.045, 0.42]}
              radius={0.012}
              smoothness={3}
              position={[
                Math.sin(angle) * 0.2,
                -0.38,
                0.1 + Math.cos(angle) * 0.2,
              ]}
              rotation={[0, angle, 0]}
              material={mats.deskLeg}
            />
          );
        })}
      </group>
    </group>
  );
}
