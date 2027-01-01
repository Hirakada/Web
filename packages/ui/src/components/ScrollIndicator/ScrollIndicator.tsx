"use client";

import { useEffect, useRef, useState } from "react";


export default function ScrollIndicator() {

  const [progress, setProgress] = useState(0);
  const [scrollable, setScrollable] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;
      const value =
        scrollHeight > 0
          ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100))
          : 0;

      setProgress(value);
      setScrollable(scrollHeight > 24);
    };

    let frame = 0;
    const handleScroll = () => {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        update();
        frame = 0;
      });
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (!draggingRef.current || !railRef.current) {
        return;
      }

      const bounds = railRef.current.getBoundingClientRect();
      const thumbHeight = 48;
      const usableHeight = Math.max(1, bounds.height - thumbHeight);
      const ratio = Math.min(
        1,
        Math.max(0, (event.clientY - bounds.top - thumbHeight / 2) / usableHeight),
      );
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      window.scrollTo({
        top: scrollHeight * ratio,
        behavior: "auto",
      });
    };

    const handlePointerUp = () => {
      draggingRef.current = false;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, []);

  if (!scrollable) {
    return null;
  }



  return (

    <div
      ref={railRef}
      role="scrollbar"
      aria-label="Page scroll"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      tabIndex={0}
      onPointerDown={(event) => {
        draggingRef.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          window.scrollBy({
            top: event.key === "ArrowDown" ? 96 : -96,
            behavior: "smooth",
          });
        }
      }}
      className="fixed inset-y-4 right-2 z-9999 w-3 cursor-grab touch-none rounded-(--radius-full) border border-(--color-border-subtle) bg-(--color-surface)/35 shadow-(--shadow-base) backdrop-blur-xl active:cursor-grabbing"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 h-12 w-2 -translate-x-1/2 -translate-y-1/2 rounded-(--radius-md) border border-(--color-border-strong) bg-(--color-primary)/80 shadow-(--glow-text-subtle)"
        style={{ top: `${progress}%` }}
      />
    </div>

  );

}