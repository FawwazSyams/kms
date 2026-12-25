"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Direction = "up" | "down" | "left" | "right" | "none";

const offset = (direction: Direction, distance: number) => {
  switch (direction) {
    case "up":
      return { y: distance };
    case "down":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
    default:
      return {};
  }
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  id?: string;
  direction?: Direction;
  distance?: number;
  delay?: number;
  duration?: number;
  /** Seberapa banyak elemen harus terlihat sebelum animasi berjalan (0–1) */
  amount?: number;
  as?: "div" | "section" | "article" | "li";
}

/** Animasi muncul (fade + geser) saat elemen masuk viewport ketika di-scroll. */
export function Reveal({
  children,
  className,
  id,
  direction = "up",
  distance = 32,
  delay = 0,
  duration = 0.7,
  amount = 0.15,
  as = "div",
}: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      id={id}
      className={className}
      initial={{ opacity: 0, ...offset(direction, distance) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: easeCurve }}
    >
      {children}
    </Component>
  );
}

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

export const revealItemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeCurve } },
};

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  amount?: number;
  as?: "div" | "ol" | "ul";
}

/** Kontainer stagger: anak-anak `RevealItem` muncul bergantian saat di-scroll. */
export function RevealGroup({ children, className, amount = 0.12, as = "div" }: RevealGroupProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      variants={groupVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </Component>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Component = motion[as];
  return (
    <Component className={className} variants={revealItemVariants}>
      {children}
    </Component>
  );
}
