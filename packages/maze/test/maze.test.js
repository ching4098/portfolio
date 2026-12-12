import { test } from "node:test";
import assert from "node:assert/strict";
import { generateMaze, randomOpenCellPair, mazeToWallGrid, cellPoint, bfs, dijkstra, astar } from "../src/index.js";

const COLS = 16;
const ROWS = 10;

function reachableFrom(maze, start) {
  const seen = new Set([start]);
  const stack = [start];
  while (stack.length) {
    for (const n of maze.neighborsOf(stack.pop())) {
      if (!seen.has(n)) {
        seen.add(n);
        stack.push(n);
      }
    }
  }
  return seen;
}

test("every cell is reachable and passages open both ways", () => {
  for (let run = 0; run < 20; run++) {
    const maze = generateMaze(COLS, ROWS);
    assert.equal(reachableFrom(maze, 0).size, COLS * ROWS);
    for (let cell = 0; cell < COLS * ROWS; cell++) {
      for (const n of maze.neighborsOf(cell)) assert.ok(maze.neighborsOf(n).includes(cell));
    }
  }
});

test("all three solvers find a valid shortest path of the same length", () => {
  for (let run = 0; run < 50; run++) {
    const maze = generateMaze(COLS, ROWS);
    const { start, goal } = randomOpenCellPair(maze);
    assert.notEqual(start, goal);
    const lengths = [bfs, dijkstra, astar].map((solve) => {
      const { path, visited } = solve(maze, start, goal);
      assert.equal(path[0], start);
      assert.equal(path.at(-1), goal);
      for (let i = 1; i < path.length; i++) assert.ok(maze.neighborsOf(path[i - 1]).includes(path[i]));
      assert.equal(visited.at(-1).cell, goal);
      return path.length;
    });
    assert.equal(new Set(lengths).size, 1, `path lengths differ: ${lengths}`);
  }
});

test("wall grid marks cell centres and open passages", () => {
  const maze = generateMaze(COLS, ROWS);
  const { w, h, grid } = mazeToWallGrid(maze);
  assert.equal(w, COLS * 2 + 1);
  assert.equal(h, ROWS * 2 + 1);
  const { x, y } = cellPoint(COLS, COLS + 1);
  assert.deepEqual({ x, y }, { x: 3, y: 3 });
  assert.equal(grid[y * w + x], true);
  assert.equal(grid[0], false);
});
