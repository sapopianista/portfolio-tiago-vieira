import * as THREE from "three";

/**
 * Creates a crisp procedural code-editor texture for the black monitor screen.
 */
export function createMonitorScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 300;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Dark IDE background
    ctx.fillStyle = "#0b0d12";
    ctx.fillRect(0, 0, 512, 300);

    // Top bar
    ctx.fillStyle = "#13161f";
    ctx.fillRect(0, 0, 512, 26);

    // Window dots
    const dotColors = ["#ef4444", "#f59e0b", "#34d399"];
    dotColors.forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(16 + idx * 14, 13, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Sidebar
    ctx.fillStyle = "#0f1219";
    ctx.fillRect(0, 26, 92, 274);

    // Sidebar file lines
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i === 2 ? "#34d399" : "#2d3446";
      ctx.fillRect(14, 46 + i * 22, 48 + ((i * 13) % 24), 6);
    }

    // Syntax-highlighted code lines
    const lines: Array<Array<{ w: number; c: string }>> = [
      [
        { w: 46, c: "#34d399" },
        { w: 72, c: "#e4e4e7" },
        { w: 54, c: "#38bdf8" },
      ],
      [
        { w: 20, c: "transparent" },
        { w: 62, c: "#a78bfa" },
        { w: 94, c: "#e4e4e7" },
      ],
      [
        { w: 40, c: "transparent" },
        { w: 52, c: "#38bdf8" },
        { w: 84, c: "#34d399" },
        { w: 44, c: "#fbbf24" },
      ],
      [
        { w: 40, c: "transparent" },
        { w: 78, c: "#e4e4e7" },
        { w: 64, c: "#34d399" },
      ],
      [
        { w: 20, c: "transparent" },
        { w: 40, c: "#a78bfa" },
        { w: 112, c: "#71717a" },
      ],
      [],
      [
        { w: 52, c: "#34d399" },
        { w: 86, c: "#38bdf8" },
        { w: 60, c: "#e4e4e7" },
      ],
      [
        { w: 24, c: "transparent" },
        { w: 66, c: "#e4e4e7" },
        { w: 92, c: "#34d399" },
      ],
      [
        { w: 24, c: "transparent" },
        { w: 48, c: "#fbbf24" },
        { w: 110, c: "#e4e4e7" },
      ],
      [
        { w: 44, c: "transparent" },
        { w: 88, c: "#38bdf8" },
        { w: 52, c: "#a78bfa" },
      ],
      [
        { w: 18, c: "#34d399" },
        { w: 32, c: "#e4e4e7" },
      ],
    ];

    lines.forEach((tokens, row) => {
      let x = 114;
      const y = 48 + row * 19;
      // Line number
      ctx.fillStyle = "#3f475c";
      ctx.fillRect(98, y, 8, 6);
      tokens.forEach((tk) => {
        if (tk.c !== "transparent") {
          ctx.fillStyle = tk.c;
          ctx.fillRect(x, y, tk.w, 7);
        }
        x += tk.w + 8;
      });
    });

    // Terminal bottom bar
    ctx.fillStyle = "#0e131b";
    ctx.fillRect(92, 248, 420, 52);
    ctx.fillStyle = "#34d399";
    ctx.fillRect(108, 266, 12, 6);
    ctx.fillStyle = "#a1a1aa";
    ctx.fillRect(128, 266, 160, 6);
    ctx.fillStyle = "#34d399";
    ctx.fillRect(108, 280, 96, 5);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a small subtle white "TV." emblem texture for the black t-shirt chest.
 */
export function createShirtLogoTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 128, 64);
    ctx.fillStyle = "#f4f4f5";
    ctx.font = "800 38px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("TV.", 64, 34);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
