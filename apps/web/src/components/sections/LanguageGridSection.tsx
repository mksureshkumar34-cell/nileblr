import { getLanguages, type Section } from "@/lib/api";

export default async function LanguageGridSection({ section }: { section: Section }) {
  const links = section.links || [];
  const images = section.images || [];
  const caption = (section.settings as any)?.caption as string | undefined;
  const languages: Array<{ name: string; href: string; image?: string }> = links.length
    ? links.map((l, i) => ({ name: l.label, href: l.href, image: images[i]?.src }))
    : [];

  if (!languages.length) {
    const all = (await getLanguages()) || [];
    for (const l of all) languages.push({ name: l.name, href: `/${l.slug}/`, image: undefined });
  }

  if (!languages.length) return null;

  const hasImages = languages.some((l) => l.image);

  return (
    <section className={`section${section.settings?.soft ? " soft" : ""}`}>
      <div className="container">
        {section.title && (
          <div className="section-head text-center" style={{ marginLeft: "auto", marginRight: "auto" }}>
            <h2>{section.title}</h2>
          </div>
        )}
        {section.content && (
          <div className="text-center" style={{ maxWidth: 720, margin: "0 auto 24px" }} dangerouslySetInnerHTML={{ __html: section.content }} />
        )}
        {hasImages ? (
          <div className="grid-4">
            {languages.map((l, i) => (
              <a key={i} className="card lang-card" href={l.href}>
                {l.image && <img src={l.image} alt={l.name} loading="lazy" />}
                <h3>{l.name}</h3>
                {caption ? <span className="lang-card-link">{caption}</span> : <span className="lang-card-link">Read More</span>}
              </a>
            ))}
          </div>
        ) : (
          <div className="grid-3">
            {languages.map((l, i) => (
              <a key={i} className="single-course-box" href={l.href} style={{ textDecoration: "none", display: "block" }}>
                <h3 className="fw-semibold">{l.name}</h3>
                {caption && <p style={{ marginBottom: 0 }}>{caption}</p>}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}