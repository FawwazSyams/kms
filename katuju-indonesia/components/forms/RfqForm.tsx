"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";
import { siteConfig } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { LottieBadge } from "@/components/ui/LottieBadge";
import { PillButton } from "@/components/ui/PillButton";

interface RfqFormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  serviceType: string;
  volume: string;
  message: string;
  website: string; // honeypot anti-spam
}

const initialForm: RfqFormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  country: "Indonesia",
  serviceType: "makloon",
  volume: "",
  message: "",
  website: "",
};

const serviceLabels: Record<string, { id: string; en: string }> = {
  makloon: { id: "Makloon / Private Label (OEM)", en: "OEM / Private Label (Makloon)" },
  horeca: { id: "HORECA / Katering / Bumbu Curah", en: "HORECA / Catering / Bulk Paste" },
  b2g: { id: "B2G / e-Katalog LKPP / Kebencanaan", en: "B2G / e-Katalog LKPP / Relief" },
  export: { id: "Ekspor / Importir / Haji & Umrah", en: "Export / Importer / Hajj & Umrah" },
  hampers: { id: "Hampers Korporat / Grosir", en: "Corporate Hampers / Wholesale" },
};

export function RfqForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState<RfqFormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const update = (field: keyof RfqFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (status === "error") {
      setStatus("idle");
      setErrorMsg("");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(
          data.code === "delivery_failed"
            ? t(
                "Permintaan belum terkirim. Silakan coba lagi atau kirim via WhatsApp.",
                "Your inquiry was not sent. Please try again or send it via WhatsApp."
              )
            : data.error ||
            t(
              "Mohon periksa kembali isian formulir Anda.",
              "Please review your form fields and try again."
            )
        );
        return;
      }

      setReferenceId(data.referenceId || "KTJ-RFQ");
      setStatus("success");
      trackEvent("submit_rfq_form", {
        category: form.serviceType,
        page: "b2b-ekspor",
      });
    } catch {
      setStatus("error");
      setErrorMsg(
        t(
          "Koneksi terputus saat mengirim formulir. Silakan coba lagi atau kirim via WhatsApp.",
          "Connection failed while submitting. Please try again or reach us via WhatsApp."
        )
      );
    }
  };

  const waFallbackMessage = `Halo Tim B2B KATUJU,
Nama: ${form.name || "-"}
Instansi: ${form.company || "-"}
Negara: ${form.country || "-"}
Kategori: ${serviceLabels[form.serviceType]?.id || form.serviceType}
Estimasi Volume: ${form.volume || "-"}
Pesan: ${form.message || "Saya ingin berdiskusi tentang kebutuhan B2B/Ekspor."}`;

  const waUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, waFallbackMessage);

  if (status === "success") {
    return (
      <div className="rounded-[28px] border border-wa-600/20 bg-surface p-8 text-center shadow-[0_12px_32px_-16px_rgba(29,122,82,0.18)] sm:p-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center">
          <LottieBadge
            name="rfq-success"
            className="h-20 w-20"
            ariaLabel={t("Formulir berhasil terkirim", "Form submitted successfully")}
          />
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold text-gold-900 sm:text-3xl">
          {t("Inquiry RFQ Berhasil Diterima", "RFQ Inquiry Received")}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
          {t(
            "Terima kasih. Permintaan Anda sudah terkirim ke email tim B2B dengan nomor referensi di bawah ini. Untuk respons lebih cepat, Anda juga dapat meneruskan ringkasannya ke WhatsApp tim B2B.",
            "Thank you. Your inquiry has been emailed to our B2B team under the reference below. For faster follow-up, you can also forward the summary to our B2B WhatsApp."
          )}
        </p>
        <p className="mt-4 inline-flex rounded-full bg-surface-warm px-4 py-1.5 tabular-nums text-xs font-bold text-gold-900">
          REF: {referenceId}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("click_whatsapp_cta", {
                channel: "whatsapp",
                page: "b2b-ekspor",
                label: "rfq_success_followup",
              })
            }
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-wa-600 px-5 text-sm font-semibold text-white hover:bg-wa-700"
          >
            <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
            <span>{t("Teruskan ke WhatsApp", "Forward to WhatsApp")}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              setStatus("idle");
            }}
            className="inline-flex min-h-11 items-center rounded-full border border-black/10 bg-surface-warm px-5 text-sm font-semibold text-gold-900 hover:bg-surface-sand"
          >
            {t("Kirim Inquiry Lain", "Submit Another Inquiry")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[28px] border border-black/6 bg-surface p-6 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)] sm:p-8"
      noValidate
    >
      {/* Honeypot tersembunyi untuk anti-spam dasar */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="rfq-website">Website</label>
        <input
          id="rfq-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="rfq-name" className="block text-xs font-bold text-gold-900">
            {t("Nama Lengkap", "Full Name")} *
          </label>
          <input
            id="rfq-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder={t("Contoh: Budi Santoso", "e.g. Nadia Rahman")}
            className="mt-1.5 min-h-11 w-full rounded-2xl border border-black/12 bg-canvas px-4 text-sm text-ink-primary placeholder:text-ink-secondary/70"
          />
        </div>

        <div>
          <label htmlFor="rfq-company" className="block text-xs font-bold text-gold-900">
            {t("Perusahaan / Instansi", "Company / Organization")} *
          </label>
          <input
            id="rfq-company"
            type="text"
            required
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            placeholder={t("Contoh: PT Kuliner Nusantara", "e.g. Global Foods Ltd")}
            className="mt-1.5 min-h-11 w-full rounded-2xl border border-black/12 bg-canvas px-4 text-sm text-ink-primary placeholder:text-ink-secondary/70"
          />
        </div>

        <div>
          <label htmlFor="rfq-email" className="block text-xs font-bold text-gold-900">
            {t("Email Bisnis", "Business Email")} *
          </label>
          <input
            id="rfq-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="nama@perusahaan.com"
            className="mt-1.5 min-h-11 w-full rounded-2xl border border-black/12 bg-canvas px-4 text-sm text-ink-primary placeholder:text-ink-secondary/70"
          />
        </div>

        <div>
          <label htmlFor="rfq-phone" className="block text-xs font-bold text-gold-900">
            {t("WhatsApp / Telepon", "WhatsApp / Phone")}
          </label>
          <input
            id="rfq-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+62 8xx xxxx xxxx"
            className="mt-1.5 min-h-11 w-full rounded-2xl border border-black/12 bg-canvas px-4 text-sm text-ink-primary placeholder:text-ink-secondary/70"
          />
        </div>

        <div>
          <label htmlFor="rfq-country" className="block text-xs font-bold text-gold-900">
            {t("Negara Tujuan", "Destination Country")} *
          </label>
          <input
            id="rfq-country"
            type="text"
            required
            value={form.country}
            onChange={(e) => update("country", e.target.value)}
            placeholder="Indonesia / Saudi Arabia / EU"
            className="mt-1.5 min-h-11 w-full rounded-2xl border border-black/12 bg-canvas px-4 text-sm text-ink-primary placeholder:text-ink-secondary/70"
          />
        </div>

        <div>
          <label htmlFor="rfq-service" className="block text-xs font-bold text-gold-900">
            {t("Kategori Layanan", "Service Category")} *
          </label>
          <select
            id="rfq-service"
            value={form.serviceType}
            onChange={(e) => update("serviceType", e.target.value)}
            className="mt-1.5 min-h-11 w-full rounded-2xl border border-black/12 bg-canvas px-4 text-sm text-ink-primary"
          >
            {Object.entries(serviceLabels).map(([key, label]) => (
              <option key={key} value={key}>
                {t(label.id, label.en)}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="rfq-volume" className="block text-xs font-bold text-gold-900">
            {t("Estimasi Volume / Frekuensi", "Estimated Volume / Frequency")}
          </label>
          <input
            id="rfq-volume"
            type="text"
            value={form.volume}
            onChange={(e) => update("volume", e.target.value)}
            placeholder={t(
              "Contoh: 2.000 pouch / bulan atau 100 kg bumbu pasta",
              "e.g. 2,000 pouches / month or 100 kg spice paste"
            )}
            className="mt-1.5 min-h-11 w-full rounded-2xl border border-black/12 bg-canvas px-4 text-sm text-ink-primary placeholder:text-ink-secondary/70"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="rfq-message" className="block text-xs font-bold text-gold-900">
            {t("Detail Kebutuhan", "Project Details")} *
          </label>
          <textarea
            id="rfq-message"
            rows={4}
            required
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder={t(
              "Jelaskan varian produk, format kemasan yang diinginkan, target jadwal, atau persyaratan sertifikasi.",
              "Describe target SKUs, packaging format, timeline, or certification requirements."
            )}
            className="mt-1.5 w-full rounded-2xl border border-black/12 bg-canvas px-4 py-3 text-sm text-ink-primary placeholder:text-ink-secondary/70"
          />
        </div>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mt-4 rounded-2xl border border-spice-700/25 bg-spice-700/8 px-4 py-3 text-xs font-semibold text-spice-700"
        >
          {errorMsg}
        </div>
      )}

      {!siteConfig.turnstileSiteKey && (
        <p className="mt-4 text-[0.75rem] text-ink-secondary">
          {t(
            "Proteksi anti-spam honeypot aktif. Slot Cloudflare Turnstile siap diaktifkan melalui NEXT_PUBLIC_TURNSTILE_SITE_KEY saat produksi.",
            "Honeypot anti-spam protection is active. Cloudflare Turnstile activates automatically when NEXT_PUBLIC_TURNSTILE_SITE_KEY is configured."
          )}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <PillButton
          type="submit"
          variant="deep"
          size="lg"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )}
          <span>
            {status === "submitting"
              ? t("Mengirim...", "Submitting...")
              : t("Kirim Permintaan RFQ", "Submit RFQ Inquiry")}
          </span>
        </PillButton>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("click_whatsapp_cta", {
              channel: "whatsapp",
              page: "b2b-ekspor",
              label: "rfq_alternative",
            })
          }
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-wa-600 px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-wa-700"
        >
          <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
          <span>{t("Kirim via WhatsApp", "Send via WhatsApp")}</span>
        </a>
      </div>
    </form>
  );
}
