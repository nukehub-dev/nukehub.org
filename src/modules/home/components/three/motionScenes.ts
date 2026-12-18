type Context = CanvasRenderingContext2D;
interface Frame {
  ctx: Context;
  width: number;
  height: number;
  light: boolean;
  ink: string;
  time: number;
  progress: number;
}

const turn = Math.PI * 2;
// Keep the distribution identical across redraws, resizes and theme changes.
function makeStars(count: number) {
  let seed = 17;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: count }, () => ({
    x: random(),
    y: random(),
    size: random(),
    phase: random(),
  }));
}
const stars = makeStars(1100);
const sky = stars.slice(0, 540);

function glow(
  ctx: Context,
  x: number,
  y: number,
  radius: number,
  color: string,
  opacity: number,
  scaleY = 1,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, scaleY);
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, color + "00");
  ctx.globalAlpha = opacity;
  ctx.fillStyle = gradient;
  ctx.fillRect(-radius, -radius, 2 * radius, 2 * radius);
  ctx.restore();
}

function dot(ctx: Context, x: number, y: number, r: number, opacity: number) {
  ctx.globalAlpha = opacity;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, turn);
  ctx.fill();
}

function stroke(ctx: Context, opacity: number, width: number, color: string) {
  ctx.globalAlpha = opacity;
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
}

// Draw progressively shorter dashes on the existing Bézier. Their shared tip
// tracks the curve at constant speed without a sprite or a moving shadow.
function traceSignal({ ctx, height, ink, light, time }: Frame) {
  const scale = Math.max(0.72, height / 665);
  // Normalized arc length for the globe's fixed 1.13:1 aspect ratio.
  const length = height * 0.72422;
  const tail = 0.225 * length;
  const head = ((0.32 + time / 4.8) % 1) * (length + tail);
  const accent = light ? `color-mix(in srgb, ${ink} 66%, #081926)` : ink;
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 18; i++) {
    const p = i / 18;
    ctx.setLineDash([tail * (1 - p), length * 3]);
    ctx.lineDashOffset = tail * (1 - p) - head;
    stroke(ctx, 0.08 + 0.55 * p, scale * (1.6 + 2.6 * p), accent);
  }
  ctx.setLineDash([tail * 0.23, length * 3]);
  ctx.lineDashOffset = tail * 0.23 - head + 2 * scale;
  stroke(ctx, 0.98, 1.45 * scale, "white");
  ctx.restore();
}

// Precompute latitude rings on a unit sphere. Both hemispheres stay visible.
const points = Array.from({ length: 63 }, (_, row) => {
  const latitude = ((row - 31) * Math.PI) / 64;
  const radius = Math.cos(latitude);
  const count = Math.ceil(146 * radius);
  return Array.from({ length: count }, (_, i) => ({
    x: radius * Math.cos((turn * i) / count),
    y: Math.sin(latitude),
    z: radius * Math.sin((turn * i) / count),
  }));
}).flat();

export function drawGlobe(frame: Frame) {
  const { ctx, width: w, height: h, ink, light, time } = frame;
  const r = h * 0.365;
  ctx.translate(w / 2, h / 2);
  glow(ctx, 0, 0, r * 1.35, ink, light ? 0.16 : 0.17);
  ctx.fillStyle = ink;
  for (const star of sky) {
    const x = (star.x - 0.5) * w,
      y = (star.y - 0.5) * h;
    const fade = Math.max(0, 1 - (x * x + y * y) / (w * w * 0.25));
    dot(
      ctx,
      x,
      y,
      star.size ** 4 * 1.7 + 0.3,
      (0.4 + 0.24 * Math.sin(time + star.phase * 10)) * fade,
    );
  }
  ctx.save();
  ctx.rotate(-0.43);
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(
      0,
      0,
      r * (1.45 - i * 0.08),
      r * (0.32 + i * 0.055),
      0.04 * i,
      0,
      turn,
    );
    stroke(ctx, i === 0 ? 0.55 : 0.23, 0.65, ink);
  }
  ctx.restore();

  const cos = Math.cos(time * 0.055),
    sin = Math.sin(time * 0.055);
  const size = Math.max(0.7, r * 0.0055);
  for (const point of points) {
    const x = point.x * cos - point.z * sin;
    const z = point.x * sin + point.z * cos;
    const y = point.y * 0.975 - z * 0.222;
    const depth = z * 0.975 + point.y * 0.222;
    dot(
      ctx,
      (x * 0.92 + y * 0.392) * r,
      (y * 0.92 - x * 0.392) * r,
      depth > 0 ? size : size * 0.66,
      depth > 0 ? 0.16 + 0.58 * (1 - depth) ** 2 : 0.085,
    );
  }
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, turn);
  stroke(ctx, 0.58, 0.8, ink);
  ctx.setLineDash([1, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.09, 0, turn);
  stroke(ctx, 0.54, 1.4, ink);
  ctx.setLineDash([]);

  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-w * 0.25, h * 0.125);
    ctx.bezierCurveTo(
      -w * 0.18,
      h * (-0.22 + i * 0.045),
      w * 0.11,
      h * (-0.21 + i * 0.026),
      w * 0.25,
      -h * 0.125,
    );
    stroke(ctx, i === 0 ? 1 : 0.36, i === 0 ? 1.7 : 0.8, ink);
    if (i === 0) traceSignal(frame);
  }
  for (const sign of [-1, 1]) {
    const x = sign * w * 0.25,
      y = -sign * h * 0.125;
    glow(ctx, x, y, 44, ink, 0.68);
    ctx.fillStyle = ink;
    dot(ctx, x, y, 6, 1);
    ctx.fillStyle = "white";
    dot(ctx, x, y, 3.8, 1);
    ctx.beginPath();
    ctx.arc(x, y, 14 + Math.sin(time * 2) * 2, 0, turn);
    stroke(ctx, 0.8, 1, ink);
  }
}

export function drawHorizon({
  ctx,
  width: w,
  height: h,
  ink,
  light,
  time,
  progress,
}: Frame) {
  const base = h - Math.min(185, h * 0.185) + progress * 85;
  const rise = Math.min(174, w * 0.155);
  const curve = (x: number) => base + rise * (2 * x - 1) ** 2;
  glow(
    ctx,
    w / 2,
    base,
    w * 0.71,
    ink,
    light ? 0.2 : 0.31,
    Math.min(0.95, (h * 0.52) / w),
  );
  ctx.globalCompositeOperation = light ? "source-over" : "lighter";
  ctx.fillStyle = ink;
  for (const star of stars) {
    const distance =
      ((star.y + time * 0.016 * (1 + star.size)) % 1) ** 2 * h * 0.73;
    const fade = 1 - distance / (h * 0.49);
    if (fade > 0)
      dot(
        ctx,
        star.x * w,
        curve(star.x) - distance,
        star.size ** 5 * 1.45 + 0.32,
        (light ? 0.65 : 0.95) * star.phase * fade,
      );
  }
  // Layer fine filaments around a brighter, continuous arc.
  for (let i = 0; i < 110; i++) {
    const p = i / 110,
      phase = i * 1.91 + time * 0.55;
    const amplitude = 8 + p ** 3 * Math.min(95, w * 0.078);
    ctx.beginPath();
    for (let j = 0; j <= 200; j++) {
      const x = j / 200;
      const wave =
        Math.sin(x * 13 + phase) * 0.6 +
        Math.sin(2.6 * x + phase) * 0.6 +
        Math.sin(x * 42 + phase * 2) * 0.13;
      const offset = amplitude * wave * (0.26 + Math.abs(x - 0.5) * 1.95);
      ctx.lineTo(w * x, curve(x) + offset);
    }
    stroke(
      ctx,
      (light ? 0.16 : 0.18) * (1 - 0.69 * p),
      0.48 + 0.38 * (1 - p),
      ink,
    );
  }
  for (let i = 0; i <= 46; i++) {
    const x = i / 46;
    glow(ctx, x * w, curve(x), w / 18, ink, 0.13, Math.min(1, 770 / w));
  }
  ctx.beginPath();
  ctx.moveTo(0, curve(0));
  ctx.quadraticCurveTo(w / 2, base - rise, w, curve(1));
  stroke(ctx, 0.96, 1.6, light ? ink : "white");
  const x = 0.5 + 0.09 * Math.sin(time * 0.4);
  glow(ctx, w * x, curve(x), Math.min(w * 0.37, 260), ink, 0.5, 0.24);
  glow(ctx, w * x, curve(x), 80, "#ffffff", 0.86, 0.27);
}
