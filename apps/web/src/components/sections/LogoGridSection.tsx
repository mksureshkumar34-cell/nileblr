import type { Section } from "@/lib/api";

export default function LogoGridSection({ section }: { section: Section }) {
  const logos =
    section.images?.length ? section.images : section.items?.length ? section.items.map((i: any) => ({ src: i.src || i.image, alt: i.alt || i.label || "" })) : [];

  if (!logos.length) return null;

  const carousel = (section.settings as any)?.layout === "carousel";
  const visible = logos.filter((l) => l.src);

  return (
    <section className={`section${section.settings?.soft ? " soft" : ""}`}>
      <div className={carousel ? "container logo-carousel-container" : "container"}>
        {section.title && (
          <div className="section-head text-center" style={{ marginLeft: "auto", marginRight: "auto" }}>
            <div className="section-eyebrow">{section.subtitle || "Our Clientele"}</div>
            <h2>{section.title}</h2>
          </div>
        )}
        {carousel ? (
          <div className="logo-carousel">
            <div className="logo-carousel-track">
              {[...visible, ...visible].map((l, i) => (
                <span className="logo-cell" key={i} aria-hidden={i >= visible.length ? true : undefined}>
                  <img src={l.src} alt={l.alt || "Client logo"} loading={i < visible.length ? "eager" : "lazy"} />
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="logo-grid">
            {visible.map((l, i) => (
              <span className="logo-cell" key={i}>
                <img src={l.src} alt={l.alt || "Client logo"} loading="lazy" />
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}