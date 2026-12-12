import type { Section } from "@/lib/api";

function ButtonIcon({ href }: { href: string }) {
  if (href.startsWith("tel:")) {
    return (
      <svg className="cta-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z" />
      </svg>
    );
  }
  if (href.startsWith("mailto:")) {
    return (
      <svg className="cta-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zm1.4 2 6.1 5 6.1-5H5.4zM19 9.4l-6.4 5.2a1 1 0 0 1-1.2 0L5 9.4V16h14V9.4z" />
      </svg>
    );
  }
  return (
    <svg className="cta-icon cta-icon-arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CTASection({ section }: { section: Section }) {
  const buttons =
    section.buttons?.length
      ? section.buttons
      : [
          { label: "Get free quote", href: "/enquiry/", variant: "primary" as const },
          { label: "9019891318", href: "tel:9019891318", variant: "secondary" as const }
        ];
  const icon = section.images?.[0];

  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta-copy">
          {icon?.src && (
            <div className="cta-icon-badge">
              <img src={icon.src} alt={icon.alt || ""} loading="lazy" />
            </div>
          )}
          <div>
            {section.subtitle && <div className="section-eyebrow">{section.subtitle}</div>}
            <h2>{section.title || "Get Started Today"}</h2>
            {section.content && <div dangerouslySetInnerHTML={{ __html: section.content }} />}
          </div>
        </div>
        <div className="cta-actions">
          {buttons.map((b, i) => (
            <a key={i} className={`button ${b.variant || "primary"}`} href={b.href || "#"}>
              <ButtonIcon href={b.href || ""} />
              <span>{b.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
