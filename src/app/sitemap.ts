import type { MetadataRoute } from "next";
import { TOPIK_META_LIST } from "@/types/syllabus";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://scrollskd.id";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/belajar`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/tryout`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/statistik`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/tersimpan`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  const materialRoutes: MetadataRoute.Sitemap = TOPIK_META_LIST.map((m) => ({
    url: `${SITE_URL}/belajar/${m.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...materialRoutes];
}
