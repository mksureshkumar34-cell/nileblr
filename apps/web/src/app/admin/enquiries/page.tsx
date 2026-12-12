"use client";

import { useEffect, useState } from "react";
import { adminGet, adminPut, adminDelete, AdminApiError } from "@/lib/admin-api";

interface Enquiry {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  course?: string;
  language?: string;
  message?: string;
  sourcePage?: string;
  status: "New" | "Contacted" | "Qualified" | "Closed" | "Spam";
  createdAt: string;
}

const STATUSES = ["New", "Contacted", "Qualified", "Closed", "Spam"];

export default function EnquiriesPage() {
  const [items, setItems] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  function load() {
    setLoading(true);
    setError("");
    const q = statusFilter ? `?status=${statusFilter}&limit=200` : "?limit=200";
    adminGet<Enquiry[]>(`/enquiries${q}`)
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
  }, [statusFilter]);

  async function setStatus(id: string, status: string) {
    setItems((its) => its.map((i) => (i._id === id ? { ...i, status: status as Enquiry["status"] } : i)));
    try {
      await adminPut(`/enquiries/${id}`, { status });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
      load();
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this enquiry?")) return;
    try {
      await adminDelete(`/enquiries/${id}`);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  }

  return (
    <div>
      <div className="admin-toolbar">
        <h2 style={{ margin: 0 }}>Enquiries</h2>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {error && <div className="admin-alert error">{error}</div>}

      {loading ? (
        <div className="admin-empty">Loading…</div>
      ) : items.length === 0 ? (
        <div className="admin-empty">No enquiries yet.</div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Contact</th>
                <th>Course / Language</th>
                <th>Message</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map((e) => (
                <tr key={e._id}>
                  <td>{new Date(e.createdAt).toLocaleDateString()}</td>
                  <td>{e.name}</td>
                  <td>
                    {e.email && <div>{e.email}</div>}
                    {e.phone && <div>{e.phone}</div>}
                  </td>
                  <td>
                    {e.course && <div>{e.course}</div>}
                    {e.language && <div>{e.language}</div>}
                  </td>
                  <td style={{ maxWidth: 260 }}>{e.message}</td>
                  <td>
                    <select value={e.status} onChange={(ev) => setStatus(e._id, ev.target.value)}>
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="actions">
                    <button className="admin-btn small danger" type="button" onClick={() => remove(e._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
