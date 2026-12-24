import { NextResponse } from "next/server";
import { z } from "zod";

const rfqSchema = z.object({
  name: z.string().trim().min(2, "Nama lengkap wajib diisi (minimal 2 karakter).").max(120),
  company: z.string().trim().min(2, "Nama perusahaan atau instansi wajib diisi.").max(160),
  email: z.string().trim().email("Format email bisnis tidak valid.").max(160),
  phone: z.string().trim().max(40).optional().default(""),
  country: z.string().trim().min(2, "Negara tujuan wajib diisi.").max(100),
  serviceType: z.enum(["makloon", "horeca", "b2g", "export", "hampers"]),
  volume: z.string().trim().max(160).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Mohon tuliskan detail kebutuhan minimal 10 karakter.")
    .max(2000),
  website: z.string().optional().default(""), // honeypot
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = rfqSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Data formulir tidak valid.";
      return NextResponse.json(
        { error: firstIssue, issues: parsed.error.issues },
        { status: 400 }
      );
    }

    // Honeypot anti-spam: bot yang mengisi field tersembunyi mendapat 200 palsu
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: `KTJ-${Date.now().toString().slice(-6)}`,
      });
    }

    const referenceId = `KTJ-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    // TODO: Sambungkan ke CRM/email webhook/Supabase saat produksi (Fase 2 PRD).
    // Sengaja tidak mencatat PII lengkap di log publik produksi.
    if (process.env.NODE_ENV === "development") {
      console.info("[RFQ received]", {
        referenceId,
        serviceType: parsed.data.serviceType,
        country: parsed.data.country,
      });
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: "Permintaan RFQ berhasil diterima.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak dapat diproses. Pastikan format JSON valid." },
      { status: 400 }
    );
  }
}
