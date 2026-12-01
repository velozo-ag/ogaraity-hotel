import { APARTMENTS } from "@/data/apartments";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://apartogaraity.com.ar";

export default function sitemap() {
  const now = new Date();
  const staticRoutes = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    {
      url: `${SITE_URL}/apartamentos`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    { url: `${SITE_URL}/reservas`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const unitRoutes = APARTMENTS.map((unit) => ({
    url: `${SITE_URL}/${unit.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...unitRoutes];
}
