"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

interface CountUpProps {
  to: number;
  from?: number;
  duration?: number;
  delay?: number;
  prefix?: string;
  suffix?: string;
  /** Tanpa pemisah ribuan (mis. tahun 2017) */
  plain?: boolean;
  locale?: string;
  className?: string;
  onProgress?: (progress: number) => void;
}

/** Angka yang "menghitung" dari `from` ke `to` saat masuk viewport. */
export function CountUp({
  to,
  from = 0,
  duration = 1.8,
  delay = 0,
  prefix = "",
  suffix = "",
  plain = false,
  locale = "id-ID",
  className,
  onProgress,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(from, to, {
      duration: reduce ? 0 : duration,
      delay: reduce ? 0 : delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        setValue(v);
        onProgress?.(to === from ? 1 : (v - from) / (to - from));
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, from, to, duration, delay]);

  const rounded = Math.round(value);
  const text = plain ? String(rounded) : rounded.toLocaleString(locale);

  return (
    <span ref={ref} className={className}>
      {prefix}
      <span className="tabular-nums">{text}</span>
      {suffix}
    </span>
  );
}

/** Pecah string seperti "600rb+" / "2017" / "9" menjadi angka + sufiks. */
export function parseMetric(value: string): { num: number; suffix: string; isYear: boolean } | null {
  const m = value.match(/^([\d.,]+)(.*)$/);
  if (!m) return null;
  const num = Number(m[1].replace(/[.,]/g, ""));
  if (Number.isNaN(num)) return null;
  return { num, suffix: m[2], isYear: num >= 1900 && num <= 2100 && m[2] === "" };
}
