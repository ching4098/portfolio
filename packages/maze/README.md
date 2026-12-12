# @ching4098/maze

Random grid mazes and three search algorithms that record every step, so you can animate a search as well as read its result. It powers the maze race on the portfolio's Projects section.

```js
import { generateMaze, randomOpenCellPair, bfs, dijkstra, astar } from "@ching4098/maze";

const maze = generateMaze(16, 10);
const { start, goal } = randomOpenCellPair(maze);
const { path, visited } = astar(maze, start, goal);
```

Cells are numbered `y * cols + x`. `generateMaze` grows a spanning tree with randomized Prim's, then opens about 7% of the remaining walls so more than one route exists.

| Export | Returns |
| --- | --- |
| `generateMaze(cols, rows)` | `{ cols, rows, cells, neighborsOf(cell) }`. Each entry of `cells` is `{ N, E, S, W }`, with `true` for an open side. |
| `randomOpenCellPair(maze)` | `{ start, goal }`, two different cells. |
| `bfs`, `dijkstra`, `astar` `(maze, start, goal)` | `{ path, visited }`. `path` lists cells from start to goal. `visited` lists `{ cell, parent, frontier }` in the order the search expanded them. |
| `mazeToWallGrid(maze)` | `{ w, h, grid }`, a `(2·cols+1) × (2·rows+1)` grid. `true` marks a floor square, for drawing. |
| `cellPoint(cols, cell)` | The `{ x, y }` of a cell in wall-grid coordinates. |

Run the tests with `npm test`.
