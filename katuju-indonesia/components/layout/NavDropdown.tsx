"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavDropdownProps {
  id: string;
  label: string;
  items: Array<{ href: string; label: string; active: boolean }>;
}

/** Dropdown navbar desktop: terbuka lewat hover mouse, klik/ketuk, atau keyboard. */
export function NavDropdown({ id, label, items }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hoveredRef = useRef(false);
  const active = items.some((item) => item.active);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) triggerRef.current?.focus();
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <li
      ref={rootRef}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hoveredRef.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hoveredRef.current = false;
        setOpen(false);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={(e) => {
          // Klik mouse setelah hover tidak boleh langsung menutup menu;
          // detail 0 berarti aktivasi dari keyboard.
          const mouseClick = e.detail > 0 && hoveredRef.current;
          setOpen((prev) => mouseClick || !prev);
        }}
        className={cn(
          "relative z-10 inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-full px-3.5 text-[0.875rem] font-semibold transition-colors",
          active || open ? "text-gold-900" : "text-ink-secondary hover:text-gold-900"
        )}
      >
        {active && (
          <motion.span
            layoutId="navPill"
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="absolute inset-0 -z-10 rounded-full bg-surface-warm"
          />
        )}
        {label}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-4 w-4 transition-transform duration-200 motion-reduce:transition-none",
            open && "rotate-180"
          )}
        />
      </button>

      {/* pt-3 menjembatani celah agar hover tidak terputus saat menuju panel */}
      <div id={id} hidden={!open} className="absolute top-full left-0 z-20 pt-3">
        <ul className="min-w-52 rounded-2xl border border-gold-900/10 bg-white p-1.5 shadow-[0_12px_32px_-8px_rgba(42,29,6,0.2)]">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex min-h-11 items-center rounded-xl px-3.5 text-[0.875rem] font-semibold whitespace-nowrap text-gold-900 transition-colors hover:bg-surface-warm",
                  item.active && "bg-surface-warm"
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
