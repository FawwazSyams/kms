"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { RevealGroup } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const DRAG_THRESHOLD = 6;
const AUTOPLAY_MS = 4500;

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

function getLayout(el: HTMLElement) {
  const card = el.querySelector("li");
  if (!card?.parentElement) return null;
  const gap = parseFloat(getComputedStyle(card.parentElement).columnGap) || 0;
  const cardWidth = card.offsetWidth + gap;
  return { cardWidth, visible: Math.max(1, Math.floor((el.clientWidth + gap) / cardWidth)) };
}

/**
 * Deretan kartu yang bergeser otomatis dan bisa digeser manual: sentuh, trackpad, seret, atau panah.
 * Geser otomatis berhenti saat kursor atau fokus keyboard ada di slider, dan saat reduced motion aktif.
 */
export function CardSlider({ label, children }: { label: string; children: ReactNode }) {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const lastInteraction = useRef(0);
  const drag = useRef({ active: false, moved: false, startX: 0, startLeft: 0 });
  const [dragging, setDragging] = useState(false);
  const [edges, setEdges] = useState({ prev: false, next: true });

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const update = () => {
      const prev = el.scrollLeft > 4;
      const next = el.scrollLeft < el.scrollWidth - el.clientWidth - 4;
      setEdges((old) => (old.prev === prev && old.next === next ? old : { prev, next }));
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const el = scrollerRef.current;
    if (!root || !el) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canHover = window.matchMedia("(hover: hover)");
    let inView = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.3 }
    );
    observer.observe(root);

    const timer = window.setInterval(() => {
      const paused =
        !inView ||
        document.hidden ||
        reducedMotion.matches ||
        drag.current.active ||
        Date.now() - lastInteraction.current < AUTOPLAY_MS ||
        (canHover.matches && root.matches(":hover")) ||
        root.querySelector(":focus-visible") !== null;
      const layout = getLayout(el);
      if (paused || !layout) return;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + layout.cardWidth, behavior: "smooth" });
    }, AUTOPLAY_MS);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, []);

  const markInteraction = () => {
    lastInteraction.current = Date.now();
  };

  const step = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    const layout = el && getLayout(el);
    if (!el || !layout) return;
    el.scrollBy({
      left: direction * layout.visible * layout.cardWidth,
      behavior: scrollBehavior(),
    });
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current.moved = false;
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startLeft: e.currentTarget.scrollLeft,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state.active) return;
    const delta = e.clientX - state.startX;
    if (!state.moved) {
      if (Math.abs(delta) < DRAG_THRESHOLD) return;
      state.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
    }
    e.currentTarget.scrollLeft = state.startLeft - delta;
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state.active) return;
    state.active = false;
    if (!state.moved) return;

    // Snap mati selama diseret, jadi kartu terdekat dituju dengan halus sebelum snap aktif lagi
    const el = e.currentTarget;
    const cards = [...el.querySelectorAll("li")];
    const max = el.scrollWidth - el.clientWidth;
    const targets = cards.map((card) => Math.min(card.offsetLeft - cards[0].offsetLeft, max));
    const left = targets.reduce((best, x) =>
      Math.abs(x - el.scrollLeft) < Math.abs(best - el.scrollLeft) ? x : best
    );
    const finish = () => {
      if (!drag.current.active) setDragging(false);
    };
    if (Math.abs(left - el.scrollLeft) < 1) return finish();
    el.addEventListener("scrollend", finish, { once: true });
    window.setTimeout(finish, 700);
    el.scrollTo({ left, behavior: scrollBehavior() });
  };

  // Panah berada di tengah foto kartu (rasio 16:9), jadi tidak menutupi teks
  const arrowClass = (enabled: boolean) =>
    cn(
      "absolute top-[calc(0.5rem+min(82vw,330px)*9/32)] z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-900/15 bg-surface text-gold-900 transition-[opacity,background-color] duration-300",
      enabled
        ? "cursor-pointer hover:bg-gold-400 active:bg-gold-500"
        : "pointer-events-none opacity-0 focus-visible:opacity-50"
    );

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={label}
      className="relative"
      onPointerDown={markInteraction}
      onPointerUp={markInteraction}
      onTouchEnd={markInteraction}
      onWheel={markInteraction}
    >
      <div
        ref={scrollerRef}
        data-lenis-prevent-horizontal
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          // Lepas seretan di atas kartu tidak boleh membuka artikelnya
          if (!drag.current.moved) return;
          e.preventDefault();
          e.stopPropagation();
          drag.current.moved = false;
        }}
        className={cn(
          "scroll-row card-slider-fade relative -mx-5 overflow-x-auto px-5 pt-2 pb-6 sm:mx-0 sm:px-0",
          edges.prev && "has-prev",
          edges.next && "has-next",
          dragging
            ? "cursor-grabbing select-none"
            : "snap-x snap-mandatory scroll-px-5 sm:scroll-px-0 [@media(pointer:fine)]:cursor-grab"
        )}
      >
        <RevealGroup as="ul" amount={0.02} className="flex w-max gap-5">
          {children}
        </RevealGroup>
      </div>
      <button
        type="button"
        onClick={() => step(-1)}
        aria-disabled={!edges.prev}
        aria-label={t("Geser ke kiri", "Scroll left")}
        className={cn(arrowClass(edges.prev), "-left-3 sm:-left-5")}
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => step(1)}
        aria-disabled={!edges.next}
        aria-label={t("Geser ke kanan", "Scroll right")}
        className={cn(arrowClass(edges.next), "-right-3 sm:-right-5")}
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
