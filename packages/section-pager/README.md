# @ching4098/section-pager

A React hook for pages made of full-screen sections. Each wheel gesture or key press moves exactly one section. A wipe in the next section's background colour covers the screen, the page jumps while it is hidden, and the wipe pulls away, so the visitor never sees a half-scrolled frame.

```jsx
import { useSectionPager } from "@ching4098/section-pager";

const IDS = ["home", "work", "contact"];

function App() {
  const goTo = useSectionPager(IDS, { reduceMotion: false });
  return <button onClick={() => goTo("contact")}>Contact</button>;
}
```

- Keys: arrows, Page Up and Page Down, Space and Shift+Space, Home and End. The hook ignores keys typed in form fields and keys another handler already used.
- A section taller than the screen scrolls in screen-sized steps before the pager moves on.
- Touch devices keep native scroll snapping.
- With `reduceMotion: true` the page jumps without the wipe.

After each move the hook fires `PAGER_LAND_EVENT` on `window`. The wipe element has the id `WIPE_ID`. Both are exported, so other code can react to a landing or skip the wipe.
