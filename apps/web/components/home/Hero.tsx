"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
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
          md:grid-cols-[1fr_1.35fr_1fr]
          transition-all
          duration-700
          ease-[cubic-bezier(0.47,0,0.23,1.38)]
        "
      >
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-(--text-muted)">
            Working across
          </p>
          <h1 className="mt-4 max-w-3xl font-[var(--font-heading)] text-4xl font-medium leading-[0.92] tracking-[-0.055em] text-(--text-heading) sm:text-5xl">
            Creative
            <span className="block text-(--text-medium-emphasis)">Digital Work</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-(--text-medium-emphasis)">
            Building thoughtful digital experiences across marketing, content,
            interface design, and frontend development.
          </p>
        </div>

        <div className="relative flex min-h-[34rem] items-end justify-center">
          <Image
            src="/img/profile.webp"
            alt="Hizkya Raka Priananda"
            width={768}
            height={1024}
            priority
            sizes="(min-width: 768px) 42vw, 100vw"
            className="relative z-10 h-full max-h-[34rem] w-auto object-contain object-bottom"
          />
          <div className="absolute inset-x-0 bottom-0 z-20 text-center">
            <p className="font-[var(--font-heading)] text-xl font-semibold tracking-tight text-(--text-heading)">
              Hizkya Raka Priananda
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-(--text-muted)">
              Digital Business & Innovation
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-end text-right md:flex">
          {[
            "Digital Marketing",
            "Creative Content",
            "UI/UX Design",
            "Frontend Development",
          ].map((role) => (
            <p
              key={role}
              className="border-b border-(--color-border-subtle) font-[var(--font-heading)] text-lg font-medium text-(--text-high-emphasis)"
            >
              {role}
            </p>
          ))}
          <SocialButtonGroup className="mt-8 flex w-fit items-center gap-4.5">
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
      </div>


    </section>
  );
}