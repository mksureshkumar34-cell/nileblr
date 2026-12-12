import type { Section } from "@/lib/api";

export default function StatsSection({ section, page }: { section: Section; page?: any }) {
  const source = (section as any).stats?.length ? (section as any).stats : section.items?.length ? section.items : page?.stats || [];
  const stats = source.map((it: any) => ({ number: it.value, suffix: it.suffix || "", label: it.label }));

  if (!stats.length) return null;

  return (
    <section className="section soft">
      <div className="container">
        {section.title && (
          <div className="section-head text-center" style={{ marginLeft: "auto", marginRight: "auto" }}>
            <h2>{section.title}</h2>
          </div>
        )}
        <div className="stat-grid">
          {stats.map((s: { number: string | number; suffix: string; label: string }, i: number) => (
            <div key={i} className="stat-cell">
              <div className="stat-number">
                {s.number}
                {s.suffix}
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}