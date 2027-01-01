"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import Button from "../Button/Button";

export interface NavigationItem {
  label: string;
  href: string;
}

export interface SocialItem {
  label: string;
  href: string;
  icon: string;
}

export interface FooterProps {
  brand?: string;
  href?: string;
  startYear?: number;
  navigation?: readonly NavigationItem[];
  socials?: readonly SocialItem[];
}

export default function Footer({
  brand = "Hirakada",
  href = "/",
  startYear = new Date().getFullYear(),
  navigation = [],
  socials = [],
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const year =
    startYear === currentYear
      ? `${currentYear}`
      : `${startYear}–${currentYear}`;

  return (
      <motion.footer
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="border-t border-(--color-border-subtle) bg-(--color-surface)"
      >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-(--global-padding-x) py-10">
        {navigation.length > 0 && (
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              {navigation.map((item) => (
                <li key={`${item.label}-${item.href}`}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-500 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {socials.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-5"
          >
            {socials.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={
                  social.href.startsWith("http") ? "_blank" : undefined
                }
                rel={
                  social.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={social.label}
                whileHover={{ y: -2, scale: 1.05 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 20,
                }}
                className="text-neutral-500 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
              >
                <Icon icon={social.icon} className="h-5 w-5" />
              </motion.a>
            ))}
          </motion.div>
        )}

        <p className="text-center text-sm text-neutral-500">
          © {year}{" "}
          <Link
            href={href}
            className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            {brand}
          </Link>
        </p>
      </div>
    </motion.footer>
  );
}