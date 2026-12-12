import { createDitherPattern } from "@ching4098/dither";

function bodyDensity(c, r) {
  const rowTop = 7;
  const rowBottom = 23;
  if (r < rowTop || r > rowBottom) return 0;
  const t = (r - rowTop) / (rowBottom - rowTop);
  const topHalfWidth = 8;
  const bottomHalfWidth = 5.5;
  const halfWidth = topHalfWidth + (bottomHalfWidth - topHalfWidth) * t;
  const dx = Math.abs(c - 12);
  if (dx > halfWidth) return 0;
  const edgeFade = 1 - dx / halfWidth;
  return Math.min(1, 0.55 + 0.45 * edgeFade);
}

function baseDensity(c, r) {
  const rx = 10.5;
  const ry = 2.2;
  const dx = (c - 12) / rx;
  const dy = (r - 25) / ry;
  const d = dx * dx + dy * dy;
  if (d > 1) return 0;
  return Math.min(1, 0.5 + 0.5 * (1 - d));
}

function handleDensity(c, r) {
  const cx = 20.5;
  const cy = 15;
  const outerR = 5.2;
  const innerR = 3;
  const dx = c - cx;
  const dy = r - cy;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist > outerR || dist < innerR) return 0;
  if (dx < -1) return 0;
  return 0.85;
}

function densityAt(c, r) {
  return Math.max(bodyDensity(c, r), baseDensity(c, r), handleDensity(c, r));
}

export const cupPattern = createDitherPattern({ cols: 26, rows: 34, density: densityAt, seed: 20260830 });
