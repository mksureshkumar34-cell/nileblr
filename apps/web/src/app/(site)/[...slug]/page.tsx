import type { Metadata } from "next";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { getPage, getPages, getRedirects, getSite, SITE_URL } from "@/lib/api";
import SectionRenderer from "@/components/SectionRenderer";
import JsonLd from "@/components/JsonLd";

export async function generateStaticParams() {
  if (process.env.STATIC_EXPORT !== "1") return [];
  const pages = (await getPages()) || [];
  const slugs = new Set<string>();
  for (const p of pages) {
    const slug = typeof p?.slug === "string" ? p.slug : "";
    if (!slug || slug === "home" || slug.startsWith("__")) continue;
    slugs.add(slug);
  }
  return Array.from(slugs).map((slug) => ({ slug: slug.split("/") }));
}

function slugFromParams(params: { slug?: string[] }): string {
  const parts = params.slug || [];
  return parts.map((p) => p.toLowerCase()).join("/");
}

function normalize(p: string): string {
  let s = (p || "").trim().toLowerCase();
  if (!s.startsWith("/")) s = `/${s}`;
  if (s.length > 1 && s.endsWith("/")) s = s.slice(0, -1);
  return s;
}

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const { slug: raw } = await params;
  const slug = slugFromParams({ slug: raw });
  const [page, site] = await Promise.all([getPage(slug), getSite()]);

  if (!page) {
    return { title: "Page Not Found", robots: { index: false, follow: false } };
  }

  const seo = (page.seo || {}) as Record<string, any>;
  const title = seo.seoTitle || page.title || page.name;
  const description = seo.seoDescription || page.excerpt || "";

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/${slug}/` },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/${slug}/`,
      title,
      description,
      images: page.featuredImage ? [{ url: page.featuredImage }] : undefined,
      siteName: site?.businessName || "NILE - Institute of Languages & Education"
    },
    robots: seo.robots || { index: true, follow: true }
  };
}

export default async function SlugPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug: raw } = await params;
  const slug = slugFromParams({ slug: raw });
  const path = normalize(`/${slug}`);

  const page = await getPage(slug);

  if (!page) {
    const redirects = await getRedirects();
    const redir = redirects?.find((r: any) => r.from && normalize(r.from) === path);
    if (redir) {
      const status = redir.statusCode || 308;
      const dest = normalize(redir.to);
      if (status === 301 || status === 308) permanentRedirect(dest);
      redirect(dest);
    }
    notFound();
  }

  const sections =
    page.sections
      ?.filter((s: any) => s.visible !== false)
      .sort((a: any, b: any) => (a.sortOrder || 0) - (b.sortOrder || 0)) || [];

  const sidebars = Array.isArray(page.sidebarMenus) && page.sidebarMenus.length ? page.sidebarMenus : null;

  const contentSections = sections.filter((s: any) => s.type !== "cta");
  const ctaSections = sections.filter((s: any) => s.type === "cta");

  const pageJson = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.seo?.seoTitle || page.title,
    description: page.excerpt || undefined,
    url: `${SITE_URL}/${slug}/`,
    isPartOf: { "@type": "WebSite", name: "NILE - Institute of Languages & Education", url: SITE_URL }
  };

  return (
    <article>
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <span>{page.breadcrumbName || page.title}</span>
        </nav>
      </div>
      <JsonLd data={pageJson} />
      {sidebars ? (
        <div className="page-with-sidebar">
          <div className="page-main">
            {contentSections.length ? (
              contentSections.map((section: any, i: number) => <SectionRenderer key={i} section={section} page={page} />)
            ) : (
              <section className="section">
                <div className="container">
                  <h1>{page.title}</h1>
                  {page.content && <div className="rich-content" dangerouslySetInnerHTML={{ __html: page.content }} />}
                </div>
              </section>
            )}
          </div>
          <aside className="page-sidebar">
            {sidebars.map((menu: any, mi: number) => (
              <div className="sidebar-widget" key={mi}>
                <h3>{menu.title}</h3>
                <nav aria-label={menu.title}>
                  <ul>
                    {menu.links.map((link: any, li: number) => (
                      <li key={li}>
                        <a className={normalize(link.href) === `/${slug}` ? "active" : ""} href={normalize(link.href) || "/"}>
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            ))}
          </aside>
        </div>
      ) : contentSections.length ? (
        contentSections.map((section: any, i: number) => <SectionRenderer key={i} section={section} page={page} />)
      ) : (
        <section className="section">
          <div className="container">
            <h1>{page.title}</h1>
            {page.content && <div className="rich-content" dangerouslySetInnerHTML={{ __html: page.content }} />}
          </div>
        </section>
      )}
      {ctaSections.map((section: any, i: number) => (
        <SectionRenderer key={`cta-${i}`} section={section} page={page} />
      ))}
    </article>
  );
}