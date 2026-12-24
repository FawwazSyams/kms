import Link from "next/link";
import { getPillClassName } from "@/components/ui/PillButton";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-5 pt-28 pb-16">
      <div className="max-w-lg rounded-[32px] border border-black/6 bg-surface p-8 text-center shadow-[0_12px_32px_-16px_rgba(74,52,16,0.12)] sm:p-10">
        <p className="text-eyebrow text-gold-600">404</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-gold-900">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          Maaf, tautan yang Anda tuju tidak tersedia atau telah dipindahkan.
          Silakan kembali ke beranda atau jelajahi katalog produk KATUJU.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className={getPillClassName("deep", "md")}>
            Ke Beranda
          </Link>
          <Link href="/produk" className={getPillClassName("spice", "md")}>
            Lihat Katalog
          </Link>
        </div>
      </div>
    </div>
  );
}
