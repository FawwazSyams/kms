"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileNavGroupProps {
  id: string;
  label: string;
  items: Array<{ href: string; label: string; active: boolean }>;
  onNavigate: () => void;
}

const easeCurve: [number, number, number, number] = [0.33, 1, 0.68, 1];

/** Grup menu di drawer mobile; langsung terbuka bila halaman aktif ada di dalamnya. */
export function MobileNavGroup({ id, label, items, onNavigate }: MobileNavGroupProps) {
  const [open, setOpen] = useState(() => items.some((item) => item.active));

  return (
    <li className="overflow-hidden rounded-2xl bg-white">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-h-12 w-full cursor-pointer items-center justify-between rounded-2xl px-4 text-base font-semibold text-gold-900 transition-colors hover:bg-surface-warm focus-visible:-outline-offset-2"
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-5 w-5 transition-transform duration-300 motion-reduce:transition-none",
            open && "rotate-180"
          )}
        />
      </button>

      <div id={id} inert={!open}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: easeCurve }}
              className="overflow-hidden"
            >
              <ul className="flex flex-col gap-1 px-2 pt-1 pb-2">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={item.active ? "page" : undefined}
                      onClick={onNavigate}
                      className={cn(
                        "flex min-h-11 items-center rounded-xl px-4 text-[0.9375rem] font-semibold transition-colors focus-visible:-outline-offset-2",
                        item.active
                          ? "bg-gold-900 text-white"
                          : "text-ink-secondary hover:bg-surface-warm hover:text-gold-900"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}
