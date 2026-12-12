import { getFaqs, type Section } from "@/lib/api";

export default async function FaqSection({ section }: { section: Section }) {
  const faqs = (await getFaqs()) || [];

  if (!faqs.length) {
    if (section.content) {
      return (
        <section className="section">
          <div className="container text-center">
            {section.title && <h2>{section.title}</h2>}
            <div dangerouslySetInnerHTML={{ __html: section.content }} />
          </div>
        </section>
      );
    }
    return null;
  }

  return (
    <section className={`section${section.settings?.soft ? " soft" : ""}`}>
      <div className="container" style={{ maxWidth: 860 }}>
        {section.title && (
          <div className="section-head text-center" style={{ marginLeft: "auto", marginRight: "auto" }}>
            <div className="section-eyebrow">{section.subtitle || "FAQ"}</div>
            <h2>{section.title}</h2>
          </div>
        )}
        {faqs.map((f) => (
          <details className="faq" key={f._id || f.id}>
            <summary>{f.question}</summary>
            <div className="faq-answer" dangerouslySetInnerHTML={{ __html: f.answer }} />
          </details>
        ))}
      </div>
    </section>
  );
}