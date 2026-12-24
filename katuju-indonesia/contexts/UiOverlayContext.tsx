"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface UiOverlayContextValue {
  overlayCount: number;
  isOverlayOpen: boolean;
  pushOverlay: () => void;
  popOverlay: () => void;
}

const UiOverlayContext = createContext<UiOverlayContextValue | undefined>(
  undefined
);

export function UiOverlayProvider({ children }: { children: ReactNode }) {
  const [overlayCount, setOverlayCount] = useState(0);

  const pushOverlay = () => setOverlayCount((prev) => prev + 1);
  const popOverlay = () => setOverlayCount((prev) => Math.max(0, prev - 1));

  return (
    <UiOverlayContext.Provider
      value={{
        overlayCount,
        isOverlayOpen: overlayCount > 0,
        pushOverlay,
        popOverlay,
      }}
    >
      {children}
    </UiOverlayContext.Provider>
  );
}

export function useUiOverlay(): UiOverlayContextValue {
  const ctx = useContext(UiOverlayContext);
  if (!ctx) {
    throw new Error("useUiOverlay must be used within a UiOverlayProvider");
  }
  return ctx;
}
