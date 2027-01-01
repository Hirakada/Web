"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Typed from "typed.js";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Icon } from "@iconify/react";
import { socialLinks } from "@hirakada/config";

import { HEADER_HEIGHT } from "@hirakada/ui";

import {
  SocialButton,
  SocialButtonGroup,
} from "@hirakada/ui";

const LaserFlow = dynamic(
  () => import("@/components/effects/LaserFlow"),
  { ssr: false }
);

export default function Hero() {
  const roleRef = useRef<HTMLSpanElement>(null);
  const [shouldLoadLaser, setShouldLoadLaser] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 20,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    let idleHandle: number | undefined;
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;

    const cancelScheduledLoad = () => {
      if (idleHandle !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
        idleHandle = undefined;
      }
      if (timeoutHandle !== undefined) {
        globalThis.clearTimeout(timeoutHandle);
        timeoutHandle = undefined;
      }
    };

    const updateLaserLoad = () => {
      cancelScheduledLoad();

      if (motionQuery.matches || !desktopQuery.matches) {
        setShouldLoadLaser(false);
        return;
      }

      const loadLaser = () => setShouldLoadLaser(true);
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(loadLaser, { timeout: 1000 });
      } else {
        timeoutHandle = globalThis.setTimeout(loadLaser, 150);
      }
    };

    updateLaserLoad();
    motionQuery.addEventListener("change", updateLaserLoad);
    desktopQuery.addEventListener("change", updateLaserLoad);

    return () => {
      cancelScheduledLoad();
      motionQuery.removeEventListener("change", updateLaserLoad);
      desktopQuery.removeEventListener("change", updateLaserLoad);
    };
  }, []);

  useEffect(() => {
    const element = roleRef.current;
    if (!element) return;

    const shouldReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (shouldReduceMotion) {
      element.textContent = "Digital Marketing";
      return;
    }

    let typed: Typed | null = null;
    const startTyping = () => {
      typed = new Typed(element, {
        strings: [
          "Digital Marketing",
          "Creative Content",
          "UI/UX Design",
          "Frontend Development",
        ],
        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 1000,
        loop: true,
        showCursor: false,
      });
    };

    const scheduleTyping =
      typeof window.requestIdleCallback === "function"
        ? () => window.requestIdleCallback(startTyping)
        : () => globalThis.setTimeout(startTyping, 150);

    const idleHandle = scheduleTyping();

    return () => {
      if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle as number);
      } else {
        globalThis.clearTimeout(idleHandle as number);
      }
      typed?.destroy();
    };
  }, []);

  return (
    <section
      className="
        hero-section
        relative
        flex
        w-full
        items-center
        justify-center
        overflow-hidden
        px-(--global-padding-x)
        text-center
      "
      style={{
        height: `calc(100dvh - ${HEADER_HEIGHT})`,
      }}
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
        pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
      }}
      onPointerLeave={() => {
        pointerX.set(0);
        pointerY.set(0);
      }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--color-primary)/10 blur-3xl"
        animate={{
          scale: [0.9, 1.08, 0.9],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <div
        className="
          pointer-events-none
          absolute
          inset-x-0
          bottom-10
          -z-10
          h-45
          md:h-60
          lg:h-80
          overflow-hidden
        "
      >
        {shouldLoadLaser && (
          <LaserFlow
            color="#585858"
            wispDensity={1}
            flowSpeed={0.45}
            verticalSizing={5}
            horizontalSizing={0.7}
            fogIntensity={0.5}
            fogScale={0.44}
            wispSpeed={19}
            wispIntensity={13.7}
            flowStrength={0.46}
            decay={3}
            horizontalBeamOffset={0}
            verticalBeamOffset={-0.5}
          />
        )}
      </div>

      <div
        className="
          relative
          z-10
          transition-all
          duration-700
          ease-[cubic-bezier(0.47,0,0.23,1.38)]
        "
      >
        <h2 className="greeting">Working across</h2>
        <h1
          className="
            role
            min-h-[clamp(1.75rem,4.5vw,2.5rem)]
            text-center
          "
        >
          <span
            ref={roleRef}
            aria-label="Digital Marketing, Creative Content, UI/UX Design, Frontend Development"
            className="
              auto-type
              inline-block
              min-w-[clamp(min-content,60vw,max-content)]
              max-w-full
              whitespace-normal
              wrap-break-word
              opacity-100
            "
          >
            Digital Marketing
          </span>
        </h1>
      </div>

      <motion.div
        className="pointer-events-none absolute bottom-8 right-[12%] z-10 hidden aspect-[4/5] w-[18rem] md:block"
        style={{
          perspective: 900,
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        <motion.div
          className="absolute inset-0 rounded-(--radius-2xl) border border-(--color-border-subtle) bg-(--color-surface-elevated) shadow-(--shadow-lg)"
          style={{ transform: "translateZ(-24px)" }}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute inset-4 overflow-hidden rounded-(--radius-card)"
          style={{ transform: "translateZ(28px)" }}
        >
          <Image
            src="/img/profile.webp"
            alt="Hizkya Raka Priananda"
            fill
            sizes="288px"
            className="object-cover object-top"
            priority
          />
        </motion.div>
      </motion.div>

      <div
        className="
          mt-4
          transition-all
          duration-700
          delay-300
          ease-[cubic-bezier(0.47,0,0.23,1.38)]
        "
      >
        <SocialButtonGroup
          className="
            social-list
            mx-auto
            flex
            w-fit
            items-center
            justify-center
            gap-4.5
          "
        >
          {socialLinks.map((social) => (
            <SocialButton
              key={social.label}
              href={social.href}
              label={social.label}
              icon={
                <Icon
                  icon={social.icon}
                  width="24"
                  height="24"
                />
              }
            />
          ))}
        </SocialButtonGroup>
      </div>
    </section>
  );
}
