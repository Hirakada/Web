"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface Principle {
  title: string;
  description: string;
}

export interface PrinciplesProps {
  principles: readonly Principle[];
}

export function Principles({
  principles,
}: PrinciplesProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const principlesLengthRef = useRef(principles.length);
  const reduceMotionRef = useRef(Boolean(reduceMotion));

  useEffect(() => {
    principlesLengthRef.current = principles.length;
    reduceMotionRef.current = Boolean(reduceMotion);
  });

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (
        reduceMotionRef.current ||
        principlesLengthRef.current <= 1
      ) {
        return;
      }

      setActiveIndex(
        (current) => (current + 1) % principlesLengthRef.current,
      );
    }, 7200);

    return () => window.clearInterval(interval);
  });

  const activePrinciple = principles[activeIndex];

  if (!activePrinciple) {
    return null;
  }

  return (
    <section className="flex w-full items-start px-(--global-padding-x) py-section">
      <div className="w-full">
        <div className="relative grid min-h-56 items-center overflow-hidden rounded-(--radius-2xl) border border-(--color-border-subtle) bg-(--color-surface) shadow-(--shadow-base) lg:grid-cols-[240px_minmax(0,1fr)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[length:200%_200%] opacity-90"
            style={{
              backgroundImage: [
                "linear-gradient(rgba(var(--color-primary-rgb),0.07) 1px, transparent 1px)",
                "linear-gradient(90deg, rgba(var(--color-primary-rgb),0.07) 1px, transparent 1px)",
                "radial-gradient(circle at 20% 30%, rgba(var(--color-primary-rgb),0.08), transparent 36%)",
                "radial-gradient(circle at 78% 68%, rgba(var(--color-secondary-rgb),0.06), transparent 34%)",
              ].join(", "),
              backgroundSize: "24px 24px, 24px 24px, 100% 100%, 100% 100%",
              animation: "principles-gradient 14s ease-in-out infinite",
            }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activePrinciple.title}
              aria-hidden="true"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={reduceMotion ? false : { opacity: 1, scale: 1 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.08 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0"
            >
              {activeIndex === 0 ? (
                <>
                  <div className="absolute -right-12 top-8 h-40 w-40 rounded-full border-[18px] border-(--color-blue)/35" />
                  <div className="absolute right-8 top-20 h-3 w-24 rotate-45 rounded-full bg-(--color-blue)/45" />
                  <div className="absolute bottom-6 left-[32%] h-20 w-20 rounded-[1.5rem] bg-(--color-surface)" />
                </>
              ) : activeIndex === 1 ? (
                <>
                  <div className="absolute -left-10 top-10 h-36 w-36 rounded-[2.5rem] bg-(--color-green)/35">
                    <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--color-surface)" />
                  </div>
                  <div className="absolute bottom-4 right-[18%] h-20 w-20 rounded-full border-[10px] border-(--color-green)/35" />
                </>
              ) : (
                <>
                  <div className="absolute right-8 top-5 h-44 w-44 rounded-t-full rounded-b-[2.5rem] bg-(--color-yellow)/35">
                    <div className="absolute bottom-7 left-1/2 h-16 w-3 -translate-x-1/2 rounded-full bg-(--color-surface)" />
                  </div>
                  <div className="absolute bottom-5 left-[28%] h-28 w-28 rounded-[2rem] bg-(--color-surface)" />
                  <div className="absolute -bottom-6 right-[34%] h-16 w-16 rounded-full bg-(--color-red)/35" />
                </>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 flex min-h-56 items-center px-6">
            <h2 className="text-display">
              Keep moving.
            </h2>
          </div>

          <div className="relative z-10 flex min-h-56 min-w-0 items-center overflow-hidden px-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePrinciple.title}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={reduceMotion ? false : { opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-xl text-left lg:ml-auto lg:text-right"
              >
                <motion.h3
                  initial={reduceMotion ? false : { opacity: 0, y: -18 }}
                  animate={reduceMotion ? false : { opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="text-2xl font-semibold tracking-tight md:text-3xl"
                >
                  {activePrinciple.title}
                </motion.h3>
                <motion.p
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={reduceMotion ? false : { opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-2 max-w-xl text-base leading-7 text-(--text-medium-emphasis)"
                >
                  {activePrinciple.description}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
