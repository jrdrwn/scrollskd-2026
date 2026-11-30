import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://scrollskd.id";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ScrollSKD — Belajar SKD CPNS 2026 Model Scroll Vertikal & Tryout CAT",
    template: "%s | ScrollSKD 2026",
  },
  description:
    "Aplikasi belajar SKD CPNS 2026 (TWK, TIU, TKP) berbasis KepmenPANRB Nomor 674 Tahun 2026. Latihan scroll vertikal unlimited, 21 materi lengkap bersumber resmi, 6 tipe interaksi, dan simulasi Tryout CAT acak 110 soal.",
  keywords: [
    "SKD CPNS 2026",
    "KepmenPANRB 674 Tahun 2026",
    "latihan soal CPNS 2026",
    "tryout CAT CPNS 2026",
    "TWK empat konsensus kebangsaan",
    "TIU penalaran induktif",
    "TIU penalaran matriks",
    "TKP CPNS 2026",
    "materi SKD CPNS lengkap",
    "ScrollSKD",
  ],
  authors: [{ name: "ScrollSKD" }],
  creator: "ScrollSKD",
  publisher: "ScrollSKD",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: "ScrollSKD",
    title: "ScrollSKD — Belajar SKD CPNS 2026 Model Scroll & Tryout CAT",
    description:
      "Latihan SKD CPNS 2026 sesuai KepmenPANRB No. 674 Tahun 2026: feed scroll soal unlimited, 21 materi lengkap bersumber resmi, dan tryout CAT acak 110 soal.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ScrollSKD — Belajar SKD CPNS 2026 Model Scroll",
    description:
      "Belajar TWK, TIU, dan TKP sesuai kisi-kisi resmi 2026 dengan feed scroll, 21 materi lengkap, dan Tryout CAT 110 soal.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icon-192.svg", type: "image/svg+xml" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icon-512.png", sizes: "512x512", type: "image/png" }],
    shortcut: ["/icon-192.svg"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ScrollSKD",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#181817" },
    { media: "(prefers-color-scheme: light)", color: "#f6f3ec" },
  ],
  width: "device-width",
  initialScale: 1,
};

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ScrollSKD — Belajar SKD CPNS 2026",
    url: SITE_URL,
    image: `${SITE_URL}/icon-512.png`,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    inLanguage: "id-ID",
    isAccessibleForFree: true,
    description:
      "Aplikasi belajar SKD CPNS 2026 (TWK, TIU, TKP) berbasis KepmenPANRB Nomor 674 Tahun 2026 dengan feed scroll vertikal, 21 materi lengkap bersumber resmi, dan simulasi Tryout CAT acak 110 soal.",
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ScrollSKD",
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
