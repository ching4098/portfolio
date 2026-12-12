export const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
].map((row) => row.map((v) => (v + 0.5) / 16));

function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(arr, seed) {
  const rand = mulberry32(seed);
  const result = arr.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// density(col, row) returns 0..1. A cell is lit when its density beats the
// Bayer threshold. revealRank[i] is cell i's place in a seeded reveal order.
export function createDitherPattern({ cols, rows, density, seed = 1 }) {
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const d = density(c, r);
      if (d <= 0) continue;
      if (d >= BAYER_4X4[r % 4][c % 4]) cells.push({ x: c, y: r });
    }
  }
  const revealRank = new Array(cells.length);
  seededShuffle(cells.map((_, i) => i), seed).forEach((cellIndex, rank) => {
    revealRank[cellIndex] = rank;
  });
  return { cols, rows, cells, revealRank };
}
