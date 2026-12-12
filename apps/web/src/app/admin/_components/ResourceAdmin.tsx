"use client";

import { useEffect, useMemo, useState } from "react";
import { adminGet, adminPost, adminPut, adminDelete, uploadMedia, mediaSrc, AdminApiError } from "@/lib/admin-api";
import type { FieldConfig, ResourceConfig } from "../_lib/resourceConfigs";

function getPath(obj: any, path: string): any {
  return path.split(".").reduce((acc, k) => (acc == null ? acc : acc[k]), obj);
}

function setPath(obj: any, path: string, value: any) {
  const parts = path.split(".");
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (typeof cur[parts[i]] !== "object" || cur[parts[i]] === null) cur[parts[i]] = {};
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = value;
}

function toFormState(fields: FieldConfig[], doc: Record<string, any> | null): Record<string, any> {
  const state: Record<string, any> = {};
  for (const f of fields) {
    const raw = doc ? getPath(doc, f.key) : undefined;
    if (f.type === "tags") state[f.key] = Array.isArray(raw) ? raw.join(", ") : raw || "";
    else if (f.type === "checkbox") state[f.key] = raw === undefined ? true : !!raw;
    else if (f.type === "number") state[f.key] = raw === undefined || raw === null ? "" : String(raw);
    else state[f.key] = raw ?? "";
  }
  return state;
}

function toSubmitBody(fields: FieldConfig[], state: Record<string, any>): Record<string, any> {
  const body: Record<string, any> = {};
  for (const f of fields) {
    let value: any = state[f.key];
    if (f.type === "tags") {
      value = String(value || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (f.type === "number") {
      value = value === "" ? undefined : Number(value);
    } else if (f.type === "checkbox") {
      value = !!value;
    } else if (typeof value === "string" && !value.trim() && !f.required) {
      value = "";
    }
    if (value !== undefined) setPath(body, f.key, value);
  }
  return body;
}

export default function ResourceAdmin({ config }: { config: ResourceConfig }) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<any | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Record<string, any>>({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const q = search ? `?search=${encodeURIComponent(search)}&limit=200` : "?limit=200";
      const res = await adminGet<any[]>(`${config.apiPath}${q}`);
      setItems(res.data || []);
    } catch (err) {
      if (err instanceof AdminApiError && err.status === 401) return;
      setError(err instanceof Error ? err.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.key]);

  function openCreate() {
    setEditing(null);
    setCreating(true);
    setForm(toFormState(config.fields, null));
    setFormError("");
  }

  function openEdit(doc: any) {
    setEditing(doc);
    setCreating(false);
    setForm(toFormState(config.fields, doc));
    setFormError("");
  }

  function closeForm() {
    setEditing(null);
    setCreating(false);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFormError("");
    try {
      const body = toSubmitBody(config.fields, form);
      if (editing) {
        await adminPut(`${config.apiPath}/${editing._id}`, body);
      } else {
        await adminPost(config.apiPath, body);
      }
      closeForm();
      await load();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function remove(doc: any) {
    if (!window.confirm(`Delete this ${config.singular.toLowerCase()}? This cannot be undone.`)) return;
    try {
      await adminDelete(`${config.apiPath}/${doc._id}`);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  }

  async function handleUpload(field: FieldConfig, file: File) {
    setUploadingKey(field.key);
    try {
      const media = await uploadMedia(file);
      setForm((f) => ({ ...f, [field.key]: media.url }));
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadingKey(null);
    }
  }

  const showForm = creating || !!editing;

  const filtered = useMemo(() => items, [items]);

  return (
    <div>
      <div className="admin-toolbar">
        <h2 style={{ margin: 0 }}>{config.title}</h2>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            type="search"
            placeholder={`Search ${config.title.toLowerCase()}…`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && load()}
          />
          <button className="admin-btn" type="button" onClick={load}>
            Search
          </button>
          <button className="admin-btn primary" type="button" onClick={openCreate}>
            + New {config.singular}
          </button>
        </div>
      </div>

      {error && <div className="admin-alert error">{error}</div>}

      {showForm && (
        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>{editing ? `Edit ${config.singular}` : `New ${config.singular}`}</h3>
          {formError && <div className="admin-alert error">{formError}</div>}
          <form onSubmit={submit}>
            <div className="admin-form-grid">
              {config.fields.map((f) => (
                <div
                  className="admin-form-row"
                  key={f.key}
                  style={f.span === 2 ? { gridColumn: "1 / -1" } : undefined}
                >
                  <label htmlFor={`f-${f.key}`}>
                    {f.label}
                    {f.required ? " *" : ""}
                  </label>
                  {f.type === "textarea" || f.type === "richtext" ? (
                    <textarea
                      id={`f-${f.key}`}
                      required={f.required}
                      className={f.type === "richtext" ? "mono" : ""}
                      value={form[f.key] ?? ""}
                      onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))}
                    />
                  ) : f.type === "select" ? (
                    <select
                      id={`f-${f.key}`}
                      value={form[f.key] ?? ""}
                      onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))}
                    >
                      {(f.options || []).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : f.type === "checkbox" ? (
                    <div className="admin-checkbox-row">
                      <input
                        id={`f-${f.key}`}
                        type="checkbox"
                        checked={!!form[f.key]}
                        onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.checked }))}
                      />
                      <span>{form[f.key] ? "Yes" : "No"}</span>
                    </div>
                  ) : f.type === "image" ? (
                    <>
                      <input
                        id={`f-${f.key}`}
                        type="text"
                        placeholder="/uploads/... or https://..."
                        value={form[f.key] ?? ""}
                        onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))}
                      />
                      <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 10 }}>
                        <label className="admin-btn small" style={{ cursor: "pointer" }}>
                          {uploadingKey === f.key ? "Uploading…" : "Upload image"}
                          <input
                            type="file"
                            accept="image/*"
                            style={{ display: "none" }}
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleUpload(f, file);
                              e.target.value = "";
                            }}
                          />
                        </label>
                        {form[f.key] ? (
                          <img src={mediaSrc(form[f.key])} alt="" style={{ height: 32, borderRadius: 4, border: "1px solid var(--c-border)" }} />
                        ) : null}
                      </div>
                    </>
                  ) : (
                    <input
                      id={`f-${f.key}`}
                      type={f.type === "number" ? "number" : "text"}
                      required={f.required}
                      value={form[f.key] ?? ""}
                      onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))}
                    />
                  )}
                  {f.hint && <div className="hint">{f.hint}</div>}
                </div>
              ))}
            </div>
            <div className="admin-form-actions">
              <button className="admin-btn primary" type="submit" disabled={saving}>
                {saving ? "Saving…" : "Save"}
              </button>
              <button className="admin-btn" type="button" onClick={closeForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="admin-empty">Loading…</div>
      ) : filtered.length === 0 ? (
        <div className="admin-empty">No {config.title.toLowerCase()} yet.</div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr>
                {config.columns.map((c) => (
                  <th key={c.key}>{c.label}</th>
                ))}
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((doc) => (
                <tr key={doc._id}>
                  {config.columns.map((c) => {
                    const v = getPath(doc, c.key);
                    if (typeof v === "boolean") {
                      return (
                        <td key={c.key}>
                          <span className={`admin-badge ${v ? "active" : ""}`}>{v ? "Yes" : "No"}</span>
                        </td>
                      );
                    }
                    if (c.key === "status") {
                      return (
                        <td key={c.key}>
                          <span className={`admin-badge ${v}`}>{v}</span>
                        </td>
                      );
                    }
                    return <td key={c.key}>{Array.isArray(v) ? v.join(", ") : String(v ?? "—")}</td>;
                  })}
                  <td className="actions">
                    <button className="admin-btn small" type="button" onClick={() => openEdit(doc)}>
                      Edit
                    </button>{" "}
                    <button className="admin-btn small danger" type="button" onClick={() => remove(doc)}>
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
