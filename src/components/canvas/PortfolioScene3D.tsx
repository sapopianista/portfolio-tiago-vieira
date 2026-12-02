"use client";

import React, { useRef, useEffect, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useTheme } from "next-themes";
import * as THREE from "three";
import { TiagoAvatar3D } from "./TiagoAvatar3D";
import { GamerDesk3D } from "./GamerDesk3D";

interface SceneRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  isDark: boolean;
}

function SceneRig({ scrollProgressRef, mouseRef, isDark }: SceneRigProps) {
  const { camera, size } = useThree();
  const targetLookAt = useRef(new THREE.Vector3(0, 1.44, 0));

  useFrame(() => {
    const p = scrollProgressRef.current; // 0 = Hero, 0.5 = About, 1 = What I Do (Desk)
    const isMobile = size.width < 768;

    // 3 Keyframes balanced between bust focus & breathing room:
    // K0 (Hero): Balanced medium bust framing (head, shoulders & upper torso with clean headroom)
    const camHero = new THREE.Vector3(0, 1.38, isMobile ? 2.85 : 2.18);
    const lookHero = new THREE.Vector3(0, 1.32, 0);

    // K1 (About): Balanced portrait shifted cleanly to the left third
    const camAbout = new THREE.Vector3(
      isMobile ? 0 : 0.62,
      1.42,
      isMobile ? 2.95 : 1.98
    );
    const lookAbout = new THREE.Vector3(isMobile ? 0 : 0.54, 1.36, 0);

    // K2 (What I Do): Smooth pull-back + front-left 3/4 orbit showing avatar, typing hands, desk & monitor cleanly
    const camDesk = new THREE.Vector3(
      isMobile ? -2.85 : -3.3,
      isMobile ? 2.25 : 2.14,
      isMobile ? 0.92 : 0.98
    );
    const lookDesk = new THREE.Vector3(isMobile ? 0.08 : 0.54, 0.84, 0.58);

    const desiredPos = new THREE.Vector3();
    const desiredLook = new THREE.Vector3();

    if (p <= 0.5) {
      const t = THREE.MathUtils.smoothstep(p / 0.5, 0, 1);
      desiredPos.lerpVectors(camHero, camAbout, t);
      desiredLook.lerpVectors(lookHero, lookAbout, t);
    } else {
      const t = THREE.MathUtils.smoothstep((p - 0.5) / 0.5, 0, 1);
      desiredPos.lerpVectors(camAbout, camDesk, t);
      desiredLook.lerpVectors(lookAbout, lookDesk, t);
    }

    camera.position.lerp(desiredPos, 0.08);
    targetLookAt.current.lerp(desiredLook, 0.08);
    camera.lookAt(targetLookAt.current);
  });

  return (
    <>
      {/* Studio IBL Environment (Pixar/DreamWorks softbox reflections on eyes, hair, watch glass & desk!) */}
      <Environment resolution={256} frames={1} environmentIntensity={isDark ? 0.85 : 0.68}>
        {/* Large soft overhead studio keybox (illuminates hair sheen, shoulders & desk tabletop!) */}
        <Lightformer
          form="rect"
          intensity={isDark ? 2.6 : 1.9}
          color="#fffaf2"
          position={[0.4, 5.5, 1.2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[6, 5, 1]}
        />
        {/* Warm front-right Pixar portrait key panel */}
        <Lightformer
          form="circle"
          intensity={isDark ? 2.2 : 1.6}
          color="#fff4e6"
          position={[3.8, 2.6, 4.2]}
          rotation={[0, -0.65, 0]}
          scale={[3.2, 3.2, 1]}
        />
        {/* Cool studio fill panel on left (sculpts cheek & desk leg contours cleanly) */}
        <Lightformer
          form="rect"
          intensity={isDark ? 1.8 : 1.2}
          color="#d6e6ff"
          position={[-4.5, 2.2, 1.8]}
          rotation={[0, Math.PI / 2.2, 0]}
          scale={[5, 4, 1]}
        />
        {/* Crisp rear rim panel separating dark shirt, chair & desk silhouette from #09090B */}
        <Lightformer
          form="ring"
          intensity={isDark ? 2.4 : 1.1}
          color="#a7f3d0"
          position={[0, 2.8, -4.5]}
          rotation={[0, 0, 0]}
          scale={[4.5, 4.5, 1]}
        />
        {/* Soft lower bounce light (lifts under-chin shadows & desk frame legibility) */}
        <Lightformer
          form="rect"
          intensity={isDark ? 0.85 : 0.6}
          color="#cbd5e1"
          position={[0, -2.5, 2]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[8, 6, 1]}
        />
      </Environment>

      {/* Hemisphere fill for warm Pixar skin bounce & crisp dark-mode visibility */}
      <hemisphereLight
        args={[isDark ? "#e2e8f0" : "#ffffff", isDark ? "#27303f" : "#94a3b8", isDark ? 0.65 : 0.85]}
      />

      {/* Main Warm Pixar Key Light */}
      <directionalLight
        position={[3.2, 5.2, 4.4]}
        intensity={isDark ? 1.65 : 1.75}
        color="#fff9f0"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />

      {/* Cool Soft Fill / Desk Edge Sculpting Light */}
      <directionalLight
        position={[-4.2, 3.4, 1.8]}
        intensity={isDark ? 0.95 : 0.72}
        color="#dbeafe"
      />

      {/* Signature Subtle Emerald Studio Rim Light */}
      <spotLight
        position={[0.4, 3.6, -3.5]}
        intensity={isDark ? 2.6 : 0.9}
        angle={0.78}
        penumbra={1}
        color="#34d399"
      />

      <TiagoAvatar3D
        scrollProgressRef={scrollProgressRef}
        mouseRef={mouseRef}
      />
      <GamerDesk3D scrollProgressRef={scrollProgressRef} isDark={isDark} />

      <ContactShadows
        position={[0, -0.285, 0.25]}
        opacity={isDark ? 0.55 : 0.28}
        scale={6.5}
        blur={2.2}
        far={3.2}
      />
    </>
  );
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface PortfolioScene3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

const emptySubscribe = () => () => {};

export function PortfolioScene3D({ scrollProgressRef }: PortfolioScene3DProps) {
  const mouseRef = useRef({ x: 0, y: 0 });
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const isDark = !mounted || resolvedTheme === "dark";

  const fallbackUI = (
    <div className="flex h-full w-full items-center justify-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/concepts/avatar-hero-concept.jpg"
        alt="Avatar 3D Tiago Vieira"
        className="max-h-[70vh] w-auto rounded-3xl object-contain opacity-90"
      />
    </div>
  );

  return (
    <div className="pointer-events-none h-full w-full">
      <CanvasErrorBoundary fallback={fallbackUI}>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 1.38, 2.18], fov: 35, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: isDark ? 1.08 : 1.0,
          }}
        >
          <SceneRig
            scrollProgressRef={scrollProgressRef}
            mouseRef={mouseRef}
            isDark={isDark}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
