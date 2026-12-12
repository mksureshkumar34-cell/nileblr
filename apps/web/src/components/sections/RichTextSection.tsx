import type { Section } from "@/lib/api";

export default function RichTextSection({ section }: { section: Section }) {
  const image = section.images?.[0];
  const content = section.content || section.title;
  if (!content && !image && !section.links?.length) return null;

  // Small icon/illustration assets (transparent PNGs, logos) look cropped and
  // stretched under the default photo-style cover treatment — opt those in
  // via settings.imageFit: "contain" to show the whole graphic, padded.
  const imageFit = (section.settings as any)?.imageFit;
  const imageClass = imageFit === "contain" ? "richtext-about-image richtext-about-image-contain" : "richtext-about-image";
  const stacked = (section.settings as any)?.layout === "stacked";
  const wrapperClass = image && content ? (stacked ? "richtext-about-stacked" : "grid-2 richtext-about") : "";
  // Image-less rich text with no card wrapper is long-form prose (policy pages,
  // long article copy) — keep it in a readable column instead of full-bleed.
  const isProse = !wrapperClass && !section.settings?.soft;

  return (
    <section className={`section${section.settings?.soft ? " soft" : ""}${isProse ? " section-prose" : ""}`}>
      <div className="container">
        <div className={wrapperClass || (isProse ? "page-prose" : "")}>
          {image && content && (
            <figure className={imageClass}>
              {image.src && <img src={image.src} alt={image.alt || ""} loading="lazy" />}
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          )}
          <div className={image && content ? "richtext-about-content" : ""}>
            {section.title && <h2>{section.title}</h2>}
            {section.content && <div className="rich-content" dangerouslySetInnerHTML={{ __html: section.content }} />}
            {!image && section.links?.length ? (
              <ul className="richtext-links">
                {section.links.map((l, i) => (
                  <li key={i}>
                    <a href={l.href || "#"}>{l.label}</a>
                  </li>
                ))}
              </ul>
            ) : null}
            {section.buttons?.length ? (
              <div className="richtext-about-actions">
                {section.buttons.map((b, i) => (
                  <a key={i} className={`button ${b.variant || "primary"}`} href={b.href || "#"}>
                    {b.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}