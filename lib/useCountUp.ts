"use client";

import { useEffect, useState } from "react";

type UseCountUpOptions = {
  end: number;
  start?: number;
  duration?: number;
  trigger?: boolean;
};

export function useCountUp({
  end,
  start = 0,
  duration = 1600,
  trigger = true,
}: UseCountUpOptions) {
  const [value, setValue] = useState(start);

  useEffect(() => {
    if (!trigger) {
      setValue(start);
      return;
    }

    let raf = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(start + (end - start) * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end, start, duration, trigger]);

  return value;
}
