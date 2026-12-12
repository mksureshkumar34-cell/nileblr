"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { adminGet, adminDelete, AdminApiError } from "@/lib/admin-api";

interface PageDoc {
  _id: string;
  name: string;
  slug: string;
  status: string;
  updatedAt: string;
}

export default function PagesListPage() {
  const [items, setItems] = useState<PageDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  function load() {
    setLoading(true);
    setError("");
    const q = search ? `?search=${encodeURIComponent(search)}&limit=200` : "?limit=200";
    adminGet<PageDoc[]>(`/pages${q}`)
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

  async function remove(id: string) {
    if (!window.confirm("Delete this page? This cannot be undone.")) return;
    try {
      await adminDelete(`/pages/${id}`);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  }

  return (
    <div>
      <div className="admin-toolbar">
        <h2 style={{ margin: 0 }}>Pages</h2>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            type="search"
            placeholder="Search pages…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && load()}
          />
          <button className="admin-btn" type="button" onClick={load}>
            Search
          </button>
          <Link className="admin-btn primary" href="/admin/pages/new/">
            + New Page
          </Link>
        </div>
      </div>

      {error && <div className="admin-alert error">{error}</div>}

      {loading ? (
        <div className="admin-empty">Loading…</div>
      ) : items.length === 0 ? (
        <div className="admin-empty">No pages yet.</div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Slug</th>
              <th>Status</th>
              <th>Updated</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>/{p.slug}/</td>
                <td>
                  <span className={`admin-badge ${p.status}`}>{p.status}</span>
                </td>
                <td>{p.updatedAt ? new Date(p.updatedAt).toLocaleDateString() : "—"}</td>
                <td className="actions">
                  {!p.slug.startsWith("__") && (
                    <>
                      <a className="admin-btn small" href={`/${p.slug === "home" ? "" : p.slug + "/"}`} target="_blank" rel="noreferrer">
                        View
                      </a>{" "}
                    </>
                  )}
                  <Link className="admin-btn small" href={`/admin/pages/${p._id}/`}>
                    Edit
                  </Link>{" "}
                  <button className="admin-btn small danger" type="button" onClick={() => remove(p._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
