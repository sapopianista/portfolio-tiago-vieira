"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import {
  createHeadSkinTextures,
  createPixarEyeTexture,
  createHairStrandTextures,
  createLightDenimTextures,
} from "./avatar/avatarTextures";
import {
  createSculptedHeadGeometry,
  createSculptedHairCrownGeometry,
  createFringeAccentLocks,
  createSeamlessEyeballGeometry,
  createHeadSurfaceSnapper,
  createTaperedTubeGeometry,
  createSculptedEarGeometry,
  createSculptedTorsoGeometry,
} from "./avatar/avatarGeometry";

interface TiagoAvatar3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

/**
 * Tiago Vieira 3D Avatar — combining:
 * - Visual design of references/tripo-multiview (front, left profile, back):
 *   seamless Pixar sculpted head (continuous nose & smile lips), 2K facial texture
 *   (split thin mustache, soul patch, crescent chin goatee, crisp high-mid skin fade),
 *   unified clay-sculpted short textured crop, clean matte-black tee, matte-black OFF smartwatch,
 *   light-wash straight blue jeans & white/black laced court sneakers.
 * - Animation choreography of references/web-pages (referencia 1.mp4 & referencia 2.mp4):
 *   two-speed organic eye + head cursor tracking with subtle head tilt & torso lean,
 *   natural breathing chain, smooth Ref-1-style eyelid blinks (with occasional double-blink),
 *   and fluid alternating typing animation at the desk.
 */
export function TiagoAvatar3D({
  scrollProgressRef,
  mouseRef,
}: TiagoAvatar3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const upperBodyRef = useRef<THREE.Group>(null);
  const headGroupRef = useRef<THREE.Group>(null);
  const leftEyeGroupRef = useRef<THREE.Group>(null);
  const rightEyeGroupRef = useRef<THREE.Group>(null);
  const leftUpperLidRef = useRef<THREE.Group>(null);
  const rightUpperLidRef = useRef<THREE.Group>(null);

  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftForearmRef = useRef<THREE.Group>(null);
  const rightForearmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);

  const blinkState = useRef({
    nextBlink: 2.0,
    progress: 0,
    active: false,
    doublePending: false,
  });

  // Procedural 2K Pixar/Clay textures
  const textures = useMemo(() => {
    const headSkin = createHeadSkinTextures();
    const eye = createPixarEyeTexture();
    const hair = createHairStrandTextures();
    const denim = createLightDenimTextures();
    return { headSkin, eye, hair, denim };
  }, []);

  // Seamless sculpted geometries
  const geos = useMemo(() => {
    const head = createSculptedHeadGeometry();
    const snapper = createHeadSurfaceSnapper(head);
    const { snapFront } = snapper;

    const hairCrown = createSculptedHairCrownGeometry();
    const fringeLocks = createFringeAccentLocks();
    const eyeball = createSeamlessEyeballGeometry(0.05);
    const ear = createSculptedEarGeometry();
    const torso = createSculptedTorsoGeometry();

    // Expressive sculpted Pixar eyebrows snapped cleanly onto brow ridge
    const rightBrow = createTaperedTubeGeometry(
      [
        snapFront(-0.038, 0.082, 0.003),
        snapFront(-0.08, 0.095, 0.0045),
        snapFront(-0.122, 0.092, 0.004),
        snapFront(-0.152, 0.076, 0.002),
      ],
      (t) => {
        if (t < 0.2) return 0.0072 + (t / 0.2) * 0.006;
        return 0.0132 * (1 - t * 0.54);
      },
      0.42,
      16,
      8
    );
    const leftBrow = createTaperedTubeGeometry(
      [
        snapFront(0.038, 0.082, 0.003),
        snapFront(0.08, 0.095, 0.0045),
        snapFront(0.122, 0.092, 0.004),
        snapFront(0.152, 0.076, 0.002),
      ],
      (t) => {
        if (t < 0.2) return 0.0072 + (t / 0.2) * 0.006;
        return 0.0132 * (1 - t * 0.54);
      },
      0.42,
      16,
      8
    );

    snapper.dispose();

    return {
      head,
      hairCrown,
      fringeLocks,
      eyeball,
      ear,
      torso,
      rightBrow,
      leftBrow,
    };
  }, []);

  // Pixar/Clay soft matte physically-based materials
  const mats = useMemo(
    () => ({
      headSkin: new THREE.MeshPhysicalMaterial({
        map: textures.headSkin.map,
        bumpMap: textures.headSkin.bumpMap,
        bumpScale: 0.0025,
        roughness: 0.5,
        metalness: 0.0,
        sheen: 0.28,
        sheenRoughness: 0.65,
        sheenColor: new THREE.Color("#ffbaa0"),
      }),
      skin: new THREE.MeshPhysicalMaterial({
        color: "#ecc2a6",
        roughness: 0.5,
        metalness: 0.0,
        sheen: 0.26,
        sheenRoughness: 0.65,
        sheenColor: new THREE.Color("#ffb698"),
      }),
      earSkin: new THREE.MeshPhysicalMaterial({
        color: "#e6b094",
        roughness: 0.5,
        metalness: 0.0,
        sheen: 0.36,
        sheenRoughness: 0.58,
        sheenColor: new THREE.Color("#ff9b7d"),
      }),
      hair: new THREE.MeshPhysicalMaterial({
        map: textures.hair.map,
        bumpMap: textures.hair.bumpMap,
        bumpScale: 0.004,
        color: "#ffffff",
        roughness: 0.56,
        metalness: 0.02,
        sheen: 0.45,
        sheenRoughness: 0.48,
        sheenColor: new THREE.Color("#8a644b"),
      }),
      brow: new THREE.MeshStandardMaterial({
        color: "#2c1c13",
        roughness: 0.78,
        metalness: 0.02,
      }),
      eyelash: new THREE.MeshStandardMaterial({
        color: "#1a100b",
        roughness: 0.6,
      }),
      eyeball: new THREE.MeshPhysicalMaterial({
        map: textures.eye,
        roughness: 0.08,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
      }),
      // Clean matte-black tee matching tripo-multiview with soft dark-mode silhouette sheen
      shirt: new THREE.MeshPhysicalMaterial({
        color: "#18191f",
        roughness: 0.85,
        metalness: 0.02,
        sheen: 0.42,
        sheenRoughness: 0.74,
        sheenColor: new THREE.Color("#424756"),
      }),
      collar: new THREE.MeshPhysicalMaterial({
        color: "#131419",
        roughness: 0.88,
        metalness: 0.02,
        sheen: 0.3,
        sheenColor: new THREE.Color("#3a3f4d"),
      }),
      // Light-wash straight blue jeans matching tripo-multiview
      jeans: new THREE.MeshPhysicalMaterial({
        map: textures.denim.map,
        bumpMap: textures.denim.bumpMap,
        bumpScale: 0.004,
        color: "#ffffff",
        roughness: 0.82,
        metalness: 0.02,
        sheen: 0.24,
        sheenRoughness: 0.82,
        sheenColor: new THREE.Color("#cfe0f0"),
      }),
      shoeWhite: new THREE.MeshStandardMaterial({
        color: "#ecebe8",
        roughness: 0.48,
        metalness: 0.04,
      }),
      shoeMidsole: new THREE.MeshStandardMaterial({
        color: "#e2ded5",
        roughness: 0.56,
        metalness: 0.02,
      }),
      shoeBlack: new THREE.MeshStandardMaterial({
        color: "#16171c",
        roughness: 0.48,
        metalness: 0.08,
      }),
      watchBand: new THREE.MeshStandardMaterial({
        color: "#17181d",
        roughness: 0.72,
        metalness: 0.08,
      }),
      watchCase: new THREE.MeshStandardMaterial({
        color: "#1e2027",
        roughness: 0.32,
        metalness: 0.6,
      }),
      // Smartwatch screen OFF — dark sleek glass with zero glow!
      watchGlassOff: new THREE.MeshPhysicalMaterial({
        color: "#06070a",
        roughness: 0.06,
        metalness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        reflectivity: 0.85,
      }),
    }),
    [textures]
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const p = scrollProgressRef.current; // 0 = Hero, 0.5 = About, 1 = What I Do (Desk)

    // Smooth cinematic blend factors matching referencia 1.mp4 & referencia 2.mp4
    const deskFactor = THREE.MathUtils.smoothstep(p, 0.56, 0.92);
    const aboutFactor =
      THREE.MathUtils.smoothstep(p, 0.14, 0.48) *
      (1 - THREE.MathUtils.smoothstep(p, 0.56, 0.86));

    const lookX = THREE.MathUtils.clamp(mouseRef.current.x, -1, 1);
    const lookY = THREE.MathUtils.clamp(mouseRef.current.y, -1, 1);

    // 1. Organic breathing & gentle grounded shift into seated chair posture
    const breath = Math.sin(t * 1.85);
    if (rootRef.current) {
      const targetY = THREE.MathUtils.lerp(0, -0.16, deskFactor);
      // Slight engaging 3/4 turn toward the About text (matches referencia 1.mp4!)
      const targetRotY = aboutFactor * 0.24;
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        targetY,
        0.1
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.08
      );
    }

    // 2. Subtle upper-body breathing & organic cursor follow (gives Ref-1 portrait life!)
    if (upperBodyRef.current) {
      const idleLeanY = lookX * 0.055 * (1 - deskFactor);
      const idleLeanX = (0.015 + breath * 0.012) * (1 - deskFactor) + 0.055 * deskFactor;
      upperBodyRef.current.position.y = breath * 0.0065;
      upperBodyRef.current.rotation.y = THREE.MathUtils.lerp(
        upperBodyRef.current.rotation.y,
        idleLeanY,
        0.06
      );
      upperBodyRef.current.rotation.x = THREE.MathUtils.lerp(
        upperBodyRef.current.rotation.x,
        idleLeanX,
        0.08
      );
    }

    // 3. Two-speed cursor tracking: Head follows smoothly with Pixar head-tilt,
    //    alternating gently between monitor & visitor cursor when at desk!
    if (headGroupRef.current) {
      const heroYaw = lookX * 0.36;
      const heroPitch = -lookY * 0.19 + breath * 0.015;
      const heroRoll = -lookX * 0.055;

      // At desk: reads monitor with occasional slight glance toward cursor (just like Ref 1!)
      const monitorScan = Math.sin(t * 0.9) * 0.09 + Math.sin(t * 0.37) * 0.05;
      const deskYaw = monitorScan + lookX * 0.12;
      const deskPitch = 0.09 + Math.sin(t * 1.3) * 0.025 - lookY * 0.05;
      const deskRoll = Math.sin(t * 0.65) * 0.025;

      headGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.y,
        THREE.MathUtils.lerp(heroYaw, deskYaw, deskFactor),
        0.085
      );
      headGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.x,
        THREE.MathUtils.lerp(heroPitch, deskPitch, deskFactor),
        0.085
      );
      headGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.z,
        THREE.MathUtils.lerp(heroRoll, deskRoll, deskFactor),
        0.075
      );
    }

    // 4. Faster eye tracking leading the head movement (signature Pixar / Ref-1 realism!)
    const eyeYaw =
      lookX * 0.22 * (1 - deskFactor * 0.65) + Math.sin(t * 1.4) * 0.05 * deskFactor;
    const eyePitch = -lookY * 0.15 * (1 - deskFactor * 0.6) + 0.07 * deskFactor;
    if (leftEyeGroupRef.current && rightEyeGroupRef.current) {
      leftEyeGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        leftEyeGroupRef.current.rotation.y,
        eyeYaw,
        0.24
      );
      leftEyeGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        leftEyeGroupRef.current.rotation.x,
        eyePitch,
        0.24
      );
      rightEyeGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rightEyeGroupRef.current.rotation.y,
        eyeYaw,
        0.24
      );
      rightEyeGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rightEyeGroupRef.current.rotation.x,
        eyePitch,
        0.24
      );
    }

    // 5. Natural Ref-1 eyelid blink (fast close, smooth open, occasional realistic double-blink!)
    const bs = blinkState.current;
    if (!bs.active && t > bs.nextBlink) {
      bs.active = true;
      bs.progress = 0;
      if (bs.doublePending) {
        bs.doublePending = false;
        bs.nextBlink = t + 3.0 + Math.random() * 2.6;
      } else {
        const doDouble = Math.random() < 0.22;
        bs.doublePending = doDouble;
        bs.nextBlink = doDouble ? t + 0.28 : t + 2.8 + Math.random() * 2.8;
      }
    }

    let blinkAmount = 0;
    if (bs.active) {
      // Slightly faster closing than opening for organic Pixar snap
      const speed = bs.progress < 0.45 ? 8.5 : 6.2;
      bs.progress += delta * speed;
      if (bs.progress >= 1) {
        bs.active = false;
        bs.progress = 0;
      } else {
        blinkAmount = Math.sin(bs.progress * Math.PI);
      }
    }

    const lidRestRotX = -0.82 + Math.max(0, eyePitch) * 0.45;
    const lidClosedRotX = 0.28;
    const targetLidX = THREE.MathUtils.lerp(lidRestRotX, lidClosedRotX, blinkAmount);
    if (leftUpperLidRef.current && rightUpperLidRef.current) {
      leftUpperLidRef.current.rotation.x = targetLidX;
      rightUpperLidRef.current.rotation.x = targetLidX;
    }

    // 6. Fluid arms: natural relaxed reference pose in Hero/About -> organic alternating typing at desk!
    // Multi-harmonic typing cadence so fingers/wrists feel alive (never mechanical sine loops!)
    const typePulseL =
      (Math.sin(t * 11.4) * 0.65 + Math.sin(t * 17.8) * 0.35) * 0.055 * deskFactor;
    const typePulseR =
      (Math.cos(t * 10.1) * 0.65 + Math.sin(t * 15.6 + 1.2) * 0.35) * 0.055 * deskFactor;
    const typeSweepL = Math.sin(t * 2.9) * 0.045 * deskFactor;
    const typeSweepR = Math.cos(t * 2.3) * 0.045 * deskFactor;

    if (leftArmRef.current && rightArmRef.current) {
      // Right arm (-X): relaxed showing OFF smartwatch -> forward over keyboard
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.x,
        THREE.MathUtils.lerp(0.03 + breath * 0.015, -0.66, deskFactor),
        0.1
      );
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.z,
        THREE.MathUtils.lerp(-0.1, 0.14 + typeSweepR, deskFactor),
        0.1
      );

      // Left arm (+X): natural relaxed side drape matching the character silhouette
      leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.x,
        THREE.MathUtils.lerp(0.04 + breath * 0.015, -0.66, deskFactor),
        0.1
      );
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.z,
        THREE.MathUtils.lerp(0.12, -0.14 + typeSweepL, deskFactor),
        0.1
      );
    }

    if (leftForearmRef.current && rightForearmRef.current) {
      rightForearmRef.current.rotation.x = THREE.MathUtils.lerp(
        rightForearmRef.current.rotation.x,
        THREE.MathUtils.lerp(-0.14, -0.82 + typePulseR, deskFactor),
        0.18
      );
      rightForearmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightForearmRef.current.rotation.z,
        THREE.MathUtils.lerp(0.03, 0, deskFactor),
        0.12
      );

      leftForearmRef.current.rotation.x = THREE.MathUtils.lerp(
        leftForearmRef.current.rotation.x,
        THREE.MathUtils.lerp(-0.18, -0.82 + typePulseL, deskFactor),
        0.18
      );
      leftForearmRef.current.rotation.z = THREE.MathUtils.lerp(
        leftForearmRef.current.rotation.z,
        THREE.MathUtils.lerp(-0.1, 0, deskFactor),
        0.12
      );
    }

    // 7. Seated legs pitch into ergonomic chair
    if (leftLegRef.current && rightLegRef.current) {
      const legPitch = THREE.MathUtils.lerp(0, -1.36, deskFactor);
      leftLegRef.current.rotation.x = THREE.MathUtils.lerp(
        leftLegRef.current.rotation.x,
        legPitch,
        0.1
      );
      rightLegRef.current.rotation.x = THREE.MathUtils.lerp(
        rightLegRef.current.rotation.x,
        legPitch,
        0.1
      );
    }
  });

  // Cohesive Pixar/Clay Hand seamlessly connected to the wrist (zero wrist gap, soft rounded mitten-sculpted fingers!)
  const renderStylizedHand = (side: "left" | "right") => {
    const inwardSign = side === "right" ? 1 : -1;
    // Slight inward turn so palms naturally face the thighs when standing & keyboard when typing
    const palmYaw = side === "right" ? 0.35 : -0.35;
    const fingerSpecs = [
      { x: -0.022, len: 0.026, y: -0.036 },
      { x: -0.0075, len: 0.031, y: -0.039 },
      { x: 0.0075, len: 0.029, y: -0.038 },
      { x: 0.021, len: 0.023, y: -0.034 },
    ];
    return (
      <group position={[0, -0.252, 0.002]} rotation={[0.08, palmYaw, 0]}>
        {/* Continuous wrist joint blending forearm smoothly into palm (zero gap!) */}
        <mesh position={[0, 0.004, 0]} material={mats.skin} scale={[0.92, 0.85, 0.72]}>
          <sphereGeometry args={[0.042, 18, 16]} />
        </mesh>
        {/* Smooth sculpted clay palm */}
        <RoundedBox
          args={[0.066, 0.064, 0.034]}
          radius={0.016}
          smoothness={5}
          position={[0, -0.024, 0.003]}
          material={mats.skin}
          castShadow
        />
        {/* Soft unified knuckle cushion so fingers flow organically out of the palm */}
        <mesh
          position={[0, -0.046, 0.005]}
          material={mats.skin}
          scale={[1.18, 0.56, 0.64]}
        >
          <sphereGeometry args={[0.028, 16, 14]} />
        </mesh>
        {/* Cohesive plump Pixar fingers nestled tightly together */}
        {fingerSpecs.map((f, idx) => (
          <mesh
            key={idx}
            position={[f.x, f.y - 0.024, 0.01]}
            rotation={[0.26, 0, 0]}
            material={mats.skin}
          >
            <capsuleGeometry args={[0.0102, f.len, 8, 12]} />
          </mesh>
        ))}
        {/* Organic thumb emerging smoothly from the inner side of the palm */}
        <mesh
          position={[inwardSign * 0.031, -0.022, 0.012]}
          rotation={[0.22, 0, -inwardSign * 0.42]}
          material={mats.skin}
        >
          <capsuleGeometry args={[0.012, 0.028, 8, 12]} />
        </mesh>
      </group>
    );
  };

  // Detailed White/Black Court Sneaker matching tripo-multiview (black outsole, off-white midsole, dark side panel & black laces)
  const renderCourtSneaker = (side: "left" | "right") => {
    const outerSign = side === "right" ? -1 : 1;
    return (
      <group position={[0, -0.455, 0.072]}>
        <RoundedBox
          args={[0.152, 0.014, 0.292]}
          radius={0.006}
          smoothness={3}
          position={[0, -0.048, 0.01]}
          material={mats.shoeBlack}
          castShadow
        />
        <RoundedBox
          args={[0.15, 0.032, 0.288]}
          radius={0.012}
          smoothness={4}
          position={[0, -0.026, 0.01]}
          material={mats.shoeMidsole}
          castShadow
        />
        <RoundedBox
          args={[0.14, 0.076, 0.268]}
          radius={0.032}
          smoothness={5}
          position={[0, 0.01, 0.004]}
          material={mats.shoeWhite}
          castShadow
        />
        <mesh
          position={[0, 0.001, 0.108]}
          scale={[1.04, 0.6, 0.9]}
          material={mats.shoeWhite}
        >
          <sphereGeometry args={[0.065, 18, 14]} />
        </mesh>
        <mesh
          position={[0, 0.046, -0.062]}
          rotation={[0.15, 0, 0]}
          material={mats.shoeWhite}
        >
          <cylinderGeometry args={[0.06, 0.068, 0.062, 18]} />
        </mesh>
        <RoundedBox
          args={[0.114, 0.044, 0.03]}
          radius={0.01}
          smoothness={3}
          position={[0, 0.046, -0.118]}
          material={mats.shoeBlack}
        />
        <RoundedBox
          args={[0.016, 0.042, 0.118]}
          radius={0.006}
          smoothness={3}
          position={[outerSign * 0.068, 0.018, -0.028]}
          rotation={[0.14, 0, 0]}
          material={mats.shoeBlack}
        />
        <RoundedBox
          args={[0.056, 0.014, 0.04]}
          radius={0.005}
          smoothness={2}
          position={[0, 0.04, 0.058]}
          rotation={[0.42, 0, 0]}
          material={mats.shoeBlack}
        />
        {[-0.018, 0.002, 0.022, 0.042].map((lz, i) => (
          <mesh
            key={i}
            position={[0, 0.052 - i * 0.0045, lz]}
            rotation={[0, 0, Math.PI / 2]}
            material={mats.shoeBlack}
          >
            <capsuleGeometry args={[0.0045, 0.044, 4, 8]} />
          </mesh>
        ))}
      </group>
    );
  };

  return (
    <group ref={rootRef} position={[0, 0, 0]}>
      {/* ==================== UPPER BODY GROUP (BREATHING & SUBTLE CURSOR LEAN) ==================== */}
      <group ref={upperBodyRef}>
        {/* ==================== SEAMLESS SCULPTED PIXAR HEAD GROUP ==================== */}
        <group ref={headGroupRef} position={[0, 1.485, 0]} scale={0.86}>
          {/* Continuous high-res sculpted head (integrated nose, smile lips, orbits & 2K facial/fade texture!) */}
          <mesh geometry={geos.head} material={mats.headSkin} castShadow receiveShadow />

          {/* Charismatic Pixar Ears below the high skin fade */}
          <mesh
            geometry={geos.ear}
            material={mats.earSkin}
            position={[-0.26, -0.016, -0.014]}
            rotation={[0.04, -0.32, 0.1]}
            castShadow
          />
          <mesh
            geometry={geos.ear}
            material={mats.earSkin}
            position={[0.26, -0.016, -0.014]}
            rotation={[0.04, 0.32, -0.1]}
            scale={[-1, 1, 1]}
            castShadow
          />

          {/* ==================== UNIFIED CLAY-SCULPTED HAIR CROWN + SOFT FRINGE LOCKS ==================== */}
          <mesh geometry={geos.hairCrown} material={mats.hair} castShadow receiveShadow />
          {geos.fringeLocks.map((lockGeo, idx) => (
            <mesh key={idx} geometry={lockGeo} material={mats.hair} castShadow receiveShadow />
          ))}

          {/* ==================== SEAMLESS EXPRESSIVE PIXAR EYES ==================== */}
          {/* Character's Right Eye (-X) */}
          <group position={[-0.088, 0.014, 0.214]}>
            <group ref={rightEyeGroupRef}>
              <mesh geometry={geos.eyeball} material={mats.eyeball} />
            </group>
            {/* Tight, shadow-free upper eyelid for clean Ref-1 blinks */}
            <group ref={rightUpperLidRef} rotation={[-0.82, 0, 0.05]}>
              <mesh material={mats.skin}>
                <sphereGeometry args={[0.0522, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.51]} />
              </mesh>
              <mesh
                position={[0, 0.001, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                material={mats.eyelash}
              >
                <torusGeometry args={[0.0523, 0.004, 8, 24, Math.PI]} />
              </mesh>
            </group>
            {/* Soft close-fitting lower lid */}
            <mesh rotation={[0.3, 0, 0]} material={mats.skin}>
              <sphereGeometry
                args={[0.0518, 20, 10, 0, Math.PI * 2, Math.PI * 0.64, Math.PI * 0.36]}
              />
            </mesh>
          </group>

          {/* Character's Left Eye (+X) */}
          <group position={[0.088, 0.014, 0.214]}>
            <group ref={leftEyeGroupRef}>
              <mesh geometry={geos.eyeball} material={mats.eyeball} />
            </group>
            <group ref={leftUpperLidRef} rotation={[-0.82, 0, -0.05]}>
              <mesh material={mats.skin}>
                <sphereGeometry args={[0.0522, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.51]} />
              </mesh>
              <mesh
                position={[0, 0.001, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                material={mats.eyelash}
              >
                <torusGeometry args={[0.0523, 0.004, 8, 24, Math.PI]} />
              </mesh>
            </group>
            <mesh rotation={[0.3, 0, 0]} material={mats.skin}>
              <sphereGeometry
                args={[0.0518, 20, 10, 0, Math.PI * 2, Math.PI * 0.64, Math.PI * 0.36]}
              />
            </mesh>
          </group>

          {/* Sculpted Arched Pixar Eyebrows */}
          <mesh geometry={geos.rightBrow} material={mats.brow} />
          <mesh geometry={geos.leftBrow} material={mats.brow} />
        </group>

        {/* ==================== BALANCED NECK ==================== */}
        <mesh position={[0, 1.23, -0.008]} material={mats.skin} castShadow>
          <cylinderGeometry args={[0.072, 0.088, 0.2, 24]} />
        </mesh>
        <mesh position={[0, 1.15, -0.01]} scale={[1.28, 0.52, 0.8]} material={mats.skin}>
          <sphereGeometry args={[0.102, 20, 16]} />
        </mesh>

        {/* ==================== CLEAN MATTE-BLACK T-SHIRT TORSO (matches tripo-multiview) ==================== */}
        <group position={[0, 0.85, 0]}>
          <mesh geometry={geos.torso} material={mats.shirt} castShadow receiveShadow />

          {/* Clean Fitted Crew-Neck Collar */}
          <mesh
            position={[0, 0.34, 0.004]}
            rotation={[Math.PI / 2 + 0.06, 0, 0]}
            scale={[1.0, 0.9, 1]}
            material={mats.collar}
          >
            <torusGeometry args={[0.106, 0.019, 14, 32]} />
          </mesh>
        </group>

        {/* ==================== RIGHT ARM (-X) + MATTE-BLACK SMARTWATCH (SCREEN OFF) ==================== */}
        <group ref={rightArmRef} position={[-0.315, 1.095, 0]}>
          <mesh position={[0, -0.078, 0]} material={mats.shirt} castShadow>
            <cylinderGeometry args={[0.082, 0.092, 0.22, 22]} />
          </mesh>
          <mesh position={[0, 0.022, 0]} material={mats.shirt} castShadow>
            <sphereGeometry args={[0.084, 20, 18]} />
          </mesh>
          <mesh position={[0, -0.205, 0]} material={mats.skin} castShadow>
            <capsuleGeometry args={[0.056, 0.155, 12, 18]} />
          </mesh>
          <group ref={rightForearmRef} position={[0, -0.28, 0]}>
            <mesh position={[0, -0.13, 0]} material={mats.skin} castShadow>
              <cylinderGeometry args={[0.054, 0.043, 0.25, 20]} />
            </mesh>
            <mesh position={[0, 0, 0]} material={mats.skin}>
              <sphereGeometry args={[0.054, 16, 14]} />
            </mesh>

            {/* Matte-Black Square Smartwatch on RIGHT wrist (Screen OFF — zero glowing light!) */}
            <group position={[0, -0.225, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.watchBand}>
                <torusGeometry args={[0.047, 0.01, 10, 24]} />
              </mesh>
              <RoundedBox
                args={[0.056, 0.068, 0.021]}
                radius={0.009}
                smoothness={4}
                position={[0, 0, 0.049]}
                material={mats.watchCase}
                castShadow
              />
              <mesh
                position={[0.031, 0.01, 0.049]}
                rotation={[0, 0, Math.PI / 2]}
                material={mats.watchCase}
              >
                <cylinderGeometry args={[0.0055, 0.0055, 0.007, 12]} />
              </mesh>
              <RoundedBox
                args={[0.046, 0.058, 0.004]}
                radius={0.005}
                smoothness={3}
                position={[0, 0, 0.06]}
                material={mats.watchGlassOff}
              />
            </group>

            {renderStylizedHand("right")}
          </group>
        </group>

        {/* ==================== LEFT ARM (+X) ==================== */}
        <group ref={leftArmRef} position={[0.315, 1.095, 0]}>
          <mesh position={[0, -0.078, 0]} material={mats.shirt} castShadow>
            <cylinderGeometry args={[0.082, 0.092, 0.22, 22]} />
          </mesh>
          <mesh position={[0, 0.022, 0]} material={mats.shirt} castShadow>
            <sphereGeometry args={[0.084, 20, 18]} />
          </mesh>
          <mesh position={[0, -0.205, 0]} material={mats.skin} castShadow>
            <capsuleGeometry args={[0.056, 0.155, 12, 18]} />
          </mesh>
          <group ref={leftForearmRef} position={[0, -0.28, 0]}>
            <mesh position={[0, -0.13, 0]} material={mats.skin} castShadow>
              <cylinderGeometry args={[0.054, 0.043, 0.25, 20]} />
            </mesh>
            <mesh position={[0, 0, 0]} material={mats.skin}>
              <sphereGeometry args={[0.054, 16, 14]} />
            </mesh>

            {renderStylizedHand("left")}
          </group>
        </group>
      </group>

      {/* ==================== HIPS, LIGHT-WASH STRAIGHT BLUE JEANS & COURT SNEAKERS ==================== */}
      <mesh position={[0, 0.5, 0]} material={mats.jeans} scale={[1.02, 0.72, 0.72]} castShadow>
        <sphereGeometry args={[0.228, 22, 20]} />
      </mesh>

      {/* Right Leg (-X) */}
      <group ref={rightLegRef} position={[-0.124, 0.44, 0]}>
        <mesh position={[0, -0.25, 0]} material={mats.jeans} castShadow receiveShadow>
          <capsuleGeometry args={[0.096, 0.43, 12, 18]} />
        </mesh>
        <group position={[0, -0.5, 0.05]} rotation={[1.24, 0, 0]}>
          <mesh position={[0, -0.21, 0]} material={mats.jeans} castShadow>
            <cylinderGeometry args={[0.092, 0.084, 0.45, 18]} />
          </mesh>
          {renderCourtSneaker("right")}
        </group>
      </group>

      {/* Left Leg (+X) */}
      <group ref={leftLegRef} position={[0.124, 0.44, 0]}>
        <mesh position={[0, -0.25, 0]} material={mats.jeans} castShadow receiveShadow>
          <capsuleGeometry args={[0.096, 0.43, 12, 18]} />
        </mesh>
        <group position={[0, -0.5, 0.05]} rotation={[1.24, 0, 0]}>
          <mesh position={[0, -0.21, 0]} material={mats.jeans} castShadow>
            <cylinderGeometry args={[0.092, 0.084, 0.45, 18]} />
          </mesh>
          {renderCourtSneaker("left")}
        </group>
      </group>
    </group>
  );
}
