"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

const noopSubscribe = () => () => {};

/**
 * Seperti useReducedMotion, tetapi selalu `false` saat SSR dan render hidrasi
 * pertama, sehingga markup server dan klien identik (tanpa hydration mismatch).
 * Preferensi pengguna baru diterapkan setelah hidrasi selesai.
 */
export function useSafeReducedMotion(): boolean {
  const prefersReducedMotion = useReducedMotion();
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
  return hydrated && Boolean(prefersReducedMotion);
}
