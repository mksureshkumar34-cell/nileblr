import Link from "next/link";
import { getGallery, type Section } from "@/lib/api";
import GalleryGrid, { type GalleryImage } from "../GalleryGrid";

export default async function GallerySection({ section }: { section: Section }) {
  const settings = (section.settings || {}) as Record<string, any>;
  const explicit = !!section.images?.length;

  let images: GalleryImage[];
  if (explicit) {
    images = section.images!
      .map((img) => ({ src: img.src, alt: img.alt || "", caption: img.caption || "", width: img.width, height: img.height }))
      .filter((img) => img.src);
  } else {
    let items = (await getGallery()) || [];
    if (settings.featured) items = items.filter((g) => g.featured);
    if (settings.category) items = items.filter((g) => g.category === settings.category);
    if (settings.limit) items = items.slice(0, Number(settings.limit));
    images = items
      .map((g) => ({
        src: g.image || g.url,
        alt: g.title || g.caption || "",
        caption: g.caption || "",
        category: g.category,
        width: g.width,
        height: g.height
      }))
      .filter((img) => img.src);
  }

  if (!images.length) {
    return (
      <section className="section">
        <div className="container text-center">
          {section.title && <h2>{section.title}</h2>}
          <p>Images will be published here as they become available.</p>
        </div>
      </section>
    );
  }

  // Category chips only make sense on a full, collection-driven gallery.
  const showFilters = settings.filters ?? (!explicit && !settings.featured && !settings.limit && !settings.category);
  const rowHeight = Number(settings.rowHeight) || 200;

  return (
    <section className={`section${section.settings?.soft ? " soft" : ""}`}>
      <div className="container">
        {section.title && (
          <div className="section-head text-center" style={{ marginLeft: "auto", marginRight: "auto" }}>
            {section.subtitle && <div className="section-eyebrow">{section.subtitle}</div>}
            <h2>{section.title}</h2>
          </div>
        )}
        <GalleryGrid images={images} showFilters={!!showFilters} rowHeight={rowHeight} />
        {section.buttons?.length ? (
          <div className="gallery-actions">
            {section.buttons.map((b, i) => (
              <Link key={i} className={`button ${b.variant || "primary"}`} href={b.href || "#"}>
                {b.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
