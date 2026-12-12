import type { MetadataRoute } from "next";
import { getPages, getRedirects, SITE_URL } from "@/lib/api";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = (await getPages()) || [];
  const redirects = (await getRedirects()) || [];

  const entries: MetadataRoute.Sitemap = [];

  for (const p of pages) {
    const slug = typeof p.slug === "string" ? p.slug : String(p.slug);
    const seo = (p.seo || {}) as Record<string, any>;
    const inSitemap = seo.includeInSitemap !== false;
    if (!inSitemap) continue;
    if (slug === "home") {
      entries.push({
        url: `${SITE_URL}/`,
        lastModified: p.updatedAt ? new Date(p.updatedAt) : undefined,
        changeFrequency: "weekly",
        priority: 1
      });
      continue;
    }
    entries.push({
      url: `${SITE_URL}/${slug}/`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : undefined,
      changeFrequency: p.type === "gallery" ? "monthly" : "weekly",
      priority: p.type === "language" || p.type === "exam" ? 0.8 : 0.6
    });
  }

  const redirectDestinations = redirects
    .filter((r: any) => r.active !== false)
    .map((r: any) => normalize(r.to ?? r.newPath ?? ""))
    .filter(Boolean);
  for (const dest of redirectDestinations) {
    const exist = entries.some((e) => {
      try {
        return new URL(e.url).pathname === dest;
      } catch {
        return false;
      }
    });
    if (!exist) {
      entries.push({ url: `${SITE_URL}${dest}/`, changeFrequency: "weekly", priority: 0.5 });
    }
  }

  return entries;
}

function normalize(p: string): string {
  let s = p.trim();
  if (!s.startsWith("/")) s = `/${s}`;
  if (s.length > 1 && s.endsWith("/")) s = s.slice(0, -1);
  return s;
}