"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { adminGet, adminPost, adminPut, adminDelete, uploadMedia, AdminApiError } from "@/lib/admin-api";

interface PageForm {
  name: string;
  slug: string;
  pageTitle: string;
  title: string;
  breadcrumbName: string;
  excerpt: string;
  featuredImage: string;
  status: string;
  template: string;
  content: string;
  seoTitle: string;
  seoDescription: string;
  includeInSitemap: boolean;
  sectionsJson: string;
}

const EMPTY: PageForm = {
  name: "",
  slug: "",
  pageTitle: "",
  title: "",
  breadcrumbName: "",
  excerpt: "",
  featuredImage: "",
  status: "published",
  template: "default",
  content: "",
  seoTitle: "",
  seoDescription: "",
  includeInSitemap: true,
  sectionsJson: "[]"
};

const SECTION_HELP = `Section "type" values: hero, featureStrip, richText, cta, statistics, logoGrid,
testimonials, gallery, faq, languageGrid, courseGrid, video, contact, accordion.
Common fields per section: title, subtitle (eyebrow text shown above the heading on
logoGrid/testimonials/faq/cta/accordion), content (HTML), images: [{src, alt}],
buttons: [{label, href, variant}], links: [{label, href}] (richText renders these as a
plain link list when there's no image), items: [{title, content}] (accordion), stats:
[{value, label}], sortOrder, visible.
settings (free-form object) recognized keys: settings.soft (boolean, softer section
background), settings.imageFit: "contain" (richText — fits small/transparent images
instead of covering), settings.layout: "stacked" (richText) or "carousel" (logoGrid),
settings.formHeading (contact — overrides "Send us an enquiry" card title).
gallery section: with no images listed it shows the Gallery collection; settings.featured (true) shows only
photos flagged "Show on home page", settings.limit (number), settings.category (text), settings.rowHeight
(px, default 200 — bigger = fewer, larger photos per row), settings.filters (false hides the category chips).
hero section: each items[i] may add position (CSS background-position, e.g. "center 30%") to keep faces in frame.
Reserved system pages: slug "__footer" supplies the footer newsletter widget (its
richText section's title/subtitle/content/buttons[0] become the heading/description/
consent text/CTA), slug "__404" supplies the not-found page's sections. Both fall back
to built-in defaults if the page doesn't exist, and are hidden from "View live" links.`;

export default function PageEditor() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const isNew = params.id === "new";

  const [form, setForm] = useState<PageForm>(EMPTY);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isNew) return;
    adminGet<any>(`/pages/${params.id}`)
      .then((res) => {
        const d = res.data || {};
        const seo = d.seo || {};
        setForm({
          name: d.name || "",
          slug: d.slug || "",
          pageTitle: d.pageTitle || "",
          title: d.title || "",
          breadcrumbName: d.breadcrumbName || "",
          excerpt: d.excerpt || "",
          featuredImage: d.featuredImage || "",
          status: d.status || "published",
          template: d.template || "default",
          content: d.content || "",
          seoTitle: seo.seoTitle || "",
          seoDescription: seo.seoDescription || "",
          includeInSitemap: seo.includeInSitemap !== false,
          sectionsJson: JSON.stringify(d.sections || [], null, 2)
        });
      })
      .catch((err) => {
        if (err instanceof AdminApiError && err.status === 401) return;
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [isNew, params.id]);

  function set<K extends keyof PageForm>(key: K, value: PageForm[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleUpload(file: File) {
    setUploading(true);
    try {
      const media = await uploadMedia(file);
      set("featuredImage", media.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess(false);

    let sections: unknown;
    try {
      sections = JSON.parse(form.sectionsJson || "[]");
      if (!Array.isArray(sections)) throw new Error("Sections must be a JSON array");
    } catch (err) {
      setError(`Sections JSON is invalid: ${err instanceof Error ? err.message : "parse error"}`);
      return;
    }

    setSaving(true);
    const body = {
      name: form.name,
      slug: form.slug || undefined,
      pageTitle: form.pageTitle,
      title: form.title,
      breadcrumbName: form.breadcrumbName,
      excerpt: form.excerpt,
      featuredImage: form.featuredImage,
      status: form.status,
      template: form.template,
      content: form.content,
      seo: { seoTitle: form.seoTitle, seoDescription: form.seoDescription, includeInSitemap: form.includeInSitemap, robots: { index: true, follow: true } },
      sections
    };
    try {
      if (isNew) {
        const res = await adminPost<any>("/pages", body);
        router.replace(`/admin/pages/${res.data._id}/`);
      } else {
        await adminPut(`/pages/${params.id}`, body);
        setSuccess(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (isNew) return;
    if (!window.confirm("Delete this page? This cannot be undone.")) return;
    try {
      await adminDelete(`/pages/${params.id}`);
      router.replace("/admin/pages/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  }

  if (loading) return <div className="admin-empty">Loading…</div>;

  return (
    <div>
      <div className="admin-toolbar">
        <h2 style={{ margin: 0 }}>{isNew ? "New Page" : `Edit: ${form.name || "Page"}`}</h2>
        {!isNew && !form.slug.startsWith("__") && (
          <a className="admin-btn small" href={`/${form.slug === "home" ? "" : form.slug + "/"}`} target="_blank" rel="noreferrer">
            View live ↗
          </a>
        )}
      </div>

      {error && <div className="admin-alert error">{error}</div>}
      {success && <div className="admin-alert success">Saved.</div>}

      <form onSubmit={submit}>
        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>Page basics</h3>
          <div className="admin-form-grid">
            <div className="admin-form-row">
              <label>Name *</label>
              <input required value={form.name} onChange={(e) => set("name", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>Slug</label>
              <input value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="auto-generated from name if blank" />
              <div className="hint">URL will be /{form.slug || "…"}/</div>
            </div>
            <div className="admin-form-row">
              <label>Status</label>
              <select value={form.status} onChange={(e) => set("status", e.target.value)}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <div className="admin-form-row">
              <label>Breadcrumb / heading label</label>
              <input value={form.breadcrumbName || form.title} onChange={(e) => { set("breadcrumbName", e.target.value); set("title", e.target.value); }} />
              <div className="hint">Shown in the breadcrumb and as the page heading when it has no sections.</div>
            </div>
            <div className="admin-form-row" style={{ gridColumn: "1 / -1" }}>
              <label>Excerpt</label>
              <input value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>Featured image</label>
              <input value={form.featuredImage} onChange={(e) => set("featuredImage", e.target.value)} />
              <div style={{ marginTop: 6 }}>
                <label className="admin-btn small" style={{ cursor: "pointer" }}>
                  {uploading ? "Uploading…" : "Upload"}
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleUpload(file);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>SEO</h3>
          <div className="admin-form-grid">
            <div className="admin-form-row" style={{ gridColumn: "1 / -1" }}>
              <label>SEO title</label>
              <input value={form.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} />
            </div>
            <div className="admin-form-row" style={{ gridColumn: "1 / -1" }}>
              <label>SEO description</label>
              <textarea value={form.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <div className="admin-checkbox-row">
                <input
                  id="includeInSitemap"
                  type="checkbox"
                  checked={form.includeInSitemap}
                  onChange={(e) => set("includeInSitemap", e.target.checked)}
                />
                <label htmlFor="includeInSitemap" style={{ margin: 0 }}>
                  Include in sitemap.xml
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>Fallback content</h3>
          <p className="hint" style={{ marginTop: 0 }}>Only shown if this page has no sections below.</p>
          <div className="admin-form-row">
            <textarea className="mono" value={form.content} onChange={(e) => set("content", e.target.value)} placeholder="HTML content" />
          </div>
        </div>

        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>Sections</h3>
          <p className="hint" style={{ marginTop: 0, whiteSpace: "pre-line" }}>{SECTION_HELP}</p>
          <div className="admin-form-row">
            <textarea
              className="mono"
              style={{ minHeight: 320 }}
              value={form.sectionsJson}
              onChange={(e) => set("sectionsJson", e.target.value)}
            />
          </div>
        </div>

        <div className="admin-form-actions">
          <button className="admin-btn primary" type="submit" disabled={saving}>
            {saving ? "Saving…" : isNew ? "Create page" : "Save changes"}
          </button>
          {!isNew && (
            <button className="admin-btn danger" type="button" onClick={remove}>
              Delete page
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
