export { cn } from "cn";

/** Label harga yang belum ditetapkan (dikonfirmasi via admin). */
export function formatPriceLabel(amount: number | null, locale: "id" | "en" = "id"): string {
  if (amount === null) return locale === "en" ? "Price on Request" : "Tanya Harga";
  return formatRupiah(amount);
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function isExternalHttpUrl(url?: string | null): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
