"use client";

import { useEffect, useState } from "react";
import { adminGet, adminPut, AdminApiError } from "@/lib/admin-api";

interface MenuItemRow {
  _id?: string;
  tmpKey: string;
  label: string;
  url: string;
  parentId: string | null;
  order: number;
  visible: boolean;
}

const LOCATIONS = [
  { key: "header", label: "Header" },
  { key: "footer-foreign", label: "Footer — Foreign Languages" },
  { key: "footer-indian", label: "Footer — Indian Languages" },
  { key: "footer-services", label: "Footer — Services & Info" },
  { key: "footer-legal", label: "Footer — Legal Links" }
];

let tmpCounter = 0;
function nextTmpKey() {
  tmpCounter += 1;
  return `tmp-${tmpCounter}`;
}

function fromApi(items: any[]): MenuItemRow[] {
  return (items || []).map((i) => ({
    _id: i._id,
    tmpKey: i._id || nextTmpKey(),
    label: i.label || "",
    url: i.url || "",
    parentId: i.parentId || null,
    order: i.order ?? 0,
    visible: i.visible !== false
  }));
}

export default function MenusPage() {
  const [location, setLocation] = useState("header");
  const [menuName, setMenuName] = useState("");
  const [rows, setRows] = useState<MenuItemRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function load(loc: string) {
    setLoading(true);
    setError("");
    setSuccess(false);
    adminGet<any>(`/menus/${loc}`)
      .then((res) => {
        setRows(fromApi(res.data?.items || []));
        setMenuName(res.data?.name || "");
      })
      .catch((err) => {
        if (err instanceof AdminApiError && err.status === 404) {
          setRows([]);
          setMenuName("");
          return;
        }
        if (err instanceof AdminApiError && err.status === 401) return;
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load(location);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  function update(tmpKey: string, patch: Partial<MenuItemRow>) {
    setRows((rs) => rs.map((r) => (r.tmpKey === tmpKey ? { ...r, ...patch } : r)));
  }

  function addRow() {
    setRows((rs) => [
      ...rs,
      { tmpKey: nextTmpKey(), label: "", url: "", parentId: null, order: (rs.length + 1) * 10, visible: true }
    ]);
  }

  function removeRow(tmpKey: string) {
    setRows((rs) => rs.filter((r) => r.tmpKey !== tmpKey && r.parentId !== rs.find((x) => x.tmpKey === tmpKey)?._id));
  }

  async function save() {
    setSaving(true);
    setError("");
    setSuccess(false);
    try {
      const payload = rows.map((r) => {
        const item: any = { label: r.label, url: r.url, parentId: r.parentId || null, order: Number(r.order) || 0, visible: r.visible };
        if (r._id) item._id = r._id;
        return item;
      });
      const res = await adminPut(`/menus/${location}`, { name: menuName, items: payload });
      setRows(fromApi((res.data as any)?.items || []));
      setMenuName((res.data as any)?.name || menuName);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  const parentOptions = rows.filter((r) => r._id && !r.parentId);

  return (
    <div>
      <div className="admin-toolbar">
        <h2 style={{ margin: 0 }}>Menus</h2>
      </div>

      <div className="admin-tabs">
        {LOCATIONS.map((loc) => (
          <button key={loc.key} type="button" className={location === loc.key ? "active" : ""} onClick={() => setLocation(loc.key)}>
            {loc.label}
          </button>
        ))}
      </div>

      {error && <div className="admin-alert error">{error}</div>}
      {success && <div className="admin-alert success">Menu saved.</div>}

      {loading ? (
        <div className="admin-empty">Loading…</div>
      ) : (
        <>
          {location !== "header" && (
            <div className="admin-form-row" style={{ maxWidth: 360, marginBottom: 16 }}>
              <label>Column heading (shown on the public footer)</label>
              <input value={menuName} onChange={(e) => setMenuName(e.target.value)} placeholder="e.g. Foreign Languages" />
            </div>
          )}
          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: "22%" }}>Label</th>
                  <th style={{ width: "28%" }}>Link (path or URL)</th>
                  <th style={{ width: "20%" }}>Parent</th>
                  <th style={{ width: "10%" }}>Order</th>
                  <th style={{ width: "10%" }}>Visible</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.tmpKey}>
                    <td>
                      <input value={r.label} onChange={(e) => update(r.tmpKey, { label: e.target.value })} />
                    </td>
                    <td>
                      <input value={r.url} onChange={(e) => update(r.tmpKey, { url: e.target.value })} placeholder="/page/ or https://…" />
                    </td>
                    <td>
                      <select value={r.parentId || ""} onChange={(e) => update(r.tmpKey, { parentId: e.target.value || null })}>
                        <option value="">— top level —</option>
                        {parentOptions
                          .filter((p) => p.tmpKey !== r.tmpKey)
                          .map((p) => (
                            <option key={p.tmpKey} value={p._id}>
                              {p.label || "(untitled)"}
                            </option>
                          ))}
                      </select>
                    </td>
                    <td>
                      <input type="number" value={r.order} onChange={(e) => update(r.tmpKey, { order: Number(e.target.value) })} />
                    </td>
                    <td>
                      <input type="checkbox" checked={r.visible} onChange={(e) => update(r.tmpKey, { visible: e.target.checked })} />
                    </td>
                    <td className="actions">
                      <button className="admin-btn small danger" type="button" onClick={() => removeRow(r.tmpKey)}>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={6} className="admin-empty">
                      No items yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="hint" style={{ margin: "10px 0" }}>
            To create a new dropdown, first add and save the parent item, then add child items and choose it under
            &quot;Parent&quot; (only saved items can be a parent).
          </p>
          <div className="admin-form-actions">
            <button className="admin-btn" type="button" onClick={addRow}>
              + Add item
            </button>
            <button className="admin-btn primary" type="button" onClick={save} disabled={saving}>
              {saving ? "Saving…" : "Save menu"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
