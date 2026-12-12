import type { Section } from "@/lib/api";

export default function AccordionSection({ section }: { section: Section }) {
  const items = (section.items as Array<{ title?: string; content?: string }> | undefined) || [];
  if (!items.length) return null;

  return (
    <section className={`section${section.settings?.soft ? " soft" : ""}`}>
      <div className="container" style={{ maxWidth: 900 }}>
        {section.title && (
          <div className="section-head text-center" style={{ marginLeft: "auto", marginRight: "auto" }}>
            {section.subtitle && <div className="section-eyebrow">{section.subtitle}</div>}
            <h2>{section.title}</h2>
          </div>
        )}
        {items.map((item, i) => (
          <details className="faq" key={i}>
            <summary>{item.title}</summary>
            <div className="faq-answer rich-content" dangerouslySetInnerHTML={{ __html: item.content || "" }} />
          </details>
        ))}
      </div>
    </section>
  );
}
