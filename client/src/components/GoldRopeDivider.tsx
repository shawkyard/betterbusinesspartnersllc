/**
 * GoldRopeDivider
 * An animated rope that lazily sways and curls — 50% width, centered.
 * Black rope with gold fleck/spec dots scattered along it.
 * Uses canvas-based verlet rope physics for natural motion.
 */
import { useEffect, useRef } from 'react';

// ─── Rope physics ─────────────────────────────────────────────────────────────
interface Point {
  x: number;
  y: number;
  px: number;
  py: number;
  pinned: boolean;
}

interface Stick {
  a: number;
  b: number;
  len: number;
}

function buildRope(
  numPoints: number,
  width: number,
  baseY: number,
  segLen: number
): { points: Point[]; sticks: Stick[] } {
  const points: Point[] = [];
  const sticks: Stick[] = [];

  for (let i = 0; i < numPoints; i++) {
    const x = (i / (numPoints - 1)) * width;
    points.push({ x, y: baseY, px: x, py: baseY, pinned: false });
  }

  for (let i = 0; i < numPoints - 1; i++) {
    sticks.push({ a: i, b: i + 1, len: segLen });
  }

  return { points, sticks };
}

function updateRope(
  points: Point[],
  sticks: Stick[],
  gravity: number,
  damping: number,
  width: number,
  baseY: number,
  time: number
) {
  const ITERS = 12;

  for (const p of points) {
    if (p.pinned) continue;
    const vx = (p.x - p.px) * damping;
    const vy = (p.y - p.py) * damping;
    p.px = p.x;
    p.py = p.y;
    p.x += vx;
    p.y += vy + gravity;
  }

  for (let iter = 0; iter < ITERS; iter++) {
    for (const s of sticks) {
      const pa = points[s.a];
      const pb = points[s.b];
      const dx = pb.x - pa.x;
      const dy = pb.y - pa.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
      const diff = (dist - s.len) / dist;
      const offX = dx * diff * 0.5;
      const offY = dy * diff * 0.5;
      if (!pa.pinned) { pa.x += offX; pa.y += offY; }
      if (!pb.pinned) { pb.x -= offX; pb.y -= offY; }
    }
  }

  const windX = Math.sin(time * 0.28) * 0.18 + Math.sin(time * 0.11) * 0.09;
  const windY = Math.cos(time * 0.19) * 0.06;

  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (p.pinned) continue;
    const t = i / (points.length - 1);
    const envelope = Math.sin(t * Math.PI);
    p.x += windX * envelope * 1.1;
    p.y += windY * envelope * 0.7;
    p.y += (baseY - p.y) * 0.003;
    const centerX = (i / (points.length - 1)) * width;
    p.x += (centerX - p.x) * 0.002;
  }
}

// ─── Drawing ──────────────────────────────────────────────────────────────────
// Gold fleck positions (seeded deterministically so they don't jump each frame)
const FLECK_OFFSETS: number[] = [];
for (let i = 0; i < 28; i++) {
  FLECK_OFFSETS.push(
    (Math.sin(i * 137.508) * 0.5 + 0.5), // normalized 0-1 position along rope
    (Math.cos(i * 97.3) * 0.5 + 0.5),    // perpendicular offset factor
    (Math.sin(i * 53.7) * 0.5 + 0.5),    // size factor
  );
}

function drawRope(ctx: CanvasRenderingContext2D, points: Point[], thickness: number) {
  if (points.length < 2) return;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Shadow
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y + thickness * 0.7);
  for (let i = 1; i < points.length - 1; i++) {
    const mx = (points[i].x + points[i + 1].x) / 2;
    const my = (points[i].y + points[i + 1].y) / 2 + thickness * 0.7;
    ctx.quadraticCurveTo(points[i].x, points[i].y + thickness * 0.7, mx, my);
  }
  ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y + thickness * 0.7);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.lineWidth = thickness * 1.2;
  ctx.stroke();

  // Core rope — dark black/charcoal
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length - 1; i++) {
    const mx = (points[i].x + points[i + 1].x) / 2;
    const my = (points[i].y + points[i + 1].y) / 2;
    ctx.quadraticCurveTo(points[i].x, points[i].y, mx, my);
  }
  ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
  // Black rope with very subtle dark sheen
  const grad = ctx.createLinearGradient(0, 0, ctx.canvas.width, 0);
  grad.addColorStop(0,    '#0a0a0a');
  grad.addColorStop(0.2,  '#1a1a1a');
  grad.addColorStop(0.5,  '#222222');
  grad.addColorStop(0.8,  '#1a1a1a');
  grad.addColorStop(1,    '#0a0a0a');
  ctx.strokeStyle = grad;
  ctx.lineWidth = thickness;
  ctx.stroke();

  // Subtle sheen highlight on top of rope
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y - thickness * 0.25);
  for (let i = 1; i < points.length - 1; i++) {
    const mx = (points[i].x + points[i + 1].x) / 2;
    const my = (points[i].y + points[i + 1].y) / 2 - thickness * 0.25;
    ctx.quadraticCurveTo(points[i].x, points[i].y - thickness * 0.25, mx, my);
  }
  ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y - thickness * 0.25);
  const sheenGrad = ctx.createLinearGradient(0, 0, ctx.canvas.width, 0);
  sheenGrad.addColorStop(0,   'rgba(80,80,80,0)');
  sheenGrad.addColorStop(0.3, 'rgba(80,80,80,0.3)');
  sheenGrad.addColorStop(0.5, 'rgba(100,100,100,0.4)');
  sheenGrad.addColorStop(0.7, 'rgba(80,80,80,0.3)');
  sheenGrad.addColorStop(1,   'rgba(80,80,80,0)');
  ctx.strokeStyle = sheenGrad;
  ctx.lineWidth = thickness * 0.3;
  ctx.stroke();

  // Braid twist marks
  for (let i = 1; i < points.length - 1; i += 2) {
    const p = points[i];
    const angle = Math.atan2(
      points[Math.min(i + 1, points.length - 1)].y - points[Math.max(i - 1, 0)].y,
      points[Math.min(i + 1, points.length - 1)].x - points[Math.max(i - 1, 0)].x
    );
    const perp = angle + Math.PI / 2;
    const hw = thickness * 0.4;
    ctx.beginPath();
    ctx.moveTo(p.x + Math.cos(perp) * hw, p.y + Math.sin(perp) * hw);
    ctx.lineTo(p.x - Math.cos(perp) * hw, p.y - Math.sin(perp) * hw);
    ctx.strokeStyle = 'rgba(0,0,0,0.5)';
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }

  // Gold flecks / specs scattered along the rope
  for (let f = 0; f < FLECK_OFFSETS.length / 3; f++) {
    const tPos = FLECK_OFFSETS[f * 3];       // 0-1 along rope
    const perpFactor = FLECK_OFFSETS[f * 3 + 1] - 0.5; // -0.5 to 0.5
    const sizeFactor = FLECK_OFFSETS[f * 3 + 2];        // 0-1

    // Find the point along the rope at tPos
    const idx = tPos * (points.length - 1);
    const i0 = Math.floor(idx);
    const i1 = Math.min(i0 + 1, points.length - 1);
    const frac = idx - i0;
    const px = points[i0].x + (points[i1].x - points[i0].x) * frac;
    const py = points[i0].y + (points[i1].y - points[i0].y) * frac;

    // Offset perpendicular to rope
    const angle2 = Math.atan2(
      points[i1].y - points[i0].y,
      points[i1].x - points[i0].x
    );
    const perp2 = angle2 + Math.PI / 2;
    const fleckX = px + Math.cos(perp2) * perpFactor * thickness;
    const fleckY = py + Math.sin(perp2) * perpFactor * thickness;

    const radius = (0.8 + sizeFactor * 1.4) * (thickness / 2.5);

    // Gold fleck — small glowing dot
    const fleckGrad = ctx.createRadialGradient(fleckX, fleckY, 0, fleckX, fleckY, radius * 2);
    fleckGrad.addColorStop(0,   'rgba(255, 215, 60, 0.95)');
    fleckGrad.addColorStop(0.4, 'rgba(212, 175, 55, 0.7)');
    fleckGrad.addColorStop(1,   'rgba(180, 130, 20, 0)');

    ctx.beginPath();
    ctx.arc(fleckX, fleckY, radius * 2, 0, Math.PI * 2);
    ctx.fillStyle = fleckGrad;
    ctx.fill();

    // Bright center of fleck
    ctx.beginPath();
    ctx.arc(fleckX, fleckY, radius * 0.6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 240, 120, 0.9)';
    ctx.fill();
  }

  ctx.restore();
}

// ─── Component ────────────────────────────────────────────────────────────────
interface GoldRopeDividerProps {
  height?: number;
  thickness?: number;
  className?: string;
}

export default function GoldRopeDivider({
  height = 18,
  thickness = 2.5,
}: GoldRopeDividerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const stateRef = useRef<{ points: Point[]; sticks: Stick[]; time: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const baseY = H / 2;
    const NUM_POINTS = 36;
    const segLen = W / (NUM_POINTS - 1);

    const { points, sticks } = buildRope(NUM_POINTS, W, baseY, segLen);
    stateRef.current = { points, sticks, time: 0 };

    const loop = () => {
      const state = stateRef.current!;
      state.time += 1;

      updateRope(state.points, state.sticks, 0.04, 0.985, W, baseY, state.time);

      ctx.clearRect(0, 0, W, H);
      drawRope(ctx, state.points, thickness);

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [thickness]);

  // Resize canvas to match container
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.round(entry.contentRect.width);
        if (canvas.width !== w) {
          canvas.width = w;
          const H = canvas.height;
          const baseY = H / 2;
          const NUM_POINTS = 36;
          const segLen = w / (NUM_POINTS - 1);
          const { points, sticks } = buildRope(NUM_POINTS, w, baseY, segLen);
          stateRef.current = { points, sticks, time: stateRef.current?.time ?? 0 };
        }
      }
    });
    ro.observe(canvas.parentElement ?? canvas);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      style={{
        width: '100%',
        height: `${height}px`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'visible',
        position: 'relative',
        zIndex: 10,
      }}
    >
      {/* 50% width centered wrapper */}
      <div style={{ width: '50%', height: `${height}px`, position: 'relative' }}>
        <canvas
          ref={canvasRef}
          width={700}
          height={height}
          style={{
            width: '100%',
            height: `${height}px`,
            display: 'block',
          }}
        />
      </div>
    </div>
  );
}
