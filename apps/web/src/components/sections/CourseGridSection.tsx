import { getCourses, type Section } from "@/lib/api";

export default async function CourseGridSection({ section }: { section: Section }) {
  const courses = (await getCourses()) || [];
  const items = section.items?.length ? section.items : courses.map((c) => ({ title: c.name, content: c.description || "" }));
  const settings = (section.settings || {}) as Record<string, any>;

  return (
    <section className={`section courses-area${section.settings?.soft ? " soft" : ""}`}>
      <div className="container">
        {section.title && (
          <div className="section-head text-center" style={{ marginLeft: "auto", marginRight: "auto" }}>
            <h2>{section.title}</h2>
          </div>
        )}
        {section.content && <div className="text-center" style={{ maxWidth: 640, margin: "0 auto 24px" }} dangerouslySetInnerHTML={{ __html: section.content }} />}
        <div className={settings.grid || "grid-3"}>
          {items
            .filter((c: any) => c.title || c.name)
            .map((c: any, i) => (
              c.image ? (
                <div className="card course-card-image" key={i}>
                  <img src={c.image} alt={c.title || c.name || ""} loading="lazy" />
                  <h3>{c.title || c.name}</h3>
                  {c.content && <p>{typeof c.content === "string" ? c.content.replace(/<[^>]+>/g, "") : ""}</p>}
                </div>
              ) : (
                <div className="single-course-item" key={i}>
                  <div className="number lh-1 fw-semibold">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="fw-semibold">{c.title || c.name}</h3>
                  {c.content && <p>{typeof c.content === "string" ? c.content.replace(/<[^>]+>/g, "") : ""}</p>}
                  <a className="link-btn" href={settings.buttonHref || "/courses-offered/"} aria-label={`Learn more about ${c.title || c.name}`}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
                  </a>
                </div>
              )
            ))}
        </div>
      </div>
    </section>
  );
}