"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Typed from "typed.js";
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
      "
      style={{
        height: `calc(100dvh - ${HEADER_HEIGHT})`,
      }}
    >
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
          grid
          w-full
          max-w-(--container-width)
          items-center
          md:grid-cols-[1.08fr_0.92fr]
          transition-all
          duration-700
          ease-[cubic-bezier(0.47,0,0.23,1.38)]
        "
      >
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-(--text-muted)">
            Working across
          </p>
          <h1 className="mt-4 max-w-3xl font-[var(--font-heading)] text-5xl font-medium leading-[0.92] tracking-[-0.055em] text-(--text-heading) sm:text-6xl md:text-8xl">
            <span
              ref={roleRef}
              aria-label="Digital Marketing, Creative Content, UI/UX Design, Frontend Development"
              className="auto-type inline-block max-w-full"
            >
              Digital Marketing
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-(--text-medium-emphasis)">
            Building thoughtful digital experiences across marketing, content,
            interface design, and frontend development.
          </p>
          <SocialButtonGroup
            className="mt-8 flex w-fit items-center gap-4.5"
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

        <div className="relative hidden min-h-[34rem] items-end justify-center md:flex">
          <div className="absolute inset-x-10 bottom-0 top-10 rounded-(--radius-2xl) border border-(--color-border-subtle) bg-(--color-surface-elevated) shadow-(--shadow-lg)" />
          <Image
            src="/img/profile.webp"
            alt="Hizkya Raka Priananda"
            width={768}
            height={1024}
            priority
            sizes="(min-width: 768px) 42vw, 100vw"
            className="relative z-10 h-full max-h-[34rem] w-auto object-contain object-bottom"
          />
        </div>
      </div>


    </section>
  );
}