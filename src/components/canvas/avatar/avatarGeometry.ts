import * as THREE from "three";

const gauss = (dx: number, dy: number, dz: number, sx: number, sy: number, sz: number) =>
  Math.exp(-(dx * dx) / (2 * sx * sx) - (dy * dy) / (2 * sy * sy) - (dz * dz) / (2 * sz * sz));

/**
 * High-resolution CONTINUOUS Pixar/Clay sculpted head mesh (128x96 segments):
 * Every major facial feature — nose bridge/tip/nostrils, eye orbits, brow ridge,
 * cheekbones, sculpted upper/lower lips, chin & jaw — is sculpted directly into ONE
 * seamless mesh (zero glued-on spheres or tube "sausages"!).
 * Proportions match references/tripo-multiview (front, left profile, back).
 */
export function createSculptedHeadGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.3, 128, 96);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    // 1. Balanced Pixar head proportions (less elongated/oval, natural width-to-height ratio!)
    let x = v.x * 0.9;
    let y = v.y * 0.985;
    let z = v.z * 0.94;

    // 2. Gentle tapered youthful jawline & compact natural chin (NOT overly long!)
    if (y < 0.025) {
      const lowerT = THREE.MathUtils.clamp((-y + 0.025) / 0.32, 0, 1);
      const smoothLower = lowerT * lowerT * (3 - 2 * lowerT);
      const frontWeight = THREE.MathUtils.clamp((z + 0.08) / 0.36, 0, 1);

      x *= 1 - smoothLower * (0.2 + frontWeight * 0.1);

      // Subtle compact rounded chin (short & clean like tripo_01_front!)
      const chin = gauss(x, y + 0.235, z - 0.16, 0.082, 0.068, 0.12);
      z += chin * 0.02;
      y -= chin * 0.005;
    }

    // 3. Clean vertical temple planes for the crisp high-mid skin fade silhouette
    const templeL = gauss(x - 0.232, y - 0.068, z - 0.03, 0.055, 0.105, 0.12);
    const templeR = gauss(x + 0.232, y - 0.068, z - 0.03, 0.055, 0.105, 0.12);
    x -= templeL * 0.016;
    x += templeR * 0.016;

    // Subtle back occiput curve
    const occiput = gauss(x, y - 0.035, z + 0.25, 0.17, 0.135, 0.12);
    z -= occiput * 0.014;
    const napeTuck = gauss(x, y + 0.195, z + 0.17, 0.14, 0.085, 0.11);
    z += napeTuck * 0.026;

    // 4. Soft almond-shaped recessed eye sockets
    const socketL = gauss(x - 0.088, y - 0.014, z - 0.245, 0.058, 0.042, 0.08);
    const socketR = gauss(x + 0.088, y - 0.014, z - 0.245, 0.058, 0.042, 0.08);
    z -= (socketL + socketR) * 0.032;

    // Soft brow arch above eyes
    const browL = gauss(x - 0.088, y - 0.08, z - 0.242, 0.064, 0.022, 0.058);
    const browR = gauss(x + 0.088, y - 0.08, z - 0.242, 0.064, 0.022, 0.058);
    z += (browL + browR) * 0.011;

    // 5. SEAMLESSLY SCULPTED PIXAR NOSE
    const noseBridge = gauss(x, y + 0.014, z - 0.265, 0.024, 0.04, 0.06);
    const noseTip = gauss(x, y + 0.052, z - 0.268, 0.032, 0.026, 0.065);
    const noseWingL = gauss(x - 0.032, y + 0.062, z - 0.262, 0.018, 0.014, 0.045);
    const noseWingR = gauss(x + 0.032, y + 0.062, z - 0.262, 0.018, 0.014, 0.045);
    const noseUnderCut = gauss(x, y + 0.082, z - 0.265, 0.034, 0.012, 0.05);

    z += noseBridge * 0.026 + noseTip * 0.052 + (noseWingL + noseWingR) * 0.02;
    y -= noseTip * 0.006;
    z -= noseUnderCut * 0.01;

    // 6. Soft youthful Pixar cheekbones
    const cheekL = gauss(x - 0.126, y + 0.058, z - 0.205, 0.068, 0.046, 0.075);
    const cheekR = gauss(x + 0.126, y + 0.058, z - 0.205, 0.068, 0.046, 0.075);
    z += (cheekL + cheekR) * 0.014;

    // 7. SEAMLESSLY SCULPTED LIPS & SMILE CONTOUR (compact proportion above shorter chin)
    const muzzle = gauss(x, y + 0.124, z - 0.238, 0.076, 0.042, 0.075);
    const upperLip = gauss(x, y + 0.118, z - 0.255, 0.046, 0.01, 0.045);
    const lipPart = gauss(x, y + 0.128, z - 0.255, 0.048, 0.006, 0.045);
    const lowerLip = gauss(x, y + 0.14, z - 0.252, 0.042, 0.011, 0.045);
    const labioFold = gauss(x, y + 0.172, z - 0.236, 0.048, 0.016, 0.05);

    z += muzzle * 0.012 + upperLip * 0.011 + lowerLip * 0.013 - lipPart * 0.008 - labioFold * 0.012;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a smooth CONTINUOUS Pixar clay hair crown mesh (matches tripo_01_front,
 * tripo_02_left, tripo_03_back & referencia 1.mp4 clean sculpted hair look!):
 * - High-resolution unified mesh sitting cleanly ABOVE the high-mid skin fade
 * - Soft overlapping wave ridges sculpted mathematically into the surface (NO messy loose tubes!)
 * - Choppy irregular short crop fringe border high on the forehead
 */
export function createSculptedHairCrownGeometry(): THREE.BufferGeometry {
  // Partial dome covering the top & upper crown (stops cleanly at the high-mid fade boundary!)
  const geo = new THREE.SphereGeometry(0.304, 112, 64, 0, Math.PI * 2, 0, Math.PI * 0.42);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    // Spherical angles on base sphere:
    // phi = 0 at top (+Y), increases downward; theta = atan2(x, z): 0 = Front (+Z), PI = Back (-Z)
    const r = Math.max(0.0001, v.length());
    const phi = Math.acos(THREE.MathUtils.clamp(v.y / r, -1, 1)); // 0..0.42*PI
    const theta = Math.atan2(v.x, v.z); // -PI..PI (0 is front!)
    const absTheta = Math.abs(theta);

    // Match less-oval head width/height closely
    let x = v.x * 0.912;
    let y = v.y * 0.995;
    let z = v.z * 0.955;

    // Shape the lower rim of the hair crown to match the exact haircut boundary in tripo-multiview:
    const frontMask = Math.exp(-Math.pow(absTheta / 0.68, 2));
    const sideMask = Math.exp(-Math.pow((absTheta - 1.48) / 0.52, 2));
    const backMask = Math.exp(-Math.pow((Math.PI - absTheta) / 0.85, 2));

    // Irregular Pixar choppy fringe scallops across the front hairline
    const fringeScallop =
      frontMask *
      (0.02 * Math.sin(theta * 9.5 + 0.4) +
        0.012 * Math.cos(theta * 15.0 - 0.8) +
        0.007 * Math.sin(theta * 5.0));

    // Target edge height modulation along perimeter
    const rimT = THREE.MathUtils.smoothstep(phi, Math.PI * 0.16, Math.PI * 0.42);
    y += rimT * (sideMask * 0.044 - backMask * 0.028 - frontMask * 0.01 + fringeScallop);

    // Compact youthful Pixar top volume (avoids overly tall egg head!)
    const topBoost = THREE.MathUtils.smoothstep(Math.PI * 0.36 - phi, 0, Math.PI * 0.36);
    y += topBoost * 0.04;
    z += frontMask * topBoost * 0.024;
    const crownShoulder = gauss(Math.abs(x) - 0.155, y - 0.275, z, 0.085, 0.065, 0.16);
    y += crownShoulder * 0.02;
    x += Math.sign(x) * crownShoulder * 0.014;

    // Sculpted Pixar clay wave clumps directly on the continuous surface!
    // Directional flowing waves sweeping organically across the top & down the crown
    const waveCoord1 = x * 24.0 + z * 16.0 + Math.sin(z * 14.0) * 1.4;
    const waveCoord2 = x * 17.0 - z * 22.0 + Math.cos(x * 16.0) * 1.2;
    const waveCoord3 = theta * 7.0 + phi * 10.0;

    const clump1 = Math.pow(0.5 + 0.5 * Math.sin(waveCoord1), 1.6);
    const clump2 = Math.pow(0.5 + 0.5 * Math.cos(waveCoord2), 1.8);
    const clump3 = 0.5 + 0.5 * Math.sin(waveCoord3);

    // Fade sculpt intensity smoothly near bottom rim so hair sits cleanly onto the scalp
    const sculptMask =
      THREE.MathUtils.smoothstep(phi, 0.04, 0.22) *
      (1 - THREE.MathUtils.smoothstep(phi, Math.PI * 0.33, Math.PI * 0.42)) +
      (1 - THREE.MathUtils.smoothstep(phi, 0.0, 0.24)) * 0.85;

    const disp = (clump1 * 0.016 + clump2 * 0.012 + clump3 * 0.007) * sculptMask;

    // Push outward along radial direction
    const outDir = new THREE.Vector3(x, y - 0.03, z).normalize();
    x += outDir.x * disp;
    y += outDir.y * disp;
    z += outDir.z * disp;

    // Clean bevel tuck at the very bottom rim (zero harsh floating shell!)
    const edgeTuck = THREE.MathUtils.smoothstep(phi, Math.PI * 0.36, Math.PI * 0.42);
    x *= 1 - edgeTuck * 0.055;
    z *= 1 - edgeTuck * 0.05;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds 7 soft, broad, sculpted Pixar fringe accent locks tucked seamlessly along the
 * front-top crop rim to give the crisp overlapping bangs silhouette seen in tripo_01_front
 * & tripo_02_left (broad sculpted clay locks, NEVER thin messy tubes!).
 */
export function createFringeAccentLocks(): THREE.BufferGeometry[] {
  const lockSpecs: Array<{
    pts: Array<[number, number, number]>;
    width: number;
    thickness: number;
  }> = [
    // Center-left signature front tuft
    {
      pts: [
        [-0.01, 0.322, 0.138],
        [0.015, 0.286, 0.23],
        [0.042, 0.222, 0.268],
        [0.058, 0.18, 0.266],
      ],
      width: 0.046,
      thickness: 0.021,
    },
    // Center-right sweeping tuft
    {
      pts: [
        [-0.068, 0.318, 0.132],
        [-0.058, 0.28, 0.226],
        [-0.04, 0.22, 0.266],
        [-0.018, 0.178, 0.266],
      ],
      width: 0.048,
      thickness: 0.021,
    },
    // Right mid-forehead tuft
    {
      pts: [
        [-0.132, 0.304, 0.118],
        [-0.13, 0.268, 0.208],
        [-0.115, 0.215, 0.242],
        [-0.094, 0.176, 0.244],
      ],
      width: 0.042,
      thickness: 0.019,
    },
    // Left mid-forehead tuft
    {
      pts: [
        [0.078, 0.308, 0.122],
        [0.102, 0.272, 0.21],
        [0.118, 0.22, 0.242],
        [0.132, 0.182, 0.238],
      ],
      width: 0.042,
      thickness: 0.019,
    },
    // Right temple corner tuft
    {
      pts: [
        [-0.176, 0.282, 0.088],
        [-0.184, 0.252, 0.166],
        [-0.176, 0.205, 0.198],
      ],
      width: 0.036,
      thickness: 0.016,
    },
    // Left temple corner tuft
    {
      pts: [
        [0.166, 0.284, 0.088],
        [0.18, 0.254, 0.166],
        [0.178, 0.206, 0.196],
      ],
      width: 0.036,
      thickness: 0.016,
    },
    // Soft top crest wave accent
    {
      pts: [
        [-0.095, 0.312, -0.02],
        [-0.02, 0.344, 0.055],
        [0.07, 0.34, 0.105],
        [0.132, 0.304, 0.112],
      ],
      width: 0.052,
      thickness: 0.022,
    },
  ];

  const skullCenter = new THREE.Vector3(0, 0.04, -0.01);

  return lockSpecs.map(({ pts, width, thickness }) => {
    const curve = new THREE.CatmullRomCurve3(
      pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
      false,
      "centripetal",
      0.5
    );
    const tubularSegs = 16;
    const radialSegs = 10;
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    const pt = new THREE.Vector3();
    const tangent = new THREE.Vector3();
    const radialOut = new THREE.Vector3();
    const sideAxis = new THREE.Vector3();
    const upAxis = new THREE.Vector3();

    for (let i = 0; i <= tubularSegs; i++) {
      const t = i / tubularSegs;
      curve.getPointAt(t, pt);
      curve.getTangentAt(t, tangent).normalize();

      radialOut.copy(pt).sub(skullCenter).normalize();
      sideAxis.crossVectors(tangent, radialOut);
      if (sideAxis.lengthSq() < 0.0001) sideAxis.set(1, 0, 0);
      else sideAxis.normalize();
      upAxis.crossVectors(sideAxis, tangent).normalize();

      let profile: number;
      if (t < 0.2) profile = 0.4 + 0.6 * Math.sin((t / 0.2) * (Math.PI / 2));
      else if (t < 0.65) profile = 1.0 - 0.1 * ((t - 0.2) / 0.45);
      else profile = Math.max(0.04, 0.9 * Math.pow(1 - (t - 0.65) / 0.35, 1.45));

      const rx = width * profile;
      const ry = thickness * profile;

      for (let j = 0; j <= radialSegs; j++) {
        const ang = (j / radialSegs) * Math.PI * 2;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const vx = pt.x + sideAxis.x * (c * rx) + upAxis.x * (s * ry);
        const vy = pt.y + sideAxis.y * (c * rx) + upAxis.y * (s * ry);
        const vz = pt.z + sideAxis.z * (c * rx) + upAxis.z * (s * ry);
        positions.push(vx, vy, vz);
        uvs.push(t, j / radialSegs);
      }
    }

    const ring = radialSegs + 1;
    for (let i = 0; i < tubularSegs; i++) {
      for (let j = 0; j < radialSegs; j++) {
        const a = i * ring + j;
        const b = (i + 1) * ring + j;
        const c = (i + 1) * ring + (j + 1);
        const d = i * ring + (j + 1);
        indices.push(a, b, d, b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  });
}

/**
 * Single seamless Pixar eyeball sphere with front-projected planar UVs on the +Z hemisphere
 * so the iris, pupil & studio catchlights render with ZERO seam, ZERO step, and continuous glossy cornea!
 */
export function createSeamlessEyeballGeometry(radius = 0.052): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(radius, 36, 28);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    if (z >= 0) {
      // Front hemisphere maps cleanly to center (0.5, 0.5) of the eye texture
      const u = 0.5 + (x / (radius * 2)) * 0.96;
      const v = 0.5 + (y / (radius * 2)) * 0.96;
      uv.setXY(i, THREE.MathUtils.clamp(u, 0.02, 0.98), THREE.MathUtils.clamp(v, 0.02, 0.98));
    } else {
      // Back hemisphere stays safely in sclera white edge
      uv.setXY(i, 0.02, 0.02);
    }
  }
  uv.needsUpdate = true;
  return geo;
}

/**
 * Raycaster surface-snapper for placing eyebrows smoothly onto the sculpted brow ridge.
 */
export function createHeadSurfaceSnapper(headGeo: THREE.BufferGeometry) {
  const tempMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  const tempMesh = new THREE.Mesh(headGeo, tempMat);
  tempMesh.updateMatrixWorld(true);

  const raycaster = new THREE.Raycaster();
  const origin = new THREE.Vector3();
  const dir = new THREE.Vector3(0, 0, -1);

  const snapFront = (x: number, y: number, offset = 0.002): [number, number, number] => {
    origin.set(x, y, 1.0);
    raycaster.set(origin, dir);
    const hits = raycaster.intersectObject(tempMesh, false);
    if (hits.length > 0) {
      const p = hits[0].point;
      return [p.x, p.y, p.z + offset];
    }
    return [x, y, 0.25 + offset];
  };

  const dispose = () => tempMat.dispose();
  return { snapFront, dispose };
}

/**
 * Smooth tapered 3D tube along a curve (used cleanly for expressive sculpted eyebrows).
 */
export function createTaperedTubeGeometry(
  controlPoints: Array<[number, number, number]>,
  radiusAt: (t: number) => number,
  flatZ = 0.5,
  tubularSegments = 16,
  radialSegments = 8
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(
    controlPoints.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    false,
    "centripetal",
    0.5
  );

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const tangent = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const binormal = new THREE.Vector3();
  const upRef = new THREE.Vector3(0, 0, 1);
  const pt = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    curve.getPointAt(t, pt);
    curve.getTangentAt(t, tangent).normalize();

    binormal.crossVectors(tangent, upRef);
    if (binormal.lengthSq() < 0.0001) binormal.set(0, 1, 0);
    else binormal.normalize();
    normal.crossVectors(binormal, tangent).normalize();

    const r = Math.max(0.0008, radiusAt(t));
    for (let j = 0; j <= radialSegments; j++) {
      const theta = (j / radialSegments) * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      positions.push(
        pt.x + binormal.x * (cosT * r) + normal.x * (sinT * r * flatZ),
        pt.y + binormal.y * (cosT * r) + normal.y * (sinT * r * flatZ),
        pt.z + binormal.z * (cosT * r) + normal.z * (sinT * r * flatZ)
      );
      uvs.push(t, j / radialSegsSafe(radialSegments));
    }
  }

  const ringSize = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * ringSize + j;
      const b = (i + 1) * ringSize + j;
      const c = (i + 1) * ringSize + (j + 1);
      const d = i * ringSize + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function radialSegsSafe(n: number) {
  return Math.max(1, n);
}

/**
 * Slim, youthful athletic matte-black t-shirt torso matching tripo_01_front,
 * tripo_02_left & tripo_03_back (clean rounded shoulder transitions, natural hem drape).
 */
export function createSculptedTorsoGeometry(): THREE.BufferGeometry {
  const profile = [
    new THREE.Vector2(0.01, -0.34),
    new THREE.Vector2(0.214, -0.335),
    new THREE.Vector2(0.23, -0.27),
    new THREE.Vector2(0.22, -0.12),
    new THREE.Vector2(0.232, 0.04),
    new THREE.Vector2(0.256, 0.19),
    new THREE.Vector2(0.268, 0.278),
    new THREE.Vector2(0.216, 0.338),
    new THREE.Vector2(0.122, 0.354),
    new THREE.Vector2(0.092, 0.34),
  ];

  const geo = new THREE.LatheGeometry(profile, 44);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const shoulderBoost = THREE.MathUtils.smoothstep(y, 0.06, 0.32);
    const sx = x * (1.04 + shoulderBoost * 0.12);
    const sz = z * (0.68 - shoulderBoost * 0.04);
    pos.setXYZ(i, sx, y, sz);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Smooth Pixar-stylized ear with soft helix & inner concha concavity (matches tripo-multiview).
 */
export function createSculptedEarGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.07, 26, 20);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const lobeT = THREE.MathUtils.clamp(-v.y / 0.07, 0, 1);
    let x = v.x * 0.45;
    const y = v.y * 1.16;
    let z = v.z * (0.78 - lobeT * 0.16);

    const bowl = gauss(v.x, v.y + 0.005, v.z - 0.025, 0.04, 0.036, 0.04);
    z -= bowl * 0.016;
    x -= bowl * 0.006;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}
