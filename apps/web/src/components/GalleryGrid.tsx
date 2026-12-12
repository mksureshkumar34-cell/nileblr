"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type GalleryImage = {
  src: string;
  alt?: string;
  caption?: string;
  category?: string;
  width?: number;
  height?: number;
};

// Used for photos whose pixel size isn't known (e.g. added through the admin without width/height).
const DEFAULT_RATIO = 4 / 3;

export default function GalleryGrid({
  images,
  showFilters = false,
  rowHeight = 200
}: {
  images: GalleryImage[];
  showFilters?: boolean;
  rowHeight?: number;
}) {
  const categories = useMemo(() => {
    const seen: string[] = [];
    images.forEach((img) => {
      if (img.category && !seen.includes(img.category)) seen.push(img.category);
    });
    return seen;
  }, [images]);

  const [category, setCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);

  const visible = useMemo(
    () => (category === "All" ? images : images.filter((img) => img.category === category)),
    [images, category]
  );
  const current = openIndex !== null ? visible[openIndex] : undefined;

  const close = useCallback(() => {
    setOpenIndex(null);
    lastTrigger.current?.focus();
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => setOpenIndex((i) => (i === null ? i : (i + dir + visible.length) % visible.length)),
    [visible.length]
  );

  useEffect(() => {
    if (openIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>(".lightbox-close")?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") return close();
      if (e.key === "ArrowRight") return step(1);
      if (e.key === "ArrowLeft") return step(-1);
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button"));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openIndex === null, close, step]); // eslint-disable-line react-hooks/exhaustive-deps

  // Warm the cache for the neighbouring photos so next/previous feels instant.
  useEffect(() => {
    if (openIndex === null || visible.length < 2) return;
    [1, -1].forEach((d) => {
      const n = visible[(openIndex + d + visible.length) % visible.length];
      if (n) new Image().src = n.src;
    });
  }, [openIndex, visible]);

  function openAt(index: number, el: HTMLElement) {
    lastTrigger.current = el;
    setOpenIndex(index);
  }

  return (
    <>
      {showFilters && categories.length > 1 && (
        <div className="gallery-filters" role="group" aria-label="Filter photos by category">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              className={`gallery-chip${category === c ? " active" : ""}`}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
              <span className="gallery-chip-count">
                {c === "All" ? images.length : images.filter((img) => img.category === c).length}
              </span>
            </button>
          ))}
        </div>
      )}

      <ul className="gallery-grid" style={{ ["--gallery-row" as string]: `${rowHeight}px` } as React.CSSProperties}>
        {visible.map((img, i) => {
          const ratio = img.width && img.height ? img.width / img.height : DEFAULT_RATIO;
          return (
            <li key={img.src} className="gallery-tile" style={{ ["--ar" as string]: ratio } as React.CSSProperties}>
              <button
                type="button"
                aria-label={img.alt ? `View larger: ${img.alt}` : "View larger photo"}
                onClick={(e) => openAt(i, e.currentTarget)}
              >
                <img src={img.src} alt={img.alt || "Nile gallery photo"} width={img.width} height={img.height} loading="lazy" decoding="async" />
              </button>
            </li>
          );
        })}
      </ul>

      {current && openIndex !== null && (
        <div ref={dialogRef} className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          <div
            className="lightbox-stage"
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => {
              swipeStart.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (swipeStart.current === null) return;
              const dx = e.clientX - swipeStart.current;
              swipeStart.current = null;
              if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
            }}
          >
            <img key={current.src} className="lightbox-img" src={current.src} alt={current.alt || ""} draggable={false} />
            {(current.caption || current.alt) && <p className="lightbox-caption">{current.caption || current.alt}</p>}
            <p className="lightbox-count">
              {openIndex + 1} / {visible.length}
            </p>
          </div>
          <button
            type="button"
            className="lightbox-btn lightbox-close"
            aria-label="Close photo viewer"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
          >
            ✕
          </button>
          {visible.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-btn lightbox-prev"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
              >
                ‹
              </button>
              <button
                type="button"
                className="lightbox-btn lightbox-next"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
              >
                ›
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
