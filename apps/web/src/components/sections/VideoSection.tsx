import type { Section } from "@/lib/api";

function isYouTube(src: string): boolean {
  return /(?:youtube\.com|youtu\.be)/i.test(src);
}

export default function VideoSection({ section }: { section: Section }) {
  const videos = section.items?.filter((v: any) => v.href || v.src || v.url) as
    | Array<{ href?: string; src?: string; url?: string; title?: string }>
    | undefined;

  return (
    <section className={`section${section.settings?.soft ? " soft" : ""}`}>
      <div className="container">
        {section.title && (
          <div className="section-head text-center" style={{ marginLeft: "auto", marginRight: "auto" }}>
            <h2>{section.title}</h2>
          </div>
        )}
        {videos?.length ? (
          <div className="grid-3">
            {videos.map((v, i) => {
              const src = v.href || v.src || v.url;
              return src && isYouTube(src) ? (
                <div key={i} style={{ position: "relative", paddingBottom: "56.25%", height: 0, borderRadius: 15, overflow: "hidden" }}>
                  <iframe
                    title={v.title || "Video"}
                    src={src}
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <video key={i} controls preload="none" style={{ width: "100%", borderRadius: 15 }} src={src} />
              );
            })}
          </div>
        ) : (
          <p className="text-center">{section.content || "Videos will be published here as they become available."}</p>
        )}
      </div>
    </section>
  );
}