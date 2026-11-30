import { ImageResponse } from "next/og";

export const alt = "ScrollSKD — Belajar SKD CPNS 2026 Model Scroll & Tryout CAT";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#181817",
          color: "#e6e4df",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <svg width="72" height="72" viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" rx="16" fill="#242421" />
            <rect x="16" y="12" width="32" height="10" rx="5" fill="#E6E4DF" fillOpacity="0.28" />
            <rect x="13" y="20" width="38" height="32" rx="10" fill="#6EA383" />
            <path
              d="M23.5 39L32 30.5L40.5 39"
              stroke="#141815"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="25" y="43.5" width="14" height="3" rx="1.5" fill="#141815" fillOpacity="0.65" />
            <circle cx="49" cy="15" r="4.5" fill="#D4A36A" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "36px", fontWeight: 900 }}>ScrollSKD 2026</span>
            <span style={{ fontSize: "19px", color: "#9c9992" }}>
              KepmenPANRB Nomor 674 Tahun 2026
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "58px", fontWeight: 900, lineHeight: 1.15 }}>
            Belajar SKD CPNS 2026 Model Scroll Vertikal
          </div>
          <div style={{ fontSize: "26px", color: "#9c9992", lineHeight: 1.4 }}>
            Feed soal unlimited • 21 Materi lengkap bersumber resmi • Tryout CAT acak 110 soal
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px" }}>
          {["TWK • PG 65", "TIU • PG 80", "TKP • PG 166", "Offline PWA"].map((tag) => (
            <div
              key={tag}
              style={{
                padding: "10px 22px",
                borderRadius: "999px",
                backgroundColor: "#242421",
                border: "1px solid rgba(235,232,224,0.16)",
                color: "#6ea383",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
