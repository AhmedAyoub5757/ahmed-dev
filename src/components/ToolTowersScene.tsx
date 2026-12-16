"use client";

import { useEffect, useRef } from "react";
import { camera, project, depthOf, YAW_3D, YAW_RANGE, ELEV_RANGE } from "@/components/ui/contribution-skyline";
import { CATEGORIES, type ToolCategory } from "@/lib/tools";

const FOOTPRINT = 1.6;

function heightOf(cat: ToolCategory) {
  return 1 + cat.tools.length * 0.26;
}

function pointInQuad(p: number[], x: number, y: number): boolean {
  let sign = 0;
  for (let k = 0; k < 4; k++) {
    const ax = p[k * 2], ay = p[k * 2 + 1];
    const bx = p[((k + 1) % 4) * 2], by = p[((k + 1) % 4) * 2 + 1];
    const cross = (bx - ax) * (y - ay) - (by - ay) * (x - ax);
    if (Math.abs(cross) < 1e-9) continue;
    const s = cross > 0 ? 1 : -1;
    if (sign === 0) sign = s;
    else if (s !== sign) return false;
  }
  return sign !== 0;
}

export function ToolTowersScene({
  selectedId,
  hoveredId,
  onSelect,
  onHover,
}: {
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (id: string | null) => void;
  onHover: (id: string | null) => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ yaw: 0, elev: 0, yawGoal: 0, elevGoal: 0, selected: selectedId, hovered: hoveredId });
  state.current.selected = selectedId;
  state.current.hovered = hoveredId;

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0, dpr = 1, ox = 0, oy = 0, scale = 1;
    let raf = 0;

    const fg: [number, number, number] = [10, 14, 26]; // --color-ink
    const primary: [number, number, number] = [16, 44, 119]; // --color-primary
    const accent: [number, number, number] = [200, 116, 58]; // --color-accent
    const paper: [number, number, number] = [247, 246, 242]; // --color-paper

    const mix = (a: [number, number, number], b: [number, number, number], t: number): [number, number, number] => [
      a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t,
    ];
    const rgb = (c: [number, number, number]) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;

    const relayout = () => {
      const w = Math.round(stage.clientWidth);
      if (!w) return;
      W = w;
      H = Math.max(360, Math.min(520, w * 0.6));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
    };

    const draw = () => {
      const cam = camera(1, state.current.yaw, state.current.elev);

      // fit the scene to the canvas
      let minx = Infinity, maxx = -Infinity, miny = Infinity, maxy = -Infinity;
      const add = (x: number, y: number, z: number) => {
        const p = project(cam, x, y, z);
        if (p[0] < minx) minx = p[0];
        if (p[0] > maxx) maxx = p[0];
        if (p[1] < miny) miny = p[1];
        if (p[1] > maxy) maxy = p[1];
      };
      for (const cat of CATEGORIES) {
        const h = heightOf(cat);
        add(cat.gx, cat.gy, 0);
        add(cat.gx + FOOTPRINT, cat.gy, 0);
        add(cat.gx, cat.gy + FOOTPRINT, 0);
        add(cat.gx + FOOTPRINT, cat.gy + FOOTPRINT, h);
      }
      const pad = 48;
      const bw = Math.max(1e-6, maxx - minx);
      const bh = Math.max(1e-6, maxy - miny);
      scale = Math.min((W - pad * 2) / bw, (H - pad * 2) / bh);
      ox = (W - bw * scale) / 2 - minx * scale;
      oy = (H - bh * scale) / 2 - miny * scale;

      const px = (x: number, y: number, z: number) => ox + (x * cam.cs - y * cam.sn) * scale;
      const py = (x: number, y: number, z: number) => oy + ((x * cam.sn + y * cam.cs) * cam.se - z * cam.ce) * scale;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // connections — drawn first, arcing between tower tops
      ctx.lineWidth = 1.4;
      const drawn = new Set<string>();
      for (const a of CATEGORIES) {
        for (const bId of a.connections) {
          const key = [a.id, bId].sort().join("-");
          if (drawn.has(key)) continue;
          drawn.add(key);
          const b = CATEGORIES.find((c) => c.id === bId);
          if (!b) continue;
          const ha = heightOf(a), hb = heightOf(b);
          const ax = a.gx + FOOTPRINT / 2, ay = a.gy + FOOTPRINT / 2;
          const bx = b.gx + FOOTPRINT / 2, by = b.gy + FOOTPRINT / 2;
          const active = state.current.hovered === a.id || state.current.hovered === b.id || state.current.selected === a.id || state.current.selected === b.id;
          const p0 = [px(ax, ay, ha), py(ax, ay, ha)];
          const p1 = [px((ax + bx) / 2, (ay + by) / 2, Math.max(ha, hb) + 1.4), py((ax + bx) / 2, (ay + by) / 2, Math.max(ha, hb) + 1.4)];
          const p2 = [px(bx, by, hb), py(bx, by, hb)];
          ctx.beginPath();
          ctx.moveTo(p0[0], p0[1]);
          ctx.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]);
          ctx.strokeStyle = active ? rgb(accent) : "rgba(16,44,119,0.18)";
          ctx.lineWidth = active ? 2 : 1.2;
          ctx.setLineDash(active ? [] : [3, 5]);
          ctx.stroke();
        }
      }
      ctx.setLineDash([]);

      // towers, painter's-algorithm depth sorted
      const order = [...CATEGORIES].sort(
        (a, b) => depthOf(cam, a.gx + FOOTPRINT / 2, a.gy + FOOTPRINT / 2) - depthOf(cam, b.gx + FOOTPRINT / 2, b.gy + FOOTPRINT / 2),
      );

      const hitQuads: { id: string; top: number[] } = {} as any;
      (hitQuads as any).list = [];

      for (const cat of order) {
        const isAi = cat.id === "ai";
        const isHover = state.current.hovered === cat.id;
        const isSel = state.current.selected === cat.id;
        const lift = isSel ? 0.5 : isHover ? 0.22 : 0;
        const h = heightOf(cat) + lift;
        const x0 = cat.gx, y0 = cat.gy, x1 = x0 + FOOTPRINT, y1 = y0 + FOOTPRINT;

        const top = [px(x0, y0, h), py(x0, y0, h), px(x1, y0, h), py(x1, y0, h), px(x1, y1, h), py(x1, y1, h), px(x0, y1, h), py(x0, y1, h)];
        const faceL = [px(x0, y1, 0), py(x0, y1, 0), px(x1, y1, 0), py(x1, y1, 0), top[4], top[5], top[6], top[7]];
        const faceR = [px(x1, y0, 0), py(x1, y0, 0), faceL[2], faceL[3], top[4], top[5], top[2], top[3]];

        (hitQuads as any).list.push({ id: cat.id, top });

        const base = isAi ? mix(primary, accent, 0.65) : mix(primary, paper, cat.pin * 0.045);
        let r = base[0], g = base[1], bl = base[2];
        if (isHover || isSel) {
          r += (255 - r) * 0.06;
          g += (255 - g) * 0.06;
          bl += (255 - bl) * 0.06;
        }

        ctx.beginPath();
        ctx.moveTo(faceL[0], faceL[1]);
        ctx.lineTo(faceL[2], faceL[3]);
        ctx.lineTo(faceL[4], faceL[5]);
        ctx.lineTo(faceL[6], faceL[7]);
        ctx.closePath();
        ctx.fillStyle = rgb([r * 0.72, g * 0.72, bl * 0.72]);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(faceR[0], faceR[1]);
        ctx.lineTo(faceR[2], faceR[3]);
        ctx.lineTo(faceR[4], faceR[5]);
        ctx.lineTo(faceR[6], faceR[7]);
        ctx.closePath();
        ctx.fillStyle = rgb([r * 0.58, g * 0.58, bl * 0.58]);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(top[0], top[1]);
        ctx.lineTo(top[2], top[3]);
        ctx.lineTo(top[4], top[5]);
        ctx.lineTo(top[6], top[7]);
        ctx.closePath();
        ctx.fillStyle = rgb([r, g, bl]);
        ctx.fill();
        if (isSel) {
          ctx.strokeStyle = rgb(accent);
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // pin
        const cx = (top[0] + top[4]) / 2, cy = (top[1] + top[5]) / 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 13, 0, Math.PI * 2);
        ctx.fillStyle = isSel ? rgb(accent) : rgb(paper);
        ctx.fill();
        ctx.strokeStyle = rgb(fg);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = isSel ? rgb(paper) : rgb(fg);
        ctx.font = "600 12px var(--font-body), sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(cat.pin), cx, cy + 1);
      }

      (canvas as any)._hitList = (hitQuads as any).list;
    };

    const tick = () => {
      raf = 0;
      draw();
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => {
      relayout();
      kick();
    });
    ro.observe(stage);
    relayout();
    kick();

    let drag: { id: number; x: number; y: number; yaw: number; elev: number; moved: boolean } | null = null;

    const local = (ev: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return [ev.clientX - r.left, ev.clientY - r.top] as const;
    };
    const hit = (x: number, y: number): string | null => {
      const list = (canvas as any)._hitList as { id: string; top: number[] }[] | undefined;
      if (!list) return null;
      for (let i = list.length - 1; i >= 0; i--) {
        if (pointInQuad(list[i].top, x, y)) return list[i].id;
      }
      return null;
    };

    const onDown = (ev: PointerEvent) => {
      drag = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, yaw: state.current.yawGoal, elev: state.current.elevGoal, moved: false };
      try { canvas.setPointerCapture(ev.pointerId); } catch {}
    };
    const onMove = (ev: PointerEvent) => {
      if (drag && ev.pointerId === drag.id) {
        const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
        if (drag.moved || Math.hypot(dx, dy) > 4) {
          drag.moved = true;
          state.current.yawGoal = Math.min(YAW_RANGE[1] - YAW_3D, Math.max(YAW_RANGE[0] - YAW_3D, drag.yaw + dx * 0.006));
          state.current.elevGoal = Math.min(ELEV_RANGE[1], Math.max(ELEV_RANGE[0], drag.elev + dy * 0.004));
          state.current.yaw = state.current.yawGoal;
          state.current.elev = state.current.elevGoal;
          kick();
          return;
        }
      }
      if (ev.pointerType !== "mouse") return;
      const [x, y] = local(ev);
      const id = hit(x, y);
      if (id !== state.current.hovered) {
        onHover(id);
        canvas.style.cursor = id ? "pointer" : "grab";
        kick();
      }
    };
    const onUp = (ev: PointerEvent) => {
      if (!drag || ev.pointerId !== drag.id) return;
      const moved = drag.moved;
      drag = null;
      if (canvas.hasPointerCapture(ev.pointerId)) canvas.releasePointerCapture(ev.pointerId);
      if (moved) return;
      const [x, y] = local(ev);
      const id = hit(x, y);
      onSelect(id === selectedId ? null : id);
    };
    const onLeave = () => {
      if (drag) return;
      onHover(null);
      kick();
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.style.cursor = "grab";

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // redraw when selection/hover changes from outside the canvas (e.g. the legend buttons)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) canvas.dispatchEvent(new Event("pointerleave", { bubbles: false }));
  }, [selectedId, hoveredId]);

  return (
    <div ref={stageRef} className="w-full touch-none">
      <canvas ref={canvasRef} role="img" aria-label="An isometric map of tools and technologies, grouped into categories. Use the list below to explore each one." />
    </div>
  );
}