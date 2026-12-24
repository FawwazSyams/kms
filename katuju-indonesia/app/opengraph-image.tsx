import { ImageResponse } from "next/og";

export const alt = "KATUJU Indonesia | Rendang Asli Minang, Hangat Kapan Saja";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #2A1D06 0%, #4A3410 58%, #5E1F16 100%)",
          color: "#FFFFFF",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                backgroundColor: "#D4AF6A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#4A3410",
                fontSize: "28px",
                fontWeight: 700,
              }}
            >
              K
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
                KATUJU
              </span>
              <span
                style={{
                  fontSize: "12px",
                  letterSpacing: "0.2em",
                  color: "#D4AF6A",
                  fontFamily: "sans-serif",
                }}
              >
                INDONESIA
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(212,175,106,0.45)",
              color: "#D4AF6A",
              fontSize: "16px",
              fontFamily: "sans-serif",
              fontWeight: 600,
            }}
          >
            Sejak 2017 · Padang
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
            }}
          >
            Rendang Asli Minang, Hangat Kapan Saja.
          </div>
          <div
            style={{
              marginTop: "24px",
              fontSize: "26px",
              color: "rgba(255,255,255,0.82)",
              fontFamily: "sans-serif",
            }}
          >
            Indonesia Spicing The World · Retort ±121°C Tanpa Pengawet
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: "18px",
            fontFamily: "sans-serif",
            color: "#D4AF6A",
          }}
        >
          <span>KATUJU · BARANUSA · MAMBUMI</span>
          <span style={{ color: "rgba(255,255,255,0.75)" }}>
            Halal · BPOM · SNI · HACCP · ISO 22000 · SKP-KKP
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
