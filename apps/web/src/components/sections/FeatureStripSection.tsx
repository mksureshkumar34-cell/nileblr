import type { Section } from "@/lib/api";

export default function FeatureStripSection({ section }: { section: Section }) {
  if (!section.items?.length) return null;
  const settings = (section.settings || {}) as Record<string, any>;
  return (
    <section className="feature-strip">
      <div className="container" style={{ padding: "80px 20px" }}>
        <div className="feature-items">
          {section.items.map((f, i) => {
            const title = typeof f === "string" ? f : (f as any).title || "";
            const content = typeof f === "string" ? "" : (f as any).content || "";
            return (
              <div className="single-course-box" key={i}>
                <h3 className="fw-semibold">{title}</h3>
                {content ? <p dangerouslySetInnerHTML={{ __html: content }} /> : null}
                <a className="default-btn" href={settings.buttonHref || "/enquiry/"} style={{ textDecoration: "none" }}>
                  {settings.buttonLabel || "CONNECT WITH US"}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}