"use client";

import { siteConfig } from "@/data/site-config";
import { useLanguage } from "@/contexts/LanguageContext";

interface LegalContentProps {
  type: "privacy" | "terms";
}

export function LegalContent({ type }: LegalContentProps) {
  const { t } = useLanguage();

  if (type === "privacy") {
    return (
      <div className="px-5 pt-28 pb-16 sm:px-8 sm:pt-32">
        <article className="mx-auto max-w-3xl rounded-[32px] border border-black/6 bg-surface p-7 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)] sm:p-10">
          <p className="text-eyebrow text-gold-600">
            {t("Dokumen Legal", "Legal Document")}
          </p>
          <h1 className="text-section mt-2 text-navy-900">
            {t("Kebijakan Privasi", "Privacy Policy")}
          </h1>
          <p className="mt-2 text-xs text-ink-secondary">
            {t("Terakhir diperbarui: 24 Desember 2026", "Last updated: December 24, 2026")}
          </p>

          <div className="mt-8 flex flex-col gap-6 text-sm leading-[1.75] text-ink-secondary">
            <section>
              <h2 className="text-base font-bold text-navy-900">
                {t("1. Ruang Lingkup", "1. Scope")}
              </h2>
              <p className="mt-1.5">
                {t(
                  `Kebijakan privasi ini berlaku untuk website resmi ${siteConfig.siteName} yang dikelola oleh ${siteConfig.entityName}. Website ini tidak menyediakan fitur pembuatan akun konsumen ataupun pemrosesan pembayaran kartu/rekening internal.`,
                  `This privacy policy governs the official ${siteConfig.siteName} website operated by ${siteConfig.entityName}. This site does not create consumer accounts or process internal card/bank payments.`
                )}
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-navy-900">
                {t("2. Informasi yang Kami Terima", "2. Information We Collect")}
              </h2>
              <p className="mt-1.5">
                {t(
                  "Kami hanya menerima informasi yang Anda kirim secara sukarela melalui formulir RFQ B2B/Ekspor (nama, instansi, email bisnis, nomor kontak, negara tujuan, estimasi volume, dan pesan) untuk keperluan tindak lanjut penawaran.",
                  "We only collect information you voluntarily submit through our B2B/Export RFQ form (name, organization, business email, phone, destination country, volume estimate, and inquiry details) strictly for sales follow-up."
                )}
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-navy-900">
                {t("3. Tautan Eksternal", "3. External Links")}
              </h2>
              <p className="mt-1.5">
                {t(
                  "Pembelian ritel diarahkan ke platform pihak ketiga seperti Shopee, Tokopedia, TikTok Shop, dan WhatsApp. Transaksi dan data yang Anda masukkan di platform tersebut tunduk pada kebijakan privasi masing-masing layanan.",
                  "Retail purchases redirect to third-party platforms including Shopee, Tokopedia, TikTok Shop, and WhatsApp. Data submitted there is governed by each platform's own privacy policy."
                )}
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-navy-900">
                {t("4. Kontak Privasi", "4. Privacy Contact")}
              </h2>
              <p className="mt-1.5">
                {t(
                  `Pertanyaan mengenai kebijakan ini dapat dikirim ke ${siteConfig.email}.`,
                  `Questions regarding this policy may be directed to ${siteConfig.email}.`
                )}
              </p>
            </section>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="px-5 pt-28 pb-16 sm:px-8 sm:pt-32">
      <article className="mx-auto max-w-3xl rounded-[32px] border border-black/6 bg-surface p-7 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)] sm:p-10">
        <p className="text-eyebrow text-gold-600">
          {t("Dokumen Legal", "Legal Document")}
        </p>
        <h1 className="text-section mt-2 text-navy-900">
          {t("Syarat & Ketentuan", "Terms of Service")}
        </h1>
        <p className="mt-2 text-xs text-ink-secondary">
          {t("Terakhir diperbarui: 24 Desember 2026", "Last updated: December 24, 2026")}
        </p>

        <div className="mt-8 flex flex-col gap-6 text-sm leading-[1.75] text-ink-secondary">
          <section>
            <h2 className="text-base font-bold text-navy-900">
              {t("1. Sifat Katalog Informasi", "1. Showcase Catalog Purpose")}
            </h2>
            <p className="mt-1.5">
              {t(
                "Website KATUJU Indonesia berfungsi sebagai katalog informasi produk dan profil resmi perusahaan. Seluruh harga yang ditampilkan bersifat harga referensi katalog (bersumber dari KKI 2026) dan dapat berubah mengikuti kebijakan kanal marketplace atau promo yang berlaku.",
                "The KATUJU Indonesia website serves as an official product catalog and brand profile. Displayed prices are reference prices (sourced from KKI 2026) and may vary according to marketplace policies or active promotions."
              )}
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy-900">
              {t("2. Pemrosesan Pesanan", "2. Order Fulfillment")}
            </h2>
            <p className="mt-1.5">
              {t(
                "Seluruh pesanan ritel diproses langsung melalui toko resmi kami di Shopee, kanal cadangan Tokopedia/TikTok Shop, atau konfirmasi WhatsApp admin. Website ini tidak menyimpan keranjang belanja ataupun menerima pembayaran secara langsung.",
                "All retail orders are fulfilled directly through our official Shopee store, backup Tokopedia/TikTok Shop listings, or confirmed WhatsApp chat. This site does not maintain a shopping cart or accept direct payments."
              )}
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy-900">
              {t("3. Hak Kekayaan Intelektual", "3. Intellectual Property")}
            </h2>
            <p className="mt-1.5">
              {t(
                `Nama merek KATUJU, BARANUSA, MAMBUMI, serta materi profil dan teks pada website ini merupakan hak milik ${siteConfig.entityName}.`,
                `The brand names KATUJU, BARANUSA, MAMBUMI, and official profile materials on this site belong to ${siteConfig.entityName}.`
              )}
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
