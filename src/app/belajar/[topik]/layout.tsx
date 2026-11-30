import type { Metadata } from "next";
import { MATERIAL_BY_ID } from "@/data/materi";
import { TOPIK_META_LIST } from "@/types/syllabus";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://scrollskd.id";

export function generateStaticParams() {
  return TOPIK_META_LIST.map((m) => ({ topik: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topik: string }>;
}): Promise<Metadata> {
  const { topik } = await params;
  const materi = MATERIAL_BY_ID[topik];
  if (!materi) {
    return {
      title: "Materi Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${materi.judul} (${materi.subtes} CPNS 2026)`,
    description: `${materi.tujuanBelajar} Lengkap dengan tabel ringkasan, contoh soal terpandu, jebakan umum, latihan mini 5 soal, dan sumber resmi.`,
    alternates: {
      canonical: `/belajar/${materi.id}`,
    },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/belajar/${materi.id}`,
      title: `${materi.judul} — Materi ${materi.subtes} SKD 2026`,
      description: materi.tujuanBelajar,
    },
  };
}

export default async function MateriDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ topik: string }>;
}) {
  const { topik } = await params;
  const materi = MATERIAL_BY_ID[topik];

  const articleLd = materi
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: materi.judul,
        description: materi.tujuanBelajar,
        inLanguage: "id-ID",
        about: `${materi.subtes} - ${materi.topik} (SKD CPNS 2026)`,
        mainEntityOfPage: `${SITE_URL}/belajar/${materi.id}`,
        publisher: {
          "@type": "Organization",
          name: "ScrollSKD",
        },
      }
    : null;

  return (
    <>
      {articleLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
        />
      )}
      {children}
    </>
  );
}
