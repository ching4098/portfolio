# @ching4098/dither

Turn a shape into an ordered-dither pixel pattern, then use it in React as a mark that reveals pixel by pixel, a gauge that fills as the page scrolls, or a favicon that redraws with the scroll. The portfolio's coffee-cup gauge and tab icon use it.

## Build a pattern

Describe the shape as a density function that returns a value from 0 to 1 for each column and row. The 4×4 Bayer matrix decides which cells light up.

```js
import { createDitherPattern } from "@ching4098/dither";

const disc = createDitherPattern({
  cols: 16,
  rows: 16,
  density: (c, r) => Math.max(0, 1 - Math.hypot(c - 8, r - 8) / 8),
  seed: 42,
});
// { cols, rows, cells: [{ x, y }], revealRank: number[] }
```

`seed` sets the reveal order. The same seed always gives the same order. `BAYER_4X4` is exported too, for building your own patterns.

## Use it in React

The React parts need `react` and `framer-motion`.

```jsx
import { DitherMark, DitherGauge, useDitherFavicon } from "@ching4098/dither/react";

<DitherMark pattern={disc} label="Logo" className="h-16 w-16" />

<DitherGauge pattern={disc} className="w-11" dimClassName="fill-gray-300" fillClassName="fill-black" />

useDitherFavicon(disc, { filledColor: "#6B4228", emptyColor: "#C8955B" });
```

- `DitherMark` reveals its cells in seeded order and skips the animation when the visitor prefers reduced motion. Pass `animate={false}` to draw it at once. It draws in `currentColor`.
- `DitherGauge` draws the pattern twice. The full pattern starts in `fillClassName` and the dim copy shows through from the top as the page scrolls.
- `useDitherFavicon` redraws the tab icon at most every 150 ms while the page scrolls.

Run the tests with `npm test`.
