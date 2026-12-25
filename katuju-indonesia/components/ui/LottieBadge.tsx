"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { cn } from "@/lib/utils";

const LottieLightClient = dynamic(
  () => import("lottie-react").then((mod) => mod.LottieLight),
  { ssr: false }
);

export type LottieAssetName =
  | "aroma-steam"
  | "seal-check"
  | "retort-flow"
  | "rfq-success";

interface LottieBadgeProps {
  name: LottieAssetName;
  loop?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function LottieBadge({
  name,
  loop = false,
  className,
  ariaLabel,
}: LottieBadgeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useSafeReducedMotion();

  if (prefersReducedMotion) {
    if (name === "seal-check" || name === "rfq-success") {
      return (
        <div
          ref={containerRef}
          className={cn(
            "inline-flex items-center justify-center rounded-full border-2",
            name === "rfq-success"
              ? "border-wa-600 text-wa-600"
              : "border-gold-500 text-gold-500",
            className
          )}
          aria-hidden={!ariaLabel}
          aria-label={ariaLabel}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3/5 w-3/5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
      );
    }
    return <div ref={containerRef} className={className} aria-hidden="true" />;
  }

  return (
    <div
      ref={containerRef}
      className={cn("inline-flex items-center justify-center", className)}
      aria-hidden={!ariaLabel}
      aria-label={ariaLabel}
    >
      {isInView ? (
        <LottieLightClient
          src={`/lottie/${name}.json`}
          loop={loop}
          autoplay
          className="h-full w-full"
        />
      ) : null}
    </div>
  );
}
