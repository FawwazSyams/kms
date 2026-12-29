"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  filterCategories,
  products,
  type ProductFilterCategory,
} from "@/data/products";
import { useLanguage } from "@/contexts/LanguageContext";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface CategoryTile {
  id: ProductFilterCategory;
  imageSrc: string;
  /** Posisi petak di mosaik desktop (4 kolom x 2 baris) */
  gridClass: string;
  imageClass?: string;
  sizes: string;
}

const smallSizes = "(max-width: 767px) 100vw, (max-width: 1152px) 25vw, 280px";
const wideSizes = "(max-width: 767px) 100vw, (max-width: 1152px) 50vw, 571px";

const categoryTiles: CategoryTile[] = [
  {
    id: "Daging",
    imageSrc: "/images/products/studio/rendang-daging.webp",
    gridClass: "md:col-span-2 md:row-span-2",
    sizes: wideSizes,
  },
  {
    id: "Ayam & Ikan",
    imageSrc: "/images/products/studio/rendang-ayam.webp",
    gridClass: "",
    sizes: smallSizes,
  },
  {
    id: "Vegan",
    imageSrc: "/images/products/studio/rendang-jengkol.webp",
    gridClass: "",
    sizes: smallSizes,
  },
  {
    id: "Hampers",
    imageSrc: "/images/products/studio/hampers-rendang-lebaran.webp",
    gridClass: "md:col-span-2",
    imageClass: "object-[center_60%]",
    sizes: wideSizes,
  },
];

const otherCategories = filterCategories.filter(
  (cat) => cat.id !== "Semua" && !categoryTiles.some((tile) => tile.id === cat.id)
);

const categoryHref = (id: ProductFilterCategory) =>
  `/produk?kategori=${encodeURIComponent(id)}`;

const countProducts = (id: ProductFilterCategory) =>
  products.filter((p) => p.category === id).length;

export function CatalogShowcase() {
  const { t } = useLanguage();

  const categoryLabel = (id: ProductFilterCategory) => {
    const cat = filterCategories.find((item) => item.id === id);
    return cat ? t(cat.labelId, cat.labelEn) : id;
  };

  return (
    <section
      id="katalog-pilihan"
      className="scroll-mt-24 px-5 py-12 sm:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-eyebrow text-gold-600">
              {t("Kategori Pilihan", "Featured Categories")}
            </p>
            <h2 className="text-section mt-2 text-gold-900">
              {t("Pilih Varian Favorit Anda", "Choose Your Favorite Rendang")}
            </h2>
          </div>

          <Link
            href="/produk"
            className="inline-flex min-h-11 items-center gap-1.5 self-start rounded-full border border-gold-900/15 bg-surface px-4 text-sm font-semibold text-gold-900 transition-colors hover:bg-surface-warm sm:self-auto"
          >
            <span>
              {t(`Lihat Semua (${products.length} SKU)`, `View All (${products.length} SKUs)`)}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mosaik kategori: 1 petak besar, 2 kecil, 1 lebar */}
        <RevealGroup className="mt-7 grid gap-2.5 md:aspect-[2/1] md:grid-cols-4 md:grid-rows-2">
          {categoryTiles.map((tile) => (
            <RevealItem
              key={tile.id}
              className={cn("h-48 min-h-0 md:h-auto", tile.gridClass)}
            >
              <Link
                href={categoryHref(tile.id)}
                className="category-tile group relative block h-full overflow-hidden rounded-[20px] bg-gold-950"
              >
                <Image
                  src={tile.imageSrc}
                  alt=""
                  fill
                  sizes={tile.sizes}
                  className={cn("category-tile-image object-cover", tile.imageClass)}
                />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent via-black/65 via-55% to-black/90 px-5 pt-20 pb-5 text-white">
                  <span className="category-tile-title block font-display text-2xl leading-tight font-semibold">
                    {categoryLabel(tile.id)}
                  </span>
                  <span className="category-tile-count mt-1 block text-sm font-medium tabular-nums">
                    {t(`${countProducts(tile.id)} produk`, `${countProducts(tile.id)} products`)}
                  </span>
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        <nav
          className="mt-5 flex flex-wrap items-center gap-2"
          aria-label={t("Kategori produk lainnya", "Other product categories")}
        >
          <span className="mr-1 text-sm text-ink-secondary">
            {t("Kategori lainnya:", "Other categories:")}
          </span>
          {otherCategories.map((cat) => (
            <Link
              key={cat.id}
              href={categoryHref(cat.id)}
              className="inline-flex min-h-11 items-center rounded-full border border-black/8 bg-surface-warm px-4 text-[0.8125rem] font-semibold text-gold-900 transition-colors hover:bg-surface-sand"
            >
              {t(cat.labelId, cat.labelEn)}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
