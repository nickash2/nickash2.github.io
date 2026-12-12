import { forecast } from "../lib/forecast";

const width = 840;
const height = 550;
const series = Object.values(forecast);
const hours = series[0].length;
const stations = [
  { x: 0.53, z: 0.27, rise: 205, spread: 0.115 },
  { x: 0.24, z: 0.48, rise: 130, spread: 0.105 },
  { x: 0.76, z: 0.57, rise: 147, spread: 0.112 },
];

// A perspective field of points. Each station drives a hill, with the
// space between them interpolated for the illustration, not a map.
function point(x: number, z: number) {
  const offset = Math.sin(z * 8 + x * 4) * 0.039 + Math.sin(x * 13 + z * 7) * 0.016;
  const [a, b, c] = stations.map((station) => {
    const dx = (x - station.x + offset + 0.023) / station.spread;
    const dz = (z - station.z + 0.08 * Math.sin(x * 12 + z * 4)) / 0.175;
    return Math.exp(-0.5 * (dx * dx + dz * dz)) * station.rise;
  });
  const fade = Math.max(0, Math.min(1, x * 6, (1 - x) * 6, z * 7, (1 - z) * 7));
  const phase = x * 10 + z * 4 + Math.sin(z * 9 + x * 8);
  const ripple = x * 26 - z * 17 + Math.cos(x * 10 - z * 7) * 2.2;
  return {
    x: width * (0.5 + (x - 0.5) * (0.93 + 0.23 * z) + (z - 0.5) * 0.12),
    y: 242 + z * 260 + (x - 0.5) * 38,
    a,
    b,
    c,
    fade,
    z,
    waveX: 24 * Math.sin(phase),
    waveY: 24 * Math.cos(phase),
    curlX: 10 * Math.cos(ripple),
    curlY: 10 * Math.sin(ripple),
    opacity: 1,
    size: 1,
  };
}

function createMesh() {
  const points = [];
  let seed = 41;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let j = 0; j < 104; j++) {
    for (let i = 0; i < 215; i++) {
      const p = point(i / 214, j / 103);
      const dust = random() < 0.095;
      const scatter = dust ? random() ** 2 * 86 : 0;
      p.x += (random() - 0.5) * (0.7 + scatter * 0.6);
      p.y += (random() - 0.5) * 1.2 - scatter;
      const edgeFade = Math.max(0, Math.min(1, p.x / 118, (width - p.x) / 110));
      p.opacity = p.fade * edgeFade * (dust ? 0.18 + random() * 0.55 : 0.65 + random() * 0.35);
      p.size = (0.85 + random() * 1.35) * (0.85 + p.z * 0.35);
      if (p.opacity > 0.01) points.push(p);
    }
  }
  return points;
}

const palette = [
  [39, 39, 133],
  [63, 67, 220],
  [113, 87, 255],
  [147, 122, 255],
  [77, 156, 255],
  [111, 204, 255],
  [208, 236, 255],
];

function color(position: number) {
  const k = position * (palette.length - 1);
  const a = palette[Math.floor(k)];
  const b = palette[Math.ceil(k)];
  return a.map((value, i) => Math.round(value + (b[i] - value) * (k % 1)));
}

// Rasterize into a single buffer. Thousands of translucent canvas draw calls
// per frame are particularly expensive on devices without GPU acceleration.
function dot(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  x: number,
  y: number,
  radius: number,
  rgb: number[],
  opacity: number,
) {
  const edge = radius + 0.5;
  if (x < edge || x >= width - edge || y < edge || y >= height - edge) return;
  for (let j = Math.ceil(y - edge); j <= y + edge; j++) {
    for (let i = Math.ceil(x - edge); i <= x + edge; i++) {
      const coverage = edge - Math.sqrt((i - x) ** 2 + (j - y) ** 2);
      if (coverage <= 0) continue;
      const offset = (j * width + i) * 4;
      const alpha = opacity * Math.min(1, coverage);
      if (!data[offset + 3]) {
        data[offset] = rgb[0];
        data[offset + 1] = rgb[1];
        data[offset + 2] = rgb[2];
        data[offset + 3] = 255 * alpha;
        continue;
      }
      const old = data[offset + 3] / 255;
      const sum = Math.min(1, old + alpha);
      data[offset] = (rgb[0] * alpha + data[offset] * old) / sum;
      data[offset + 1] = (rgb[1] * alpha + data[offset + 1] * old) / sum;
      data[offset + 2] = (rgb[2] * alpha + data[offset + 2] * old) / sum;
      data[offset + 3] = 255 * sum;
    }
  }
}

const mesh = createMesh();
const colors = Array.from({ length: 128 }, (_, i) => color(i / 127));

// Pin each label to the visible ridge at its station's horizontal position.
const pins = stations.map(({ x, z }) => {
  const center = point(x, z).x;
  return Array.from({ length: 60 }, (_, j) => {
    const row = 0.13 + (0.74 * j) / 59;
    const column = 0.5 + (center / width - 0.5 - (row - 0.5) * 0.12) / (0.93 + 0.23 * row);
    return point(column, row);
  });
});

export interface Frame {
  hour: number;
  resolution: number;
}

export type Pins = { x: number; y: number }[];

export function createRenderer(canvas: HTMLCanvasElement | OffscreenCanvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No 2D context for the forecast");
  let pixels: ImageData;
  return ({ hour, resolution }: Frame): Pins => {
    if (!pixels || resolution !== canvas.width) {
      canvas.width = resolution;
      canvas.height = Math.round((resolution * height) / width);
      pixels = ctx.createImageData(canvas.width, canvas.height);
    }
    const markers = drawTerrain(hour, pixels);
    ctx.putImageData(pixels, 0, 0);
    return markers;
  };
}

// Tie the waves to the hour so the slider is repeatable and the loop closes
// without a jump. Interpolate consecutive samples between hour marks.
function drawTerrain(hour: number, pixels: ImageData) {
  const phase = ((hour - 10) / hours) * Math.PI * 2;
  const base = Math.floor(hour);
  const values = series.map((samples, i) => {
    const value = samples[base] + (samples[(base + 1) % hours] - samples[base]) * (hour - base);
    return 0.68 + ((0.32 * value) / stations[i].rise) * 6;
  });
  const [amsterdam, rotterdam, utrecht] = values;
  const cos = Math.cos(phase * 7),
    sin = Math.sin(phase * 7);
  const rippleCos = Math.cos(phase * 10),
    rippleSin = Math.sin(phase * 10);
  const elevation = (p: ReturnType<typeof point>) =>
    p.a * amsterdam +
    p.b * rotterdam +
    p.c * utrecht +
    p.waveX * cos +
    p.waveY * sin +
    p.curlX * rippleCos +
    p.curlY * rippleSin;
  const { data, width: w, height: h } = pixels;
  data.fill(0);
  const scale = w / width;
  for (const p of mesh) {
    const rise = elevation(p);
    const tint = Math.min(1, Math.max(0, 0.28 + rise / 260 - p.z * 0.13));
    const size = p.size * (1 + tint * 0.42);
    dot(
      data,
      w,
      h,
      p.x * scale,
      (p.y - rise) * scale,
      size * scale * 0.58,
      colors[Math.floor(127 * tint)],
      p.opacity * (0.6 + tint * 0.4),
    );
  }

  return pins.map((column) => {
    const peak = Math.min(...column.map((p) => p.y - elevation(p)));
    return { x: column[0].x / width, y: (peak + 6) / height };
  });
}
