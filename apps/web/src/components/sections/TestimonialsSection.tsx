import { getTestimonials, type Section } from "@/lib/api";

export default async function TestimonialsSection({ section }: { section: Section }) {
  const items = (await getTestimonials()) || [];
  if (!items.length) return null;
  return (
    <section className={`section${section.settings?.soft ? " soft" : ""}`}>
      <div className="container">
        {section.title && (
          <div className="section-head text-center" style={{ marginLeft: "auto", marginRight: "auto" }}>
            <div className="section-eyebrow">{section.subtitle || "Testimonials"}</div>
            <h2>{section.title}</h2>
          </div>
        )}
        <div className="grid-3">
          {items.map((t) => (
            <blockquote className="tquote" key={t._id || t.id}>
              <p style={{ margin: 0 }}>“{t.testimonial}”</p>
              <div className="t-name">— {t.name}</div>
              {t.designation && <div className="t-meta">{t.designation}</div>}
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}