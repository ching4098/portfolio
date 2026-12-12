import { useId } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// The pattern drawn twice: a dim copy, and a bright copy whose clip shrinks
// toward the bottom as the page scrolls, so the bright part drains away.
export function DitherGauge({ pattern, className = "", dimClassName = "", fillClassName = "" }) {
  const { cols, rows, cells } = pattern;
  const clipId = `dither-gauge-${useId().replace(/[^\w-]/g, "")}`;
  const { scrollYProgress } = useScroll();
  const clipHeight = useTransform(scrollYProgress, [0, 1], [rows, 0]);
  const clipY = useTransform(clipHeight, (h) => rows - h);

  return (
    <svg viewBox={`0 0 ${cols} ${rows}`} className={className} aria-hidden="true">
      <g className={dimClassName}>
        {cells.map((cell, i) => (
          <rect key={i} x={cell.x} y={cell.y} width={1} height={1} />
        ))}
      </g>
      <clipPath id={clipId}>
        <motion.rect x={0} width={cols} height={clipHeight} y={clipY} />
      </clipPath>
      <g className={fillClassName} clipPath={`url(#${clipId})`}>
        {cells.map((cell, i) => (
          <rect key={i} x={cell.x} y={cell.y} width={1} height={1} />
        ))}
      </g>
    </svg>
  );
}
