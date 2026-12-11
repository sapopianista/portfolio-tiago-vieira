"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createShirtLogoTexture } from "./MonitorScreenTexture";

interface TiagoAvatar3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

/**
 * Stylized clay/vinyl 3D Avatar of Tiago Vieira:
 * - Light warm skin, no glasses, dark brown eyes with blink & cursor tracking
 * - Modern fade haircut with textured short fringe
 * - Neat thin mustache & short chin goatee
 * - Matte black t-shirt with subtle "TV." chest emblem
 * - Black square smartwatch on right wrist & thin black cord bracelet on left wrist
 * - Light cool-gray relaxed pants & white low-top sneakers with black accents
 * - Smoothly transitions from standing Hero/About pose to seated typing pose at the Gamer Desk
 */
export function TiagoAvatar3D({
  scrollProgressRef,
  mouseRef,
}: TiagoAvatar3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const headGroupRef = useRef<THREE.Group>(null);
  const leftPupilRef = useRef<THREE.Mesh>(null);
  const rightPupilRef = useRef<THREE.Mesh>(null);
  const leftLidRef = useRef<THREE.Mesh>(null);
  const rightLidRef = useRef<THREE.Mesh>(null);

  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftForearmRef = useRef<THREE.Group>(null);
  const rightForearmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);

  const blinkState = useRef({ nextBlink: 2.4, blinking: 0 });
  const shirtLogoTex = useMemo(() => createShirtLogoTexture(), []);

  // Shared stylized clay materials
  const mats = useMemo(
    () => ({
      skin: new THREE.MeshStandardMaterial({
        color: "#e6b99c",
        roughness: 0.56,
        metalness: 0.02,
      }),
      hair: new THREE.MeshStandardMaterial({
        color: "#2a1e18",
        roughness: 0.72,
        metalness: 0.04,
      }),
      hairFade: new THREE.MeshStandardMaterial({
        color: "#6b5548",
        roughness: 0.85,
        metalness: 0.0,
      }),
      facialHair: new THREE.MeshStandardMaterial({
        color: "#241914",
        roughness: 0.82,
      }),
      shirt: new THREE.MeshStandardMaterial({
        color: "#151519",
        roughness: 0.78,
        metalness: 0.05,
      }),
      pants: new THREE.MeshStandardMaterial({
        color: "#cfd4dc",
        roughness: 0.75,
        metalness: 0.02,
      }),
      shoeWhite: new THREE.MeshStandardMaterial({
        color: "#f4f4f6",
        roughness: 0.45,
        metalness: 0.05,
      }),
      shoeBlack: new THREE.MeshStandardMaterial({
        color: "#18181b",
        roughness: 0.55,
      }),
      watch: new THREE.MeshStandardMaterial({
        color: "#111114",
        roughness: 0.3,
        metalness: 0.4,
      }),
      watchScreen: new THREE.MeshStandardMaterial({
        color: "#18181b",
        emissive: "#34d399",
        emissiveIntensity: 0.35,
        roughness: 0.15,
      }),
      eyeWhite: new THREE.MeshStandardMaterial({
        color: "#f8fafc",
        roughness: 0.2,
      }),
      pupil: new THREE.MeshStandardMaterial({
        color: "#1f130d",
        roughness: 0.15,
        metalness: 0.1,
      }),
      mouth: new THREE.MeshStandardMaterial({
        color: "#9f6457",
        roughness: 0.6,
      }),
    }),
    []
  );

  // Sculpted fringe tufts for textured modern fade top
  const hairTufts = useMemo(
    () => [
      { pos: [0, 0.25, 0.02], scale: [0.31, 0.14, 0.3], rot: [0.05, 0, 0] },
      { pos: [-0.15, 0.21, 0.18], scale: [0.1, 0.08, 0.13], rot: [0.35, 0.2, 0.2] },
      { pos: [-0.05, 0.22, 0.22], scale: [0.11, 0.08, 0.14], rot: [0.45, 0.08, 0.08] },
      { pos: [0.06, 0.22, 0.22], scale: [0.11, 0.08, 0.14], rot: [0.45, -0.1, -0.05] },
      { pos: [0.16, 0.2, 0.17], scale: [0.1, 0.08, 0.12], rot: [0.32, -0.25, -0.2] },
      { pos: [-0.18, 0.22, 0.03], scale: [0.12, 0.1, 0.18], rot: [0, 0, 0.28] },
      { pos: [0.18, 0.22, 0.03], scale: [0.12, 0.1, 0.18], rot: [0, 0, -0.28] },
      { pos: [0, 0.2, -0.16], scale: [0.24, 0.13, 0.15], rot: [-0.25, 0, 0] },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const p = scrollProgressRef.current; // 0 = Hero, 0.5 = About, 1 = Setup Desk
    const dt = Math.min(delta, 0.05);
    const dampSlow = 1 - Math.exp(-5 * dt);
    const dampMed = 1 - Math.exp(-6.5 * dt);
    const dampFast = 1 - Math.exp(-10 * dt);

    // Desk blend factor kicks in cleanly between p = 0.58 and p = 0.92
    const deskFactor = THREE.MathUtils.smoothstep(p, 0.58, 0.92);
    // About slight turn peaks around p = 0.45
    const aboutFactor =
      THREE.MathUtils.smoothstep(p, 0.15, 0.45) *
      (1 - THREE.MathUtils.smoothstep(p, 0.55, 0.82));

    // Root subtle breathing & slight lower when seated
    if (rootRef.current) {
      const targetY = THREE.MathUtils.lerp(0, -0.18, deskFactor) + Math.sin(t * 2.1) * 0.01;
      const targetRotY = aboutFactor * 0.28;
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        targetY,
        dampMed
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        dampSlow
      );
    }

    // Head tracks mouse in Hero/About, gently looks toward monitor when typing
    if (headGroupRef.current) {
      const lookX = THREE.MathUtils.clamp(mouseRef.current.x, -1, 1);
      const lookY = THREE.MathUtils.clamp(mouseRef.current.y, -1, 1);

      const heroYaw = lookX * 0.36;
      const heroPitch = -lookY * 0.2;
      const deskYaw = Math.sin(t * 0.9) * 0.07;
      const deskPitch = 0.12 + Math.sin(t * 1.4) * 0.03;

      const targetYaw = THREE.MathUtils.lerp(heroYaw, deskYaw, deskFactor);
      const targetPitch = THREE.MathUtils.lerp(heroPitch, deskPitch, deskFactor);

      headGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.y,
        targetYaw,
        dampMed
      );
      headGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.x,
        targetPitch,
        dampMed
      );
    }

    // Eye pupils subtle tracking
    const px = THREE.MathUtils.clamp(mouseRef.current.x, -1, 1) * 0.018 * (1 - deskFactor);
    const py = THREE.MathUtils.clamp(mouseRef.current.y, -1, 1) * 0.012 * (1 - deskFactor);
    if (leftPupilRef.current && rightPupilRef.current) {
      leftPupilRef.current.position.x = THREE.MathUtils.lerp(
        leftPupilRef.current.position.x,
        -0.095 + px,
        dampFast
      );
      leftPupilRef.current.position.y = THREE.MathUtils.lerp(
        leftPupilRef.current.position.y,
        0.015 + py,
        dampFast
      );
      rightPupilRef.current.position.x = THREE.MathUtils.lerp(
        rightPupilRef.current.position.x,
        0.095 + px,
        dampFast
      );
      rightPupilRef.current.position.y = THREE.MathUtils.lerp(
        rightPupilRef.current.position.y,
        0.015 + py,
        dampFast
      );
    }

    // Natural eye blink (scale eyes gently vertically during blink for clean clay look)
    if (t > blinkState.current.nextBlink) {
      blinkState.current.blinking = 1;
      blinkState.current.nextBlink = t + 3.2 + Math.random() * 2.8;
    }
    if (blinkState.current.blinking > 0) {
      blinkState.current.blinking = Math.max(0, blinkState.current.blinking - delta * 9);
    }
    const isBlinking = blinkState.current.blinking > 0.45;
    if (leftLidRef.current && rightLidRef.current) {
      leftLidRef.current.visible = isBlinking;
      rightLidRef.current.visible = isBlinking;
    }

    // Arms & typing animation
    const typeLeft = Math.sin(t * 11.5) * 0.065 * deskFactor;
    const typeRight = Math.cos(t * 10.2) * 0.065 * deskFactor;

    if (leftArmRef.current && rightArmRef.current) {
      // Shoulder pitch forward when sitting at desk
      leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.x,
        THREE.MathUtils.lerp(0.05, -0.68, deskFactor),
        dampMed
      );
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.z,
        THREE.MathUtils.lerp(0.12, -0.14, deskFactor),
        dampMed
      );

      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.x,
        THREE.MathUtils.lerp(0.05, -0.68, deskFactor),
        dampMed
      );
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.z,
        THREE.MathUtils.lerp(-0.12, 0.14, deskFactor),
        dampMed
      );
    }

    if (leftForearmRef.current && rightForearmRef.current) {
      leftForearmRef.current.rotation.x = THREE.MathUtils.lerp(
        leftForearmRef.current.rotation.x,
        THREE.MathUtils.lerp(-0.15, -0.78 + typeLeft, deskFactor),
        dampFast
      );
      rightForearmRef.current.rotation.x = THREE.MathUtils.lerp(
        rightForearmRef.current.rotation.x,
        THREE.MathUtils.lerp(-0.15, -0.78 + typeRight, deskFactor),
        dampFast
      );
    }

    // Seated legs rotation
    if (leftLegRef.current && rightLegRef.current) {
      const legPitch = THREE.MathUtils.lerp(0, -1.38, deskFactor);
      leftLegRef.current.rotation.x = THREE.MathUtils.lerp(
        leftLegRef.current.rotation.x,
        legPitch,
        dampMed
      );
      rightLegRef.current.rotation.x = THREE.MathUtils.lerp(
        rightLegRef.current.rotation.x,
        legPitch,
        dampMed
      );
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, 0]}>
      {/* ==================== HEAD GROUP ==================== */}
      <group ref={headGroupRef} position={[0, 1.54, 0]}>
        {/* Main head shape (soft elongated stylized sphere) */}
        <mesh material={mats.skin} scale={[0.92, 1.04, 0.94]} castShadow>
          <sphereGeometry args={[0.31, 36, 36]} />
        </mesh>

        {/* Subtle chin contour */}
        <mesh position={[0, -0.16, 0.06]} material={mats.skin} scale={[0.72, 0.65, 0.72]}>
          <sphereGeometry args={[0.2, 24, 24]} />
        </mesh>

        {/* Ears */}
        <mesh position={[-0.285, -0.01, -0.01]} material={mats.skin} scale={[0.45, 0.85, 0.6]}>
          <sphereGeometry args={[0.085, 18, 18]} />
        </mesh>
        <mesh position={[0.285, -0.01, -0.01]} material={mats.skin} scale={[0.45, 0.85, 0.6]}>
          <sphereGeometry args={[0.085, 18, 18]} />
        </mesh>

        {/* Tapered fade sides & back hair cap */}
        <mesh
          position={[0, 0.09, -0.025]}
          material={mats.hairFade}
          scale={[0.94, 0.92, 0.96]}
        >
          <sphereGeometry args={[0.302, 28, 28, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
        </mesh>

        {/* Sculpted textured top & fringe */}
        {hairTufts.map((tuft, idx) => (
          <mesh
            key={idx}
            position={tuft.pos as [number, number, number]}
            scale={tuft.scale as [number, number, number]}
            rotation={tuft.rot as [number, number, number]}
            material={mats.hair}
            castShadow
          >
            <sphereGeometry args={[1, 20, 20]} />
          </mesh>
        ))}

        {/* Eyes (White sclera + Dark brown pupils + Specular catchlights) */}
        <mesh position={[-0.095, 0.015, 0.255]} material={mats.eyeWhite} scale={[1, 0.92, 0.65]}>
          <sphereGeometry args={[0.048, 20, 20]} />
        </mesh>
        <mesh position={[0.095, 0.015, 0.255]} material={mats.eyeWhite} scale={[1, 0.92, 0.65]}>
          <sphereGeometry args={[0.048, 20, 20]} />
        </mesh>

        <mesh ref={leftPupilRef} position={[-0.095, 0.015, 0.282]} material={mats.pupil}>
          <sphereGeometry args={[0.029, 18, 18]} />
        </mesh>
        <mesh ref={rightPupilRef} position={[0.095, 0.015, 0.282]} material={mats.pupil}>
          <sphereGeometry args={[0.029, 18, 18]} />
        </mesh>

        {/* Eyelids for natural blink (only visible while blinking) */}
        <mesh
          ref={leftLidRef}
          visible={false}
          position={[-0.095, 0.015, 0.275]}
          material={mats.skin}
          scale={[1.1, 1.0, 0.72]}
        >
          <sphereGeometry args={[0.052, 16, 16]} />
        </mesh>
        <mesh
          ref={rightLidRef}
          visible={false}
          position={[0.095, 0.015, 0.275]}
          material={mats.skin}
          scale={[1.1, 1.0, 0.72]}
        >
          <sphereGeometry args={[0.052, 16, 16]} />
        </mesh>

        {/* Horizontal Eyebrows (capsule rotated PI/2 on Z to lie horizontally) */}
        <mesh
          position={[-0.098, 0.088, 0.274]}
          rotation={[0, 0.16, Math.PI / 2 + 0.08]}
          material={mats.hair}
        >
          <capsuleGeometry args={[0.013, 0.072, 8, 12]} />
        </mesh>
        <mesh
          position={[0.098, 0.088, 0.274]}
          rotation={[0, -0.16, Math.PI / 2 - 0.08]}
          material={mats.hair}
        >
          <capsuleGeometry args={[0.013, 0.072, 8, 12]} />
        </mesh>

        {/* Stylized Nose */}
        <mesh position={[0, -0.042, 0.285]} material={mats.skin} scale={[0.85, 1.1, 0.9]}>
          <sphereGeometry args={[0.038, 18, 18]} />
        </mesh>

        {/* Signature Thin Mustache (split subtle curve) */}
        <mesh
          position={[-0.042, -0.105, 0.274]}
          rotation={[0.1, 0.22, -1.4]}
          material={mats.facialHair}
        >
          <capsuleGeometry args={[0.011, 0.052, 6, 10]} />
        </mesh>
        <mesh
          position={[0.042, -0.105, 0.274]}
          rotation={[0.1, -0.22, 1.4]}
          material={mats.facialHair}
        >
          <capsuleGeometry args={[0.011, 0.052, 6, 10]} />
        </mesh>

        {/* Subtle friendly smile */}
        <mesh
          position={[0, -0.135, 0.268]}
          rotation={[0, 0, Math.PI / 2]}
          material={mats.mouth}
        >
          <capsuleGeometry args={[0.008, 0.065, 6, 10]} />
        </mesh>

        {/* Soul patch & neatly trimmed chin goatee */}
        <mesh position={[0, -0.172, 0.258]} material={mats.facialHair} scale={[0.9, 0.65, 0.55]}>
          <sphereGeometry args={[0.017, 12, 12]} />
        </mesh>
        <mesh
          position={[0, -0.236, 0.215]}
          material={mats.facialHair}
          scale={[1.25, 0.45, 0.6]}
        >
          <sphereGeometry args={[0.044, 16, 16]} />
        </mesh>
      </group>

      {/* ==================== NECK ==================== */}
      <mesh position={[0, 1.22, 0]} material={mats.skin}>
        <cylinderGeometry args={[0.095, 0.11, 0.18, 20]} />
      </mesh>

      {/* ==================== TORSO (MATTE BLACK T-SHIRT) ==================== */}
      <group position={[0, 0.86, 0]}>
        {/* Main relaxed black tee torso */}
        <mesh material={mats.shirt} scale={[1.12, 1, 0.74]} castShadow receiveShadow>
          <cylinderGeometry args={[0.28, 0.27, 0.64, 28]} />
        </mesh>
        {/* Rounded shoulders */}
        <mesh position={[0, 0.27, 0]} material={mats.shirt} scale={[1.16, 0.42, 0.75]} castShadow>
          <sphereGeometry args={[0.28, 24, 24]} />
        </mesh>
        {/* Crew neck collar */}
        <mesh position={[0, 0.33, 0.01]} rotation={[Math.PI / 2, 0, 0]} material={mats.shirt}>
          <torusGeometry args={[0.125, 0.024, 12, 28]} />
        </mesh>
        {/* Subtle white "TV." emblem on right chest */}
        <mesh position={[-0.12, 0.14, 0.212]}>
          <planeGeometry args={[0.1, 0.05]} />
          <meshBasicMaterial map={shirtLogoTex} transparent />
        </mesh>
      </group>

      {/* ==================== RIGHT ARM (Character's right = -X) + BLACK SMARTWATCH ==================== */}
      <group ref={rightArmRef} position={[-0.36, 1.1, 0]}>
        {/* Short black sleeve */}
        <mesh position={[0, -0.09, 0]} material={mats.shirt} castShadow>
          <capsuleGeometry args={[0.095, 0.14, 12, 18]} />
        </mesh>
        {/* Upper skin arm */}
        <mesh position={[0, -0.22, 0]} material={mats.skin} castShadow>
          <capsuleGeometry args={[0.072, 0.15, 10, 16]} />
        </mesh>
        {/* Forearm pivot */}
        <group ref={rightForearmRef} position={[0, -0.29, 0]}>
          <mesh position={[0, -0.14, 0]} material={mats.skin} castShadow>
            <capsuleGeometry args={[0.068, 0.22, 10, 16]} />
          </mesh>
          {/* Black Square Smartwatch on RIGHT wrist */}
          <group position={[0, -0.25, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.watch}>
              <torusGeometry args={[0.068, 0.014, 10, 20]} />
            </mesh>
            <mesh position={[0, 0, 0.072]} material={mats.watch}>
              <boxGeometry args={[0.065, 0.075, 0.022]} />
            </mesh>
            <mesh position={[0, 0, 0.084]} material={mats.watchScreen}>
              <planeGeometry args={[0.048, 0.058]} />
            </mesh>
          </group>
          {/* Stylized hand */}
          <mesh position={[0, -0.32, 0.015]} material={mats.skin} scale={[1, 1.1, 0.72]}>
            <sphereGeometry args={[0.068, 16, 16]} />
          </mesh>
        </group>
      </group>

      {/* ==================== LEFT ARM (Character's left = +X) + THIN BLACK CORD ==================== */}
      <group ref={leftArmRef} position={[0.36, 1.1, 0]}>
        <mesh position={[0, -0.09, 0]} material={mats.shirt} castShadow>
          <capsuleGeometry args={[0.095, 0.14, 12, 18]} />
        </mesh>
        <mesh position={[0, -0.22, 0]} material={mats.skin} castShadow>
          <capsuleGeometry args={[0.072, 0.15, 10, 16]} />
        </mesh>
        <group ref={leftForearmRef} position={[0, -0.29, 0]}>
          <mesh position={[0, -0.14, 0]} material={mats.skin} castShadow>
            <capsuleGeometry args={[0.068, 0.22, 10, 16]} />
          </mesh>
          {/* Thin black cord bracelet on LEFT wrist */}
          <mesh position={[0, -0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.watch}>
            <torusGeometry args={[0.066, 0.007, 8, 20]} />
          </mesh>
          <mesh position={[0, -0.32, 0.015]} material={mats.skin} scale={[1, 1.1, 0.72]}>
            <sphereGeometry args={[0.068, 16, 16]} />
          </mesh>
        </group>
      </group>

      {/* ==================== HIPS & RELAXED LIGHT GRAY PANTS + WHITE/BLACK SNEAKERS ==================== */}
      <mesh position={[0, 0.5, 0]} material={mats.pants} scale={[1.1, 0.75, 0.78]}>
        <sphereGeometry args={[0.26, 20, 20]} />
      </mesh>

      {/* Right Leg */}
      <group ref={rightLegRef} position={[-0.14, 0.44, 0]}>
        <mesh position={[0, -0.26, 0]} material={mats.pants} castShadow>
          <capsuleGeometry args={[0.11, 0.44, 10, 16]} />
        </mesh>
        {/* Lower leg + sneaker */}
        <group position={[0, -0.52, 0.05]} rotation={[1.25, 0, 0]}>
          <mesh position={[0, -0.22, 0]} material={mats.pants}>
            <capsuleGeometry args={[0.1, 0.38, 10, 16]} />
          </mesh>
          {/* White sneaker with black accent */}
          <group position={[0, -0.46, 0.07]}>
            <mesh material={mats.shoeWhite} scale={[1, 0.65, 1.6]}>
              <boxGeometry args={[0.16, 0.14, 0.18]} />
            </mesh>
            <mesh position={[0, 0.02, -0.12]} material={mats.shoeBlack}>
              <boxGeometry args={[0.15, 0.07, 0.05]} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Left Leg */}
      <group ref={leftLegRef} position={[0.14, 0.44, 0]}>
        <mesh position={[0, -0.26, 0]} material={mats.pants} castShadow>
          <capsuleGeometry args={[0.11, 0.44, 10, 16]} />
        </mesh>
        <group position={[0, -0.52, 0.05]} rotation={[1.25, 0, 0]}>
          <mesh position={[0, -0.22, 0]} material={mats.pants}>
            <capsuleGeometry args={[0.1, 0.38, 10, 16]} />
          </mesh>
          <group position={[0, -0.46, 0.07]}>
            <mesh material={mats.shoeWhite} scale={[1, 0.65, 1.6]}>
              <boxGeometry args={[0.16, 0.14, 0.18]} />
            </mesh>
            <mesh position={[0, 0.02, -0.12]} material={mats.shoeBlack}>
              <boxGeometry args={[0.15, 0.07, 0.05]} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
