"use client";

import Image from "next/image";
import { Flame, Leaf, Gift, ChefHat, UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";

interface EditorialProductMediaProps {
  product: Product;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

const toneStyles: Record<
  Product["accentTone"],
  {
    bg: string;
    orb: string;
    text: string;
    subtext: string;
    ring: string;
    iconBg: string;
  }
> = {
  terracotta: {
    bg: "bg-gradient-to-br from-[#F7ECE6] via-[#EFE0D4] to-[#DFC4B2]",
    orb: "bg-[#9A2B1D]/16",
    text: "text-[#4E170F]",
    subtext: "text-[#7D2B1D]",
    ring: "border-[#9A2B1D]/18",
    iconBg: "bg-[#9A2B1D] text-white",
  },
  deep: {
    bg: "bg-gradient-to-br from-[#3B290B] via-[#4A3410] to-[#2A1D06]",
    orb: "bg-[#D4AF6A]/18",
    text: "text-white",
    subtext: "text-gold-400",
    ring: "border-gold-400/25",
    iconBg: "bg-gold-400 text-gold-950",
  },
  herbal: {
    bg: "bg-gradient-to-br from-[#E7F0EA] via-[#DCE9E0] to-[#C6DACD]",
    orb: "bg-[#1D7A52]/18",
    text: "text-[#12402C]",
    subtext: "text-[#1D6344]",
    ring: "border-[#1D7A52]/20",
    iconBg: "bg-wa-600 text-white",
  },
  gold: {
    bg: "bg-gradient-to-br from-[#FBF4E5] via-[#F2E5C9] to-[#E5CFA2]",
    orb: "bg-[#B88A3B]/20",
    text: "text-[#4F350D]",
    subtext: "text-[#7A5316]",
    ring: "border-[#B88A3B]/25",
    iconBg: "bg-gold-900 text-gold-400",
  },
};

function CategoryMark({ category }: { category: Product["category"] }) {
  switch (category) {
    case "Vegan":
      return <Leaf className="h-5 w-5" aria-hidden="true" />;
    case "Hampers":
      return <Gift className="h-5 w-5" aria-hidden="true" />;
    case "Bumbu":
      return <ChefHat className="h-5 w-5" aria-hidden="true" />;
    case "For Kids":
      return <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />;
    default:
      return <Flame className="h-5 w-5" aria-hidden="true" />;
  }
}

export function EditorialProductMedia({
  product,
  aspectClass = "aspect-[4/5]",
  className,
  priority = false,
}: EditorialProductMediaProps) {
  if (product.imageSrc) {
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-[18px] bg-surface-warm",
          aspectClass,
          className
        )}
      >
        <Image
          src={product.imageSrc}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  const tone = toneStyles[product.accentTone];

  // Fallback editorial poster frame agar tidak memakai foto AI produk palsu (DESIGN.md Sec. 1)
  return (
    <div
      className={cn(
        "relative flex w-full flex-col justify-between overflow-hidden rounded-[18px] p-4 sm:p-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]",
        aspectClass,
        tone.bg,
        className
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-2xl",
          tone.orb
        )}
        aria-hidden="true"
      />
      <div
        className={cn(
          "pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-full blur-2xl",
          tone.orb
        )}
        aria-hidden="true"
      />

      {/* Baris atas dekoratif tanpa bertumpuk dengan badge */}
      <div className="relative z-10 flex items-center justify-end">
        <span
          className={cn(
            "inline-flex h-9 w-9 items-center justify-center rounded-full shadow-xs",
            tone.iconBg
          )}
        >
          <CategoryMark category={product.category} />
        </span>
      </div>

      {/* Tengah: Monogram kuliner & siluet pouch retort editorial */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div
          className={cn(
            "flex h-24 w-[76px] sm:h-28 sm:w-[88px] flex-col items-center justify-between rounded-t-[10px] rounded-b-[16px] border p-2.5 backdrop-blur-[2px]",
            tone.ring,
            product.accentTone === "deep" ? "bg-white/6" : "bg-white/45"
          )}
        >
          <span
            className={cn(
              "h-1 w-8 rounded-full",
              product.accentTone === "deep" ? "bg-gold-400/50" : "bg-current opacity-25"
            )}
          />
          <span
            className={cn(
              "font-display text-lg font-bold tracking-tight leading-none",
              tone.text
            )}
          >
            {product.brand.slice(0, 1)}
          </span>
          <span
            className={cn(
              "text-[0.55rem] font-bold uppercase tracking-[0.14em] opacity-80",
              tone.subtext
            )}
          >
            RETORT
          </span>
        </div>

        <p
          className={cn(
            "mt-3.5 text-[0.65rem] font-bold uppercase tracking-[0.16em]",
            tone.subtext
          )}
        >
          {product.brand}
        </p>
      </div>

      {/* Footer kecil: jujur menandai slot foto studio */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-t pt-2.5 text-[0.625rem] font-medium opacity-80 border-current/10">
        <span className={tone.text}>
          {product.spiceLevel === 0
            ? "Mild / Kids"
            : `Rempah ${product.spiceLevel}/3`}
        </span>
        <span className={cn("tabular-nums", tone.subtext)}>
          Foto Studio
        </span>
      </div>
    </div>
  );
}
