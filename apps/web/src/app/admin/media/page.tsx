"use client";

import { useEffect, useRef, useState } from "react";
import { adminGet, adminDelete, uploadMedia, AdminApiError } from "@/lib/admin-api";

interface MediaDoc {
  _id: string;
  url: string;
  filename: string;
  originalName?: string;
  alt?: string;
  size?: number;
  mimeType?: string;
}

function formatSize(bytes?: number) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function MediaPage() {
  const [items, setItems] = useState<MediaDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  function load() {
    setLoading(true);
    setError("");
    const q = search ? `?search=${encodeURIComponent(search)}&limit=200` : "?limit=200";
    adminGet<MediaDoc[]>(`/media${q}`)
      .then((res) => setItems(res.data || []))
      .catch((err) => {
        if (err instanceof AdminApiError && err.status === 401) return;
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleFiles(files: FileList | null) {
    if (!files || !files.length) return;
    setUploading(true);
    setError("");
    try {
      for (const file of Array.from(files)) {
        await uploadMedia(file, { title: file.name });
      }
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function remove(doc: MediaDoc) {
    if (!window.confirm("Delete this file? Pages referencing it will show a broken image.")) return;
    try {
      await adminDelete(`/media/${doc._id}`);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  }

  function copyUrl(url: string) {
    navigator.clipboard?.writeText(url).then(() => {
      setCopied(url);
      setTimeout(() => setCopied(null), 1500);
    });
  }

  return (
    <div>
      <div className="admin-toolbar">
        <h2 style={{ margin: 0 }}>Media Library</h2>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            type="search"
            placeholder="Search files…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && load()}
          />
          <button className="admin-btn" type="button" onClick={load}>
            Search
          </button>
          <button className="admin-btn primary" type="button" onClick={() => fileInput.current?.click()} disabled={uploading}>
            {uploading ? "Uploading…" : "+ Upload"}
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            multiple
            style={{ display: "none" }}
            onChange={(e) => {
              handleFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </div>
      </div>

      {error && <div className="admin-alert error">{error}</div>}

      {loading ? (
        <div className="admin-empty">Loading…</div>
      ) : items.length === 0 ? (
        <div className="admin-empty">No media uploaded yet.</div>
      ) : (
        <div className="admin-media-grid">
          {items.map((m) => (
            <div className="admin-media-item" key={m._id}>
              <div className="thumb">
                <img src={m.url} alt={m.alt || m.filename} loading="lazy" />
              </div>
              <div className="meta">
                <div title={m.originalName || m.filename}>{m.originalName || m.filename}</div>
                <div>{formatSize(m.size)}</div>
                <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                  <button className="admin-btn small" type="button" onClick={() => copyUrl(m.url)}>
                    {copied === m.url ? "Copied" : "Copy URL"}
                  </button>
                  <button className="admin-btn small danger" type="button" onClick={() => remove(m)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
