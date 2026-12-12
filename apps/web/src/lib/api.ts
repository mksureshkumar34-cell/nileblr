export const API_URL = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nileblr.com";

const STATIC_EXPORT = process.env.STATIC_EXPORT === "1";

const ASSET_KEYS = new Set([
  "src",
  "image",
  "url",
  "logo",
  "logoUrl",
  "favicon",
  "defaultOgImage",
  "featuredImage",
  "ogImage",
  "thumbnail",
  "background"
]);

function absoluteAsset(v: string): string {
  if (/^https?:\/\//i.test(v) || v.startsWith("//")) return v;
  const p = v.startsWith("/media") ? v.replace(/^\/media\/?/, "/") : v;
  if (STATIC_EXPORT) return p;
  return p.startsWith("/uploads/") ? `${API_URL}${p}` : v;
}

function normalizeAssets<T>(node: T): T {
  if (Array.isArray(node)) {
    return node.map((n) => normalizeAssets(n)) as unknown as T;
  }
  if (node !== null && typeof node === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(node)) {
      out[key] = ASSET_KEYS.has(key) && typeof value === "string" ? absoluteAsset(value) : normalizeAssets(value);
    }
    return out as T;
  }
  return node;
}

const PUBLIC_REVALIDATE = 60;

async function fetcher<T>(path: string, revalidate = PUBLIC_REVALIDATE): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}/api${path}`, {
      ...(STATIC_EXPORT ? {} : { next: { revalidate } }),
      headers: { accept: "application/json" }
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { success: boolean; data: T };
    return json.data;
  } catch {
    return null;
  }
}

async function fetchData<T>(path: string, revalidate = PUBLIC_REVALIDATE): Promise<{ success: boolean; data: T } | null> {
  try {
    const res = await fetch(`${API_URL}/api${path}`, {
      ...(STATIC_EXPORT ? {} : { next: { revalidate } }),
      headers: { accept: "application/json" }
    });
    if (!res.ok) return null;
    return (await res.json()) as { success: boolean; data: T };
  } catch {
    return null;
  }
}

export function getSite() {
  return fetchData<any>("/site", 300).then((json) => (json?.data?.site ? normalizeAssets(json.data.site) : null));
}

export function getAnalytics() {
  return fetchData<any>("/site", 300).then((json) => json?.data?.analytics ?? null);
}

export interface MenuNode {
  label: string;
  href: string;
  external?: boolean;
  children?: MenuNode[];
}

function buildMenuTree(items: any[] | undefined): MenuNode[] {
  if (!Array.isArray(items) || !items.length) return [];
  const byId = new Map<string, any>(items.map((i) => [String(i._id), { ...i, children: [] as any[] }]));
  const roots: any[] = [];
  for (const item of byId.values()) {
    const parent = item.parentId ? byId.get(String(item.parentId)) : null;
    if (parent) parent.children.push(item);
    else roots.push(item);
  }
  const toNodes = (list: any[]): MenuNode[] =>
    list
      .filter((i) => i.visible !== false)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .map((i) => ({
        label: i.label,
        href: i.url || "",
        children: i.children?.length ? toNodes(i.children) : undefined
      }));
  return toNodes(roots);
}

export function getMenu(location = "header") {
  return fetcher<any>(`/menu/${encodeURIComponent(location)}`, 60).then((menu) =>
    menu ? { ...menu, items: buildMenuTree(menu.items) } : menu
  );
}

// Sanskrit is retired (it has no CMS page — see the /sanskrit redirect in
// next.config.mjs). Remnant CMS copy still lists it in a few bullet lists, so
// drop those entries as page HTML is loaded rather than editing the CMS.
const RETIRED_TERMS = ["Sanskrit"];

function stripRetiredListItems(html: string): string {
  if (!html || !RETIRED_TERMS.some((t) => html.includes(t))) return html;
  return html.replace(/<li\b[^>]*>((?:(?!<\/li>)[\s\S])*)<\/li>/gi, (match, inner) =>
    RETIRED_TERMS.some((t) => inner.includes(t)) ? "" : match
  );
}

function stripRetiredContent<T>(node: T): T {
  if (Array.isArray(node)) return node.map((n) => stripRetiredContent(n)) as unknown as T;
  if (node !== null && typeof node === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(node)) {
      out[key] = typeof value === "string" ? stripRetiredListItems(value) : stripRetiredContent(value);
    }
    return out as T;
  }
  return node;
}

export function getPage(slug: string) {
  return fetcher<any>(`/pages/slug/${encodeURIComponent(slug)}`, 60).then((page) =>
    page ? stripRetiredContent(normalizeAssets(page)) : null
  );
}

export function getPages() {
  return fetcher<any>("/pages", 60).then((pages) =>
    Array.isArray(pages) ? stripRetiredContent(normalizeAssets(pages)) : pages
  );
}

export function getLanguages(category?: string) {
  const q = category ? `?category=${encodeURIComponent(category)}` : "";
  return fetcher<any[]>(`/languages${q}`, 60);
}

export function getCourses() {
  return fetcher<any[]>("/courses", 60);
}

export function getExams() {
  return fetcher<any[]>("/exams", 60);
}

export function getTestimonials() {
  return fetcher<any[]>("/testimonials", 60);
}

export function getGallery() {
  return fetcher<any[]>("/gallery", 60).then((items) => (Array.isArray(items) ? normalizeAssets(items) : items));
}

export function getFaqs() {
  return fetcher<any[]>("/faqs", 60);
}

export function getRedirects() {
  return fetcher<any[]>("/redirects", 60);
}

export function getSitemapData() {
  return fetcher<any>("/sitemap-data", 3600);
}

export interface Asset {
  slug: string;
  type: string;
}

export type Section = {
  type: string;
  title?: string;
  subtitle?: string;
  content?: string;
  images?: Array<{ src: string; alt?: string; caption?: string; width?: number; height?: number }>;
  buttons?: Array<{ label: string; href: string; variant?: "primary" | "secondary" | "outline" | "link"; external?: boolean }>;
  links?: Array<{ label: string; href: string }>;
  items?: any[];
  visible?: boolean;
  sortOrder?: number;
  background?: { color?: string; image?: string; size?: string };
  settings?: Record<string, unknown>;
};