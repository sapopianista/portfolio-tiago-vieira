"use client";

import React, { useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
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

  // Pre-allocated vectors to avoid per-frame GC allocations
  const camHero = useRef(new THREE.Vector3());
  const lookHero = useRef(new THREE.Vector3(0, 1.38, 0));
  const camAbout = useRef(new THREE.Vector3());
  const lookAbout = useRef(new THREE.Vector3());
  const camDesk = useRef(new THREE.Vector3());
  const lookDesk = useRef(new THREE.Vector3());
  const desiredPos = useRef(new THREE.Vector3());
  const desiredLook = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const p = scrollProgressRef.current; // 0 = Hero, 0.5 = About, 1 = What I Do (Desk)
    const isMobile = size.width < 768;
    const damp = 1 - Math.exp(-6 * Math.min(delta, 0.05));

    // 3 Keyframes matching the 2 reference portfolios:
    // K0 (Hero): Centered medium waist-up portrait
    camHero.current.set(0, 1.42, isMobile ? 3.2 : 2.55);

    // K1 (About): Avatar slides cleanly to the left so text occupies the right
    camAbout.current.set(isMobile ? 0 : 0.72, 1.46, isMobile ? 3.3 : 2.35);
    lookAbout.current.set(isMobile ? 0 : 0.62, 1.4, 0);

    // K2 (What I Do): Pulled-back 3/4 isometric framing showing Tiago, chair, white peripherals AND black code monitor cleanly center-left
    camDesk.current.set(
      isMobile ? -2.9 : -3.45,
      isMobile ? 2.35 : 2.25,
      isMobile ? -0.35 : -0.3
    );
    lookDesk.current.set(isMobile ? 0.1 : 0.45, 0.82, 0.78);

    if (p <= 0.5) {
      const t = THREE.MathUtils.smoothstep(p / 0.5, 0, 1);
      desiredPos.current.lerpVectors(camHero.current, camAbout.current, t);
      desiredLook.current.lerpVectors(lookHero.current, lookAbout.current, t);
    } else {
      const t = THREE.MathUtils.smoothstep((p - 0.5) / 0.5, 0, 1);
      desiredPos.current.lerpVectors(camAbout.current, camDesk.current, t);
      desiredLook.current.lerpVectors(lookAbout.current, lookDesk.current, t);
    }

    camera.position.lerp(desiredPos.current, damp);
    targetLookAt.current.lerp(desiredLook.current, damp);
    camera.lookAt(targetLookAt.current);
  });

  return (
    <>
      {/* Studio Lighting adapted to Dark / Light theme */}
      <ambientLight intensity={isDark ? 0.58 : 1.05} />
      <directionalLight
        position={[3.5, 5.5, 4.5]}
        intensity={isDark ? 1.55 : 1.8}
        color={isDark ? "#f8fafc" : "#ffffff"}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      {/* Cool fill light */}
      <directionalLight
        position={[-4, 3, 2]}
        intensity={isDark ? 0.65 : 0.75}
        color="#cbd5e1"
      />
      {/* Subtle signature emerald rim light */}
      <spotLight
        position={[0, 3.2, -3.4]}
        intensity={isDark ? 2.4 : 0.8}
        angle={0.7}
        penumbra={1}
        color="#34d399"
      />

      <TiagoAvatar3D
        scrollProgressRef={scrollProgressRef}
        mouseRef={mouseRef}
      />
      <GamerDesk3D scrollProgressRef={scrollProgressRef} />

      <ContactShadows
        position={[0, -0.28, 0.25]}
        opacity={isDark ? 0.48 : 0.25}
        scale={6}
        blur={2.4}
        far={3}
        resolution={256}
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
  isActive?: boolean;
}

export function PortfolioScene3D({
  scrollProgressRef,
  isActive = true,
}: PortfolioScene3DProps) {
  const mouseRef = useRef({ x: 0, y: 0 });
  const isActiveRef = useRef(isActive);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    isActiveRef.current = isActive;
  }, [isActive]);

  useEffect(() => {
    setMounted(true);
    const onPointerMove = (e: PointerEvent) => {
      if (!isActiveRef.current) return;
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
          frameloop={isActive ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 1.42, 2.55], fov: 36, near: 0.1, far: 50 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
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
