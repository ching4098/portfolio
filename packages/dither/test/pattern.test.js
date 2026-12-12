import { test } from "node:test";
import assert from "node:assert/strict";
import { createDitherPattern } from "../src/index.js";

const disc = (c, r) => Math.max(0, 1 - Math.hypot(c - 8, r - 8) / 8);

test("cells follow the density: none where it is zero, all where it is one", () => {
  const empty = createDitherPattern({ cols: 12, rows: 12, density: () => 0 });
  assert.equal(empty.cells.length, 0);
  const full = createDitherPattern({ cols: 12, rows: 12, density: () => 1 });
  assert.equal(full.cells.length, 144);
  const half = createDitherPattern({ cols: 12, rows: 12, density: () => 0.5 });
  assert.equal(half.cells.length, 72);
});

test("reveal order is a permutation that depends only on the seed", () => {
  const a = createDitherPattern({ cols: 16, rows: 16, density: disc, seed: 7 });
  const b = createDitherPattern({ cols: 16, rows: 16, density: disc, seed: 7 });
  const c = createDitherPattern({ cols: 16, rows: 16, density: disc, seed: 8 });
  assert.deepEqual([...a.revealRank].sort((x, y) => x - y), a.cells.map((_, i) => i));
  assert.deepEqual(a, b);
  assert.notDeepEqual(a.revealRank, c.revealRank);
});
