export interface RfqEmailData {
  referenceId: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  serviceType: string;
  volume: string;
  message: string;
}

const serviceNames: Record<string, string> = {
  makloon: "Makloon / Private Label (OEM)",
  horeca: "HORECA / Katering / Bumbu Curah",
  b2g: "B2G / e-Katalog LKPP / Kebencanaan",
  export: "Ekspor / Importir / Haji & Umrah",
  hampers: "Hampers Korporat / Grosir",
};

/**
 * Kirim RFQ ke email tim B2B lewat Resend. Mengembalikan false bila gagal,
 * supaya pengunjung tidak melihat pesan berhasil untuk email yang tidak terkirim.
 */
export async function sendRfqEmail(data: RfqEmailData): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RFQ_FROM_EMAIL;
  const to = process.env.RFQ_TO_EMAIL;

  if (!apiKey || !from || !to) {
    console.error(
      "[RFQ] Email belum dikonfigurasi: isi RESEND_API_KEY, RFQ_FROM_EMAIL, dan RFQ_TO_EMAIL."
    );
    return false;
  }

  const service = serviceNames[data.serviceType] ?? data.serviceType;
  const text = [
    `Permintaan RFQ baru dari website (${data.referenceId})`,
    "",
    `Nama: ${data.name}`,
    `Perusahaan / Instansi: ${data.company}`,
    `Email: ${data.email}`,
    `WhatsApp / Telepon: ${data.phone || "-"}`,
    `Negara Tujuan: ${data.country}`,
    `Kategori Layanan: ${service}`,
    `Estimasi Volume: ${data.volume || "-"}`,
    "",
    "Detail Kebutuhan:",
    data.message,
    "",
    "Balas email ini untuk langsung menjawab pengirim.",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: to.split(",").map((address) => address.trim()).filter(Boolean),
        reply_to: data.email,
        subject: `[RFQ ${data.referenceId}] ${data.company.replace(/\s+/g, " ")}: ${service}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      // Hanya status & jenis galat: isi respons bisa memuat alamat email
      const body = (await res.json().catch(() => null)) as { name?: string } | null;
      console.error("[RFQ] Resend menolak email", res.status, body?.name ?? "");
      return false;
    }
    return true;
  } catch (error) {
    console.error("[RFQ] Gagal menghubungi Resend", error instanceof Error ? error.name : "");
    return false;
  }
}
