"use client";

import { useEffect, useState } from "react";

interface Props {
  value: number;
  decimals?: number;
  /** Milliseconds before counting starts, to line up with the card sliding in. */
  delay?: number;
}

const DURATION = 800;

/** Counts from 0 up to `value` once on screen open; shows the final value straight away when motion is reduced. */
export function CountUp({ value, decimals = 0, delay = 0 }: Props) {
  // Start from the final value so the prerendered HTML is already correct.
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / DURATION));
      setShown(value * (1 - (1 - p) ** 3)); // ease-out: fast first, settles gently
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, delay]);

  const fmt = new Intl.NumberFormat("vi-VN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  // An invisible copy of the final value reserves its width, so the unit next to it does not jump while counting.
  return (
    <span className="inline-grid">
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {fmt.format(value)}
      </span>
      <span className="col-start-1 row-start-1">{fmt.format(shown)}</span>
    </span>
  );
}
