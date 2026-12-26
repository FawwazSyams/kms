"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const easeCurve: [number, number, number, number] = [0.33, 1, 0.68, 1];

// Panel tumbuh dari tombolnya, lalu isi menu menyusul berurutan
const panelVariants: Variants = {
  closed: { opacity: 0, y: -14, scale: 0.9, transition: { duration: 0.16, ease: "easeIn" } },
  open: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.36, ease: easeCurve, delayChildren: 0.1, staggerChildren: 0.08 },
  },
};

const itemVariants: Variants = {
  closed: { opacity: 0, x: -10, transition: { duration: 0.12 } },
  open: { opacity: 1, x: 0, transition: { duration: 0.28, ease: easeCurve } },
};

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
            "h-4 w-4 transition-transform duration-300 motion-reduce:transition-none",
            open && "rotate-180"
          )}
        />
      </button>

      {/* inert: panel yang sedang menutup tidak menerima hover, klik, atau fokus */}
      <div id={id} inert={!open} className="absolute top-full left-0 z-20">
        <AnimatePresence>
          {open && (
            // pt-3 menjembatani celah agar hover tidak terputus saat menuju panel
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={panelVariants}
              className="origin-top-left pt-3"
            >
              <ul className="min-w-52 rounded-2xl border border-gold-900/10 bg-white p-1.5 shadow-[0_12px_32px_-8px_rgba(42,29,6,0.2)]">
                {items.map((item) => (
                  <motion.li key={item.href} variants={itemVariants}>
                    <Link
                      href={item.href}
                      aria-current={item.active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex min-h-11 items-center rounded-xl px-3.5 text-[0.875rem] font-semibold whitespace-nowrap text-gold-900 transition-[background-color,padding] duration-200 hover:bg-surface-warm hover:pl-5",
                        item.active && "bg-surface-warm"
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}
