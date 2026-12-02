import * as THREE from "three";

/**
 * Generates a high-resolution (2048x1024) Pixar/Clay facial albedo + subtle bump map
 * matching references/tripo-multiview (front, left profile, back) pixel-accurately:
 * - Warm fair Pixar skin with rosy cheek/nose subsurface warmth & soft orbital shading
 * - Crisp barber-grade High-Mid Skin Fade on temples, sides & nape
 * - Clean painted + micro-bumped split thin mustache, friendly smile lips, soul patch
 *   & crescent chin goatee (ZERO floating tube artifacts!)
 */
export function createHeadSkinTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const w = 2048;
  const h = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const bCanvas = document.createElement("canvas");
  bCanvas.width = w;
  bCanvas.height = h;
  const bCtx = bCanvas.getContext("2d");

  if (ctx && bCtx) {
    // Neutral mid-gray bump base
    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, w, h);

    // Warm fair Pixar skin base (matches tripo_01_front.png closely)
    ctx.fillStyle = "#ecc2a6";
    ctx.fillRect(0, 0, w, h);

    // Gentle vertical tonal graduation (bright forehead, warm sculpted jawline)
    const skinGrad = ctx.createLinearGradient(0, 0, 0, h);
    skinGrad.addColorStop(0, "rgba(252, 228, 210, 0.24)");
    skinGrad.addColorStop(0.52, "rgba(236, 194, 166, 0)");
    skinGrad.addColorStop(0.84, "rgba(212, 158, 130, 0.2)");
    skinGrad.addColorStop(1, "rgba(182, 128, 102, 0.3)");
    ctx.fillStyle = skinGrad;
    ctx.fillRect(0, 0, w, h);

    // Three.js SphereGeometry front face (+Z) is at u = 0.25 -> cx = w * 0.25 = 512
    const cx = w * 0.25;

    const drawRadial = (
      targetCtx: CanvasRenderingContext2D,
      px: number,
      py: number,
      rx: number,
      ry: number,
      innerColor: string,
      outerColor: string
    ) => {
      targetCtx.save();
      targetCtx.translate(px, py);
      targetCtx.scale(1, ry / rx);
      const grad = targetCtx.createRadialGradient(0, 0, 0, 0, 0, rx);
      grad.addColorStop(0, innerColor);
      grad.addColorStop(1, outerColor);
      targetCtx.fillStyle = grad;
      targetCtx.beginPath();
      targetCtx.arc(0, 0, rx, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();
    };

    // 1. Warm Pixar subsurface blush on cheeks & nose tip
    drawRadial(ctx, cx - 122, h * 0.562, 86, 56, "rgba(224, 128, 104, 0.28)", "rgba(224, 128, 104, 0)");
    drawRadial(ctx, cx + 122, h * 0.562, 86, 56, "rgba(224, 128, 104, 0.28)", "rgba(224, 128, 104, 0)");
    drawRadial(ctx, cx, h * 0.556, 50, 38, "rgba(222, 124, 98, 0.3)", "rgba(222, 124, 98, 0)");

    // 2. Soft orbital eye socket shading & upper eyelid crease (matches tripo_01_front!)
    drawRadial(ctx, cx - 108, h * 0.482, 74, 48, "rgba(164, 108, 86, 0.22)", "rgba(164, 108, 86, 0)");
    drawRadial(ctx, cx + 108, h * 0.482, 74, 48, "rgba(164, 108, 86, 0.22)", "rgba(164, 108, 86, 0)");

    // Subtle upper eyelid crease lines above eyes
    ctx.strokeStyle = "rgba(148, 94, 74, 0.34)";
    ctx.lineWidth = 4.5;
    ctx.lineCap = "round";
    for (const sign of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + sign * 62, h * 0.458);
      ctx.quadraticCurveTo(cx + sign * 112, h * 0.436, cx + sign * 156, h * 0.464);
      ctx.stroke();
    }

    // 3. Soft nose underside shadow & subtle sculpted nostrils (matches tripo_01_front!)
    drawRadial(ctx, cx, h * 0.576, 42, 14, "rgba(154, 100, 80, 0.22)", "rgba(154, 100, 80, 0)");
    drawRadial(ctx, cx - 22, h * 0.574, 13, 8, "rgba(110, 66, 52, 0.36)", "rgba(110, 66, 52, 0)");
    drawRadial(ctx, cx + 22, h * 0.574, 13, 8, "rgba(110, 66, 52, 0.36)", "rgba(110, 66, 52, 0)");

    // 4. Sculpted Pixar Lips & Gentle Confident Smile (mapped directly to sculpted lip relief!)
    // Upper lip subtle rosy tint
    drawRadial(ctx, cx, h * 0.629, 64, 15, "rgba(196, 122, 106, 0.55)", "rgba(196, 122, 106, 0)");
    // Lower lip plump warm rosy tint + subtle highlight
    drawRadial(ctx, cx, h * 0.651, 56, 17, "rgba(204, 130, 114, 0.52)", "rgba(204, 130, 114, 0)");
    drawRadial(ctx, cx, h * 0.652, 30, 7, "rgba(246, 204, 190, 0.28)", "rgba(246, 204, 190, 0)");
    // Soft shadow under lower lip
    drawRadial(ctx, cx, h * 0.668, 42, 9, "rgba(148, 96, 78, 0.26)", "rgba(148, 96, 78, 0)");

    // Clean friendly Pixar smile crease (slightly upturned corners like tripo_01_front!)
    ctx.strokeStyle = "rgba(112, 62, 52, 0.72)";
    ctx.lineWidth = 4.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx - 66, h * 0.634);
    ctx.quadraticCurveTo(cx, h * 0.646, cx + 66, h * 0.634);
    ctx.stroke();

    // Subtle smile corner dimples
    drawRadial(ctx, cx - 68, h * 0.634, 12, 10, "rgba(142, 86, 70, 0.22)", "rgba(142, 86, 70, 0)");
    drawRadial(ctx, cx + 68, h * 0.634, 12, 10, "rgba(142, 86, 70, 0.22)", "rgba(142, 86, 70, 0)");

    // 5. SIGNATURE THIN SPLIT MUSTACHE (matches tripo_01_front.png cleanly without tube bulk!)
    const drawHairStroke = (
      drawFn: (target: CanvasRenderingContext2D, isBump: boolean) => void
    ) => {
      drawFn(ctx, false);
      drawFn(bCtx, true);
    };

    drawHairStroke((target, isBump) => {
      target.save();
      target.lineCap = "round";
      target.lineJoin = "round";
      for (const sign of [-1, 1]) {
        // Soft base shadow for seamless skin blend
        target.strokeStyle = isBump ? "rgba(165, 165, 165, 0.55)" : "rgba(48, 30, 20, 0.35)";
        target.lineWidth = 17;
        target.beginPath();
        target.moveTo(cx + sign * 10, h * 0.607);
        target.quadraticCurveTo(cx + sign * 48, h * 0.603, cx + sign * 86, h * 0.625);
        target.stroke();

        // Crisp dark-chestnut mustache core
        target.strokeStyle = isBump ? "rgba(210, 210, 210, 0.85)" : "#2f1e15";
        target.lineWidth = 11.5;
        target.beginPath();
        target.moveTo(cx + sign * 11, h * 0.607);
        target.quadraticCurveTo(cx + sign * 48, h * 0.603, cx + sign * 84, h * 0.624);
        target.stroke();

        // Tapered fine outer whisker tail
        target.strokeStyle = isBump ? "rgba(185, 185, 185, 0.7)" : "#3c271b";
        target.lineWidth = 6.5;
        target.beginPath();
        target.moveTo(cx + sign * 70, h * 0.616);
        target.lineTo(cx + sign * 96, h * 0.631);
        target.stroke();
      }
      target.restore();
    });

    // 6. SMALL HORIZONTAL-OVAL SOUL PATCH (aligned to compact lower face)
    drawHairStroke((target, isBump) => {
      target.save();
      target.translate(cx, h * 0.678);
      target.fillStyle = isBump ? "rgba(195, 195, 195, 0.8)" : "#2f1e15";
      target.beginPath();
      target.ellipse(0, 0, 16, 7.5, 0, 0, Math.PI * 2);
      target.fill();
      target.restore();
    });

    // 7. CRISP CRESCENT CHIN GOATEE (hugged neatly to shorter rounded chin!)
    drawHairStroke((target, isBump) => {
      target.save();
      target.lineCap = "round";
      target.strokeStyle = isBump ? "rgba(160, 160, 160, 0.5)" : "rgba(48, 30, 20, 0.34)";
      target.lineWidth = 32;
      target.beginPath();
      target.moveTo(cx - 82, h * 0.728);
      target.quadraticCurveTo(cx, h * 0.778, cx + 82, h * 0.728);
      target.stroke();

      target.strokeStyle = isBump ? "rgba(215, 215, 215, 0.9)" : "#2d1d14";
      target.lineWidth = 22;
      target.beginPath();
      target.moveTo(cx - 76, h * 0.731);
      target.quadraticCurveTo(cx, h * 0.776, cx + 76, h * 0.731);
      target.stroke();

      target.fillStyle = isBump ? "rgba(220, 220, 220, 0.9)" : "#291a12";
      target.beginPath();
      target.ellipse(cx, h * 0.758, 50, 15, 0, 0, Math.PI * 2);
      target.fill();
      target.restore();
    });

    // 8. CRISP BARBER HIGH-MID SKIN FADE ON SIDES & BACK (exact tripo_02_left & tripo_03_back!)
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    const hash = (x: number, y: number) => {
      const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
      return n - Math.floor(n);
    };

    // Warm dark-chestnut hair matching tripo-multiview (#3d291e)
    const hairR = 62;
    const hairG = 41;
    const hairB = 30;

    for (let y = 0; y < h; y++) {
      const v = y / h;
      if (v > 0.68) break; // Nothing below nape fade

      for (let x = 0; x < w; x++) {
        const u = x / w;
        let du = u - 0.25;
        if (du > 0.5) du -= 1;
        if (du < -0.5) du += 1;
        const absAngle = Math.abs(du) * Math.PI * 2; // 0 = front, PI/2 = sides, PI = back

        let hairLineV: number;
        let fadeWidth: number;

        if (absAngle < 0.68) {
          // Open forehead with crisp high hairline & clean temple corner
          const t = absAngle / 0.68;
          hairLineV = 0.252 + t * t * 0.056;
          fadeWidth = 0.02 + t * 0.026;
        } else if (absAngle < 1.88) {
          // Crisp high-mid skin fade above ears (matches tripo_02_left cleanly!)
          const t = (absAngle - 0.68) / (1.88 - 0.68);
          const smoothT = t * t * (3 - 2 * t);
          hairLineV = 0.308 + smoothT * 0.145;
          fadeWidth = 0.125 + smoothT * 0.04;
        } else {
          // Smooth clean back-nape taper fade (matches tripo_03_back!)
          const t = (absAngle - 1.88) / (Math.PI - 1.88);
          const smoothT = t * t * (3 - 2 * t);
          hairLineV = 0.453 + smoothT * 0.155;
          fadeWidth = 0.155;
        }

        if (v < hairLineV) {
          const distFromEdge = hairLineV - v;
          let coverage = Math.min(1, distFromEdge / fadeWidth);
          coverage = coverage * coverage * (3 - 2 * coverage);

          if (coverage > 0.01 && coverage < 0.96) {
            const grain = hash(x * 0.7, y * 1.0);
            const fine = hash(x * 1.7, y * 2.1);
            const stubble = (grain * 0.65 + fine * 0.35 - 0.5) * 0.14;
            coverage = Math.max(0, Math.min(1, coverage + stubble * Math.sin(coverage * Math.PI)));
          }

          const idx = (y * w + x) * 4;
          const fadeWarm = Math.sin(coverage * Math.PI) * 0.16;
          const targetR = hairR + fadeWarm * 30;
          const targetG = hairG + fadeWarm * 24;
          const targetB = hairB + fadeWarm * 18;

          data[idx] = Math.round(data[idx] * (1 - coverage) + targetR * coverage);
          data[idx + 1] = Math.round(data[idx + 1] * (1 - coverage) + targetG * coverage);
          data[idx + 2] = Math.round(data[idx + 2] * (1 - coverage) + targetB * coverage);
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bCanvas);
  bumpMap.anisotropy = 4;
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

/**
 * Generates seamless bright expressive Pixar dark-brown eye texture for the unified eyeball sphere
 * (matches tripo_01_front.png — clean white sclera, large rich espresso-brown iris, crisp catchlights).
 */
export function createPixarEyeTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;

    // Clean warm-white sclera
    const scleraGrad = ctx.createRadialGradient(cx, cy, size * 0.22, cx, cy, size * 0.52);
    scleraGrad.addColorStop(0, "#ffffff");
    scleraGrad.addColorStop(0.75, "#f7f4f0");
    scleraGrad.addColorStop(1, "#e2d7cf");
    ctx.fillStyle = scleraGrad;
    ctx.fillRect(0, 0, size, size);

    // Large charismatic Pixar iris
    const irisR = size * 0.285;

    // Crisp dark outer limbal ring
    const limbalGrad = ctx.createRadialGradient(cx, cy, irisR * 0.8, cx, cy, irisR * 1.04);
    limbalGrad.addColorStop(0, "#180d07");
    limbalGrad.addColorStop(0.86, "#100804");
    limbalGrad.addColorStop(1, "rgba(16, 8, 4, 0)");
    ctx.fillStyle = limbalGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, irisR * 1.04, 0, Math.PI * 2);
    ctx.fill();

    // Warm dark-chocolate iris gradient
    const irisGrad = ctx.createRadialGradient(cx, cy, irisR * 0.2, cx, cy, irisR * 0.94);
    irisGrad.addColorStop(0, "#683c1f");
    irisGrad.addColorStop(0.45, "#442310");
    irisGrad.addColorStop(0.8, "#251208");
    irisGrad.addColorStop(1, "#140904");
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, irisR * 0.94, 0, Math.PI * 2);
    ctx.fill();

    // Subtle radial fibers
    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 88; i++) {
      const angle = (i / 88) * Math.PI * 2;
      const inner = irisR * (0.38 + (i % 3) * 0.04);
      const outer = irisR * (0.88 + ((i * 7) % 5) * 0.01);
      ctx.strokeStyle =
        i % 2 === 0 ? "rgba(146, 88, 46, 0.32)" : "rgba(26, 13, 6, 0.38)";
      ctx.lineWidth = i % 3 === 0 ? 2.4 : 1.4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
      ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
      ctx.stroke();
    }
    ctx.restore();

    // Subtle upper lid ambient shadow
    const topShadow = ctx.createLinearGradient(0, cy - irisR, 0, cy + irisR * 0.15);
    topShadow.addColorStop(0, "rgba(10, 5, 3, 0.45)");
    topShadow.addColorStop(0.5, "rgba(10, 5, 3, 0.1)");
    topShadow.addColorStop(1, "rgba(10, 5, 3, 0)");
    ctx.fillStyle = topShadow;
    ctx.beginPath();
    ctx.arc(cx, cy, irisR, 0, Math.PI * 2);
    ctx.fill();

    // Deep crisp black pupil
    ctx.fillStyle = "#060403";
    ctx.beginPath();
    ctx.arc(cx, cy, irisR * 0.47, 0, Math.PI * 2);
    ctx.fill();

    // Warm Pixar lower iris crescent glow
    const bounceGrad = ctx.createRadialGradient(
      cx,
      cy + irisR * 0.56,
      2,
      cx,
      cy + irisR * 0.56,
      irisR * 0.42
    );
    bounceGrad.addColorStop(0, "rgba(198, 132, 74, 0.44)");
    bounceGrad.addColorStop(1, "rgba(198, 132, 74, 0)");
    ctx.fillStyle = bounceGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, irisR * 0.9, 0, Math.PI * 2);
    ctx.fill();

    // Primary crisp Pixar catchlight
    ctx.fillStyle = "rgba(255, 255, 255, 0.98)";
    ctx.beginPath();
    ctx.ellipse(
      cx + irisR * 0.34,
      cy - irisR * 0.32,
      irisR * 0.2,
      irisR * 0.15,
      -0.35,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Secondary soft sparkle
    ctx.fillStyle = "rgba(255, 252, 246, 0.65)";
    ctx.beginPath();
    ctx.arc(cx - irisR * 0.32, cy + irisR * 0.28, irisR * 0.075, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates smooth warm chestnut-brown clay hair albedo & bump textures
 * matching the sculpted top hair in references/tripo-multiview.
 */
export function createHairStrandTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const w = 512;
  const h = 512;

  const cCanvas = document.createElement("canvas");
  cCanvas.width = w;
  cCanvas.height = h;
  const cCtx = cCanvas.getContext("2d");

  const bCanvas = document.createElement("canvas");
  bCanvas.width = w;
  bCanvas.height = h;
  const bCtx = bCanvas.getContext("2d");

  if (cCtx && bCtx) {
    // Rich warm chestnut-brown matching tripo_01_front / tripo_02_left / tripo_03_back
    const grad = cCtx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#4e3526");
    grad.addColorStop(0.55, "#422c1f");
    grad.addColorStop(1, "#312016");
    cCtx.fillStyle = grad;
    cCtx.fillRect(0, 0, w, h);

    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, w, h);

    for (let i = 0; i < 96; i++) {
      const y = (i / 96) * h;
      const thickness = 2 + (i % 4) * 1.4;
      const isLight = i % 3 === 0;
      cCtx.fillStyle = isLight ? "rgba(120, 84, 62, 0.24)" : "rgba(26, 16, 10, 0.26)";
      cCtx.fillRect(0, y, w, thickness);
      bCtx.fillStyle = isLight ? "#a4a4a4" : "#5e5e5e";
      bCtx.fillRect(0, y, w, thickness);
    }
  }

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

/**
 * Generates light-wash straight blue denim texture (albedo + subtle twill bump)
 * matching references/tripo-multiview.
 */
export function createLightDenimTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const w = 512;
  const h = 512;

  const cCanvas = document.createElement("canvas");
  cCanvas.width = w;
  cCanvas.height = h;
  const cCtx = cCanvas.getContext("2d");

  const bCanvas = document.createElement("canvas");
  bCanvas.width = w;
  bCanvas.height = h;
  const bCtx = bCanvas.getContext("2d");

  if (cCtx && bCtx) {
    const washGrad = cCtx.createLinearGradient(0, 0, w, 0);
    washGrad.addColorStop(0, "#7590ad");
    washGrad.addColorStop(0.25, "#93adc7");
    washGrad.addColorStop(0.5, "#a7bfd6");
    washGrad.addColorStop(0.75, "#91abc4");
    washGrad.addColorStop(1, "#7590ad");
    cCtx.fillStyle = washGrad;
    cCtx.fillRect(0, 0, w, h);

    const vertGrad = cCtx.createLinearGradient(0, 0, 0, h);
    vertGrad.addColorStop(0, "rgba(70, 95, 122, 0.2)");
    vertGrad.addColorStop(0.45, "rgba(235, 244, 252, 0.14)");
    vertGrad.addColorStop(0.85, "rgba(85, 108, 134, 0.14)");
    vertGrad.addColorStop(1, "rgba(62, 84, 110, 0.22)");
    cCtx.fillStyle = vertGrad;
    cCtx.fillRect(0, 0, w, h);

    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, w, h);

    for (let y = 0; y < h; y += 3) {
      const alpha = 0.04 + ((y * 13) % 7) * 0.008;
      cCtx.fillStyle = y % 6 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(38,56,78,${alpha})`;
      cCtx.fillRect(0, y, w, 1.5);
      bCtx.fillStyle = y % 6 === 0 ? "#969696" : "#6c6c6c";
      bCtx.fillRect(0, y, w, 1.5);
    }
    for (let x = 0; x < w; x += 4) {
      const alpha = 0.035 + ((x * 17) % 5) * 0.007;
      cCtx.fillStyle = x % 8 === 0 ? `rgba(240,248,255,${alpha})` : `rgba(45,64,86,${alpha})`;
      cCtx.fillRect(x, 0, 1.5, h);
    }

    cCtx.fillStyle = "rgba(68, 86, 108, 0.32)";
    cCtx.fillRect(4, 0, 5, h);
    cCtx.fillRect(w - 9, 0, 5, h);
  }

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

/**
 * Generates a refined dark satin charcoal-wood desk texture that remains clearly
 * readable and tactile against the #09090B dark mode background.
 */
export function createDeskSurfaceTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const baseGrad = ctx.createLinearGradient(0, 0, w, h);
    baseGrad.addColorStop(0, "#3d4350");
    baseGrad.addColorStop(0.5, "#333945");
    baseGrad.addColorStop(1, "#3a404d");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 140; i++) {
      const y = (i / 140) * h;
      const alpha = 0.04 + ((i * 19) % 10) * 0.008;
      ctx.fillStyle =
        i % 2 === 0
          ? `rgba(255, 255, 255, ${alpha})`
          : `rgba(10, 12, 16, ${alpha * 1.6})`;
      ctx.fillRect(0, y, w, 1 + (i % 3));
    }

    ctx.strokeStyle = "rgba(195, 210, 230, 0.2)";
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Radial studio spotlight floor-glow texture (inspired directly by referencia 1.mp4 & 2.mp4!)
 * Softly illuminates the floor beneath the desk and chair so the setup silhouette pops cleanly in Dark Mode.
 */
export function createFloorSpotlightTexture(isDark: boolean): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const grad = ctx.createRadialGradient(cx, cy, size * 0.04, cx, cy, size * 0.5);
    if (isDark) {
      grad.addColorStop(0, "rgba(190, 215, 210, 0.34)");
      grad.addColorStop(0.35, "rgba(110, 148, 145, 0.16)");
      grad.addColorStop(0.7, "rgba(45, 72, 74, 0.05)");
      grad.addColorStop(1, "rgba(9, 9, 11, 0)");
    } else {
      grad.addColorStop(0, "rgba(15, 23, 42, 0.14)");
      grad.addColorStop(0.45, "rgba(15, 23, 42, 0.06)");
      grad.addColorStop(1, "rgba(15, 23, 42, 0)");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
