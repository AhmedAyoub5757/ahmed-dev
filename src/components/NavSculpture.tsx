"use client";

import { useEffect, useRef, useState } from "react";

export type SculptureShape =
  | "code"
  | "brackets"
  | "cube"
  | "monoliths"
  | "gyro"
  | "prompt";

export const SCULPTURE_ITEMS: { id: SculptureShape; index: string; label: string }[] = [
  { id: "code", index: "01", label: "</>" },
  { id: "brackets", index: "02", label: "{ }" },
  { id: "cube", index: "03", label: "Cube" },
  { id: "monoliths", index: "04", label: "Bars" },
  { id: "gyro", index: "05", label: "Gyro" },
  { id: "prompt", index: "06", label: ">_" },
];

type Vec3 = [number, number, number];
type Material = "copper" | "navy" | "paper" | "obsidian";

interface Face3D {
  verts: Vec3[];
  material: Material;
  strokeAlpha?: number;
}

interface Line3D {
  a: Vec3;
  b: Vec3;
  color: string;
  width?: number;
}

const MATERIAL_PALETTE: Record<
  Material,
  { dark: [number, number, number]; light: [number, number, number]; edge: string }
> = {
  copper: {
    dark: [122, 61, 28],
    light: [224, 140, 82],
    edge: "rgba(247, 246, 242, 0.58)",
  },
  navy: {
    dark: [12, 27, 68],
    light: [46, 86, 184],
    edge: "rgba(176, 202, 255, 0.45)",
  },
  paper: {
    dark: [132, 138, 152],
    light: [247, 246, 242],
    edge: "rgba(247, 246, 242, 0.8)",
  },
  obsidian: {
    dark: [14, 20, 36],
    light: [38, 52, 84],
    edge: "rgba(247, 246, 242, 0.28)",
  },
};

// Normalize key light direction
const LIGHT_RAW: Vec3 = [0.44, -0.58, 0.68];
const LIGHT_LEN = Math.hypot(LIGHT_RAW[0], LIGHT_RAW[1], LIGHT_RAW[2]);
const LIGHT_DIR: Vec3 = [
  LIGHT_RAW[0] / LIGHT_LEN,
  LIGHT_RAW[1] / LIGHT_LEN,
  LIGHT_RAW[2] / LIGHT_LEN,
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function rotatePoint(p: Vec3, rx: number, ry: number, rz = 0): Vec3 {
  let x = p[0];
  let y = p[1];
  let z = p[2];

  // Z rotation
  if (rz !== 0) {
    const cz = Math.cos(rz);
    const sz = Math.sin(rz);
    const nx = x * cz - y * sz;
    const ny = x * sz + y * cz;
    x = nx;
    y = ny;
  }

  // Y rotation
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;

  // X rotation
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y2 = y * cx - z1 * sx;
  const z2 = y * sx + z1 * cx;

  return [x1, y2, z2];
}

function extrudePolygon(
  poly: [number, number][],
  zMin: number,
  zMax: number,
  material: Material,
): Face3D[] {
  const faces: Face3D[] = [];
  const front: Vec3[] = poly.map(([x, y]) => [x, y, zMax]);
  const back: Vec3[] = poly.map(([x, y]) => [x, y, zMin]);

  faces.push({ verts: front, material });
  faces.push({ verts: [...back].reverse(), material });

  for (let i = 0; i < poly.length; i++) {
    const next = (i + 1) % poly.length;
    faces.push({
      verts: [front[i], front[next], back[next], back[i]],
      material,
    });
  }

  return faces;
}

function makeBox(
  cx: number,
  cy: number,
  cz: number,
  sx: number,
  sy: number,
  sz: number,
  material: Material,
): Face3D[] {
  const hx = sx * 0.5;
  const hy = sy * 0.5;
  const hz = sz * 0.5;
  const poly: [number, number][] = [
    [cx - hx, cy - hy],
    [cx + hx, cy - hy],
    [cx + hx, cy + hy],
    [cx - hx, cy + hy],
  ];
  return extrudePolygon(poly, cz - hz, cz + hz, material);
}

function makeOctahedron(radius: number, material: Material): Face3D[] {
  const top: Vec3 = [0, -radius, 0];
  const bot: Vec3 = [0, radius, 0];
  const eq: Vec3[] = [
    [radius, 0, 0],
    [0, 0, radius],
    [-radius, 0, 0],
    [0, 0, -radius],
  ];
  const faces: Face3D[] = [];
  for (let i = 0; i < 4; i++) {
    const next = (i + 1) % 4;
    faces.push({ verts: [top, eq[i], eq[next]], material });
    faces.push({ verts: [bot, eq[next], eq[i]], material });
  }
  return faces;
}

function makeRingRibbon(
  radius: number,
  bandWidth: number,
  thickness: number,
  segments: number,
  tiltX: number,
  tiltY: number,
  tiltZ: number,
  material: Material,
): Face3D[] {
  const faces: Face3D[] = [];
  const innerR = radius - bandWidth * 0.5;
  const outerR = radius + bandWidth * 0.5;
  const ht = thickness * 0.5;

  const ringPts = (r: number, y: number): Vec3[] => {
    const arr: Vec3[] = [];
    for (let i = 0; i < segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      arr.push(rotatePoint([Math.cos(a) * r, y, Math.sin(a) * r], tiltX, tiltY, tiltZ));
    }
    return arr;
  };

  const ot = ringPts(outerR, -ht);
  const ob = ringPts(outerR, ht);
  const it = ringPts(innerR, -ht);
  const ib = ringPts(innerR, ht);

  for (let i = 0; i < segments; i++) {
    const n = (i + 1) % segments;
    faces.push({ verts: [ot[i], ot[n], ob[n], ob[i]], material, strokeAlpha: 0.28 });
    faces.push({ verts: [it[n], it[i], ib[i], ib[n]], material, strokeAlpha: 0.16 });
    faces.push({ verts: [it[i], it[n], ot[n], ot[i]], material, strokeAlpha: 0.22 });
    faces.push({ verts: [ob[i], ob[n], ib[n], ib[i]], material, strokeAlpha: 0.22 });
  }

  return faces;
}

function buildBracePoly(mirror: number): [number, number][] {
  // Smooth symmetric brace centerline from top to bottom
  const spine: [number, number][] = [
    [-0.36, -0.58],
    [-0.48, -0.54],
    [-0.55, -0.44],
    [-0.56, -0.26],
    [-0.58, -0.10],
    [-0.72, 0.0],
    [-0.58, 0.10],
    [-0.56, 0.26],
    [-0.55, 0.44],
    [-0.48, 0.54],
    [-0.36, 0.58],
  ];

  const halfW = 0.068;
  const outer: [number, number][] = [];
  const inner: [number, number][] = [];

  for (let i = 0; i < spine.length; i++) {
    const prev = spine[Math.max(0, i - 1)];
    const next = spine[Math.min(spine.length - 1, i + 1)];
    const dx = next[0] - prev[0];
    const dy = next[1] - prev[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * halfW;
    const ny = (dx / len) * halfW;
    outer.push([(spine[i][0] + nx) * mirror, spine[i][1] + ny]);
    inner.push([(spine[i][0] - nx) * mirror, spine[i][1] - ny]);
  }

  const combined = [...outer, ...inner.reverse()];
  return mirror < 0 ? combined.reverse() : combined;
}

function cubeEdges(size: number, color: string, width = 1): Line3D[] {
  const s = size * 0.5;
  const v: Vec3[] = [
    [-s, -s, -s],
    [s, -s, -s],
    [s, s, -s],
    [-s, s, -s],
    [-s, -s, s],
    [s, -s, s],
    [s, s, s],
    [-s, s, s],
  ];
  const pairs: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  return pairs.map(([i, j]) => ({ a: v[i], b: v[j], color, width }));
}

function getSceneGeometry(
  shape: SculptureShape,
  t: number,
): { faces: Face3D[]; lines: Line3D[]; baseTiltX: number } {
  const faces: Face3D[] = [];
  const lines: Line3D[] = [];

  if (shape === "code") {
    const leftPoly: [number, number][] = [
      [-0.50, -0.44],
      [-1.00, 0.0],
      [-0.50, 0.44],
      [-0.38, 0.32],
      [-0.74, 0.0],
      [-0.38, -0.32],
    ];
    const slashPoly: [number, number][] = [
      [0.09, -0.58],
      [0.25, -0.58],
      [-0.09, 0.58],
      [-0.25, 0.58],
    ];
    const rightPoly: [number, number][] = [...leftPoly]
      .reverse()
      .map(([x, y]) => [-x, y]);

    const drift = Math.sin(t * 0.9) * 0.05;
    faces.push(...extrudePolygon(leftPoly, 0.06 + drift, 0.22 + drift, "paper"));
    faces.push(...extrudePolygon(slashPoly, -0.08, 0.08, "copper"));
    faces.push(...extrudePolygon(rightPoly, -0.22 - drift, -0.06 - drift, "navy"));
    return { faces, lines, baseTiltX: 0.16 };
  }

  if (shape === "brackets") {
    const leftPoly = buildBracePoly(1);
    const rightPoly = buildBracePoly(-1);
    faces.push(...extrudePolygon(leftPoly, -0.02, 0.15, "navy"));
    faces.push(...extrudePolygon(rightPoly, -0.15, 0.02, "paper"));

    const coreFaces = makeOctahedron(0.24, "copper").map((f) => ({
      ...f,
      verts: f.verts.map((v) => rotatePoint(v, t * 0.55, -t * 1.15, 0.25)),
    }));
    faces.push(...coreFaces);
    return { faces, lines, baseTiltX: 0.14 };
  }

  if (shape === "cube") {
    const outerS = 1.12;
    const innerS = 0.5;
    lines.push(...cubeEdges(outerS, "rgba(247, 246, 242, 0.48)", 1.15));

    const innerRot = (v: Vec3) => rotatePoint(v, -t * 0.5, -t * 0.72, 0);
    const innerBox = makeBox(0, 0, 0, innerS, innerS, innerS, "copper");
    innerBox.forEach((f, idx) => {
      faces.push({
        verts: f.verts.map(innerRot),
        material: idx % 3 === 0 ? "navy" : "copper",
      });
    });

    // Subtle diagonal tension lines connecting outer corners to rotating inner corners
    const os = outerS * 0.5;
    const is = innerS * 0.5;
    const outerV: Vec3[] = [
      [-os, -os, -os], [os, -os, -os], [os, os, -os], [-os, os, -os],
      [-os, -os, os], [os, -os, os], [os, os, os], [-os, os, os],
    ];
    const innerV: Vec3[] = [
      [-is, -is, -is], [is, -is, -is], [is, is, -is], [-is, is, -is],
      [-is, -is, is], [is, -is, is], [is, is, is], [-is, is, is],
    ].map(innerRot);
    for (let i = 0; i < 8; i++) {
      lines.push({
        a: outerV[i],
        b: innerV[i],
        color: "rgba(200, 116, 58, 0.34)",
        width: 0.85,
      });
    }

    return { faces, lines, baseTiltX: 0.36 };
  }

  if (shape === "monoliths") {
    // Thin anchor plinth
    faces.push(...makeBox(0, 0.38, 0, 1.32, 0.055, 1.32, "obsidian"));

    const layout: { x: number; z: number; base: number; phase: number; mat: Material }[] = [
      { x: -0.38, z: -0.38, base: 0.46, phase: 0.0, mat: "navy" },
      { x: 0.0, z: -0.38, base: 0.72, phase: 1.1, mat: "copper" },
      { x: 0.38, z: -0.38, base: 0.36, phase: 2.3, mat: "paper" },
      { x: -0.38, z: 0.0, base: 0.62, phase: 0.7, mat: "paper" },
      { x: 0.0, z: 0.0, base: 0.94, phase: 1.9, mat: "copper" },
      { x: 0.38, z: 0.0, base: 0.56, phase: 3.1, mat: "navy" },
      { x: -0.38, z: 0.38, base: 0.32, phase: 2.5, mat: "navy" },
      { x: 0.0, z: 0.38, base: 0.52, phase: 1.4, mat: "paper" },
      { x: 0.38, z: 0.38, base: 0.74, phase: 0.4, mat: "copper" },
    ];

    const floorY = 0.35;
    for (const bar of layout) {
      const h = Math.max(0.18, bar.base + Math.sin(t * 1.15 + bar.phase) * 0.14);
      faces.push(...makeBox(bar.x, floorY - h * 0.5, bar.z, 0.24, h, 0.24, bar.mat));
    }

    return { faces, lines, baseTiltX: 0.42 };
  }

  if (shape === "gyro") {
    faces.push(
      ...makeRingRibbon(0.8, 0.09, 0.055, 28, t * 0.42 + 0.35, 0, 0.18, "paper"),
    );
    faces.push(
      ...makeRingRibbon(0.58, 0.085, 0.055, 24, -0.5, t * 0.65, t * 0.28, "navy"),
    );
    faces.push(
      ...makeRingRibbon(0.37, 0.075, 0.05, 20, t * 0.92, 0.4, -t * 0.42, "copper"),
    );
    faces.push(
      ...makeOctahedron(0.17, "copper").map((f) => ({
        ...f,
        verts: f.verts.map((v) => rotatePoint(v, t * 0.5, -t * 0.85, 0)),
      })),
    );
    return { faces, lines, baseTiltX: 0.22 };
  }

  // prompt: >_
  const chevronPoly: [number, number][] = [
    [-0.78, -0.44],
    [-0.14, 0.0],
    [-0.78, 0.44],
    [-0.90, 0.30],
    [-0.45, 0.0],
    [-0.90, -0.30],
  ];
  const bob = Math.sin(t * 2.2) * 0.035;
  const barPoly: [number, number][] = [
    [0.08, 0.28 + bob],
    [0.88, 0.28 + bob],
    [0.88, 0.46 + bob],
    [0.08, 0.46 + bob],
  ];
  faces.push(...extrudePolygon(chevronPoly, -0.04, 0.16, "paper"));
  faces.push(...extrudePolygon(barPoly, -0.14, 0.06, "copper"));
  return { faces, lines, baseTiltX: 0.16 };
}

function shadeFace(normal: Vec3, material: Material): { fill: string; edge: string } {
  const pal = MATERIAL_PALETTE[material];
  const dot = Math.abs(
    normal[0] * LIGHT_DIR[0] +
      normal[1] * LIGHT_DIR[1] +
      normal[2] * LIGHT_DIR[2],
  );
  // Subtle ambient lift so shadow sides stay rich instead of pure black.
  const k = Math.max(0, Math.min(1, 0.18 + dot * 0.82));
  const r = Math.round(lerp(pal.dark[0], pal.light[0], k));
  const g = Math.round(lerp(pal.dark[1], pal.light[1], k));
  const b = Math.round(lerp(pal.dark[2], pal.light[2], k));
  return { fill: `rgb(${r},${g},${b})`, edge: pal.edge };
}

interface NavSculptureProps {
  shape: SculptureShape;
  onSelectShape?: (shape: SculptureShape) => void;
}

export function NavSculpture({ shape, onSelectShape }: NavSculptureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [renderedShape, setRenderedShape] = useState<SculptureShape>(shape);

  const transitionRef = useRef({
    current: shape,
    next: shape,
    scale: 1,
    phase: "idle" as "idle" | "out" | "in",
  });

  const orbitRef = useRef({
    rotY: 0.42,
    rotX: 0.18,
    targetHoverX: 0,
    targetHoverY: 0,
    velY: 0,
    velX: 0,
    dragging: false,
    moved: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    const tr = transitionRef.current;
    if (tr.current === shape && tr.phase === "idle") return;
    tr.next = shape;
    if (tr.phase === "idle") {
      tr.phase = "out";
    }
  }, [shape]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = Math.max(240, container.clientWidth);
    let height = Math.max(220, container.clientHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const applySize = () => {
      // clientWidth/clientHeight ignore parent CSS scaleY(0) transforms!
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      if (cw < 10 || ch < 10) return;
      width = cw;
      height = ch;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    applySize();
    const ro = new ResizeObserver(applySize);
    ro.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      // Ensure canvas picks up real layout size if initially zero.
      if (canvas.width === 0 || canvas.height === 0) {
        applySize();
      }

      const tr = transitionRef.current;
      if (tr.phase === "out") {
        tr.scale -= dt * 4.4;
        if (tr.scale <= 0.04) {
          tr.scale = 0.04;
          tr.current = tr.next;
          setRenderedShape(tr.current);
          tr.phase = "in";
        }
      } else if (tr.phase === "in") {
        if (tr.current !== tr.next) {
          tr.phase = "out";
        } else {
          tr.scale += (1 - tr.scale) * Math.min(1, dt * 10);
          if (Math.abs(1 - tr.scale) < 0.004) {
            tr.scale = 1;
            tr.phase = "idle";
          }
        }
      }

      const orb = orbitRef.current;
      if (!orb.dragging) {
        orb.rotY += orb.velY;
        orb.rotX += orb.velX;
        orb.velY *= 0.92;
        orb.velX *= 0.92;
        if (!reducedMotion) {
          orb.rotY += dt * 0.48;
        }
      }

      const scene = getSceneGeometry(tr.current, reducedMotion ? 0 : elapsed);
      const effectiveRotY = orb.rotY + orb.targetHoverX * 0.42;
      const desiredRotX = scene.baseTiltX + orb.targetHoverY * 0.28;
      if (!orb.dragging) {
        orb.rotX += (desiredRotX - orb.rotX) * 0.04;
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const unitScale = Math.min(width, height) * 0.34 * Math.max(0.01, tr.scale);
      const fov = 3.8;

      // Quiet architectural drafting reticle behind sculpture
      const ringR = Math.min(width, height) * 0.41;
      ctx.save();
      ctx.strokeStyle = "rgba(247, 246, 242, 0.075)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
      ctx.stroke();

      // Tiny cardinal ticks
      ctx.strokeStyle = "rgba(200, 116, 58, 0.35)";
      const tick = 6;
      ctx.beginPath();
      ctx.moveTo(cx - ringR - tick, cy);
      ctx.lineTo(cx - ringR + tick, cy);
      ctx.moveTo(cx + ringR - tick, cy);
      ctx.lineTo(cx + ringR + tick, cy);
      ctx.moveTo(cx, cy - ringR - tick);
      ctx.lineTo(cx, cy - ringR + tick);
      ctx.moveTo(cx, cy + ringR - tick);
      ctx.lineTo(cx, cy + ringR + tick);
      ctx.stroke();
      ctx.restore();

      const project = (v: Vec3): [number, number, number] => {
        const p = fov / (fov + v[2] + 0.35);
        return [cx + v[0] * unitScale * p, cy + v[1] * unitScale * p, v[2]];
      };

      // Rotate & sort solid faces back-to-front (painter's algorithm)
      const transformedFaces = scene.faces.map((face) => {
        const rVerts = face.verts.map((v) => rotatePoint(v, orb.rotX, effectiveRotY));
        let avgZ = 0;
        for (let i = 0; i < rVerts.length; i++) avgZ += rVerts[i][2];
        avgZ /= rVerts.length;

        // Compute face normal
        const a = rVerts[0];
        const b = rVerts[1];
        const c = rVerts[2];
        const ux = b[0] - a[0];
        const uy = b[1] - a[1];
        const uz = b[2] - a[2];
        const vx = c[0] - a[0];
        const vy = c[1] - a[1];
        const vz = c[2] - a[2];
        let nx = uy * vz - uz * vy;
        let ny = uz * vx - ux * vz;
        let nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        nx /= nLen;
        ny /= nLen;
        nz /= nLen;

        return {
          proj: rVerts.map(project),
          avgZ,
          normal: [nx, ny, nz] as Vec3,
          material: face.material,
          strokeAlpha: face.strokeAlpha,
        };
      });

      transformedFaces.sort((f1, f2) => f2.avgZ - f1.avgZ);

      // Draw wireframe lines behind front faces
      for (const ln of scene.lines) {
        const ra = rotatePoint(ln.a, orb.rotX, effectiveRotY);
        const rb = rotatePoint(ln.b, orb.rotX, effectiveRotY);
        const pa = project(ra);
        const pb = project(rb);
        ctx.strokeStyle = ln.color;
        ctx.lineWidth = ln.width ?? 1;
        ctx.beginPath();
        ctx.moveTo(pa[0], pa[1]);
        ctx.lineTo(pb[0], pb[1]);
        ctx.stroke();
      }

      // Draw shaded faces with crisp hairline edges
      ctx.lineJoin = "round";
      for (const face of transformedFaces) {
        const { fill, edge } = shadeFace(face.normal, face.material);
        ctx.beginPath();
        ctx.moveTo(face.proj[0][0], face.proj[0][1]);
        for (let i = 1; i < face.proj.length; i++) {
          ctx.lineTo(face.proj[i][0], face.proj[i][1]);
        }
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();

        if (face.strokeAlpha !== undefined) {
          ctx.strokeStyle = `rgba(247, 246, 242, ${face.strokeAlpha})`;
        } else {
          ctx.strokeStyle = edge;
        }
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      orbitRef.current.targetHoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      orbitRef.current.targetHoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }

    const orb = orbitRef.current;
    if (orb.dragging) {
      const dx = e.clientX - orb.lastX;
      const dy = e.clientY - orb.lastY;
      if (Math.hypot(dx, dy) > 2) orb.moved = true;
      orb.rotY += dx * 0.01;
      orb.rotX = Math.max(-1.1, Math.min(1.1, orb.rotX + dy * 0.009));
      orb.velY = dx * 0.0025;
      orb.velX = dy * 0.002;
      orb.lastX = e.clientX;
      orb.lastY = e.clientY;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    orbitRef.current.dragging = true;
    orbitRef.current.moved = false;
    orbitRef.current.lastX = e.clientX;
    orbitRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerUp = () => {
    const orb = orbitRef.current;
    const wasClick = orb.dragging && !orb.moved;
    orb.dragging = false;

    if (wasClick) {
      // Quick spin impulse + cycle to next sculpture on tap/click.
      orb.velY = 0.085;
      if (onSelectShape) {
        const idx = SCULPTURE_ITEMS.findIndex((s) => s.id === shape);
        const next = SCULPTURE_ITEMS[(idx + 1) % SCULPTURE_ITEMS.length];
        onSelectShape(next.id);
      }
    }
  };

  const handlePointerLeave = () => {
    orbitRef.current.dragging = false;
    orbitRef.current.targetHoverX = 0;
    orbitRef.current.targetHoverY = 0;
  };

  return (
    <div className="flex w-full flex-col items-center">
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        className="relative h-[260px] w-full cursor-grab select-none active:cursor-grabbing lg:h-[320px] xl:h-[360px]"
      >
        <canvas
          ref={canvasRef}
          aria-label={`Interactive 3D sculpture: ${renderedShape}`}
          className="block h-full w-full"
        />
      </div>

      {/* Bare editorial index strip — no pill boxes, no background */}
      {onSelectShape && (
        <div className="mt-1 flex items-center gap-4">
          {SCULPTURE_ITEMS.map((item) => {
            const active = item.id === shape;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectShape(item.id)}
                aria-pressed={active}
                aria-label={`Show ${item.label} sculpture`}
                className={`cursor-pointer border-b pb-1 font-body text-[0.7rem] tabular-nums tracking-[0.08em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  active
                    ? "border-accent text-accent"
                    : "border-transparent text-paper/35 hover:text-paper/80"
                }`}
              >
                {item.index}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
