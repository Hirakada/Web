"use client";

import { useEffect, useState } from "react";

export default function JournalProgressBar() {
  const [progress, setProgress] = useState(8);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((current) => {
        const increment =
          current < 30 ? 12 : current < 60 ? 7 : current < 80 ? 3 : 1;

        return Math.min(current + increment, 90);
      });
    }, 240);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      role="progressbar"
      aria-label="Loading Journal"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="pointer-events-none fixed inset-x-0 z-[51] h-0.5 bg-(--color-border)"
      style={{ top: "calc(var(--header-height) + 1px)" }}
    >
      <div
        className="h-full bg-(--color-primary) transition-[width] duration-300 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
