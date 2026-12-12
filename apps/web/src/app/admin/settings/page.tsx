"use client";

import { useEffect, useState } from "react";
import { adminGet, adminPut, uploadMedia, mediaSrc, AdminApiError } from "@/lib/admin-api";

interface OpeningHourRow {
  tmpKey: string;
  label: string;
  value: string;
}

interface SiteSettingsForm {
  businessName: string;
  tagline: string;
  logo: string;
  logoUrl: string;
  favicon: string;
  phone: string;
  mobile: string;
  email: string;
  emailSecondary: string;
  whatsapp: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  pin: string;
  copyright: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  defaultOgImage: string;
  facebook: string;
  youtube: string;
  instagram: string;
  twitter: string;
  linkedin: string;
  whatsappUrl: string;
  googleMaps: string;
  lat: string;
  lng: string;
  serviceAreas: string;
  announcementBarEnabled: boolean;
  announcementBarText: string;
  customScriptsHead: string;
  customScriptsBody: string;
  customScriptsFooter: string;
}

const EMPTY: SiteSettingsForm = {
  businessName: "",
  tagline: "",
  logo: "",
  logoUrl: "",
  favicon: "",
  phone: "",
  mobile: "",
  email: "",
  emailSecondary: "",
  whatsapp: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  country: "",
  pin: "",
  copyright: "",
  defaultSeoTitle: "",
  defaultSeoDescription: "",
  defaultOgImage: "",
  facebook: "",
  youtube: "",
  instagram: "",
  twitter: "",
  linkedin: "",
  whatsappUrl: "",
  googleMaps: "",
  lat: "",
  lng: "",
  serviceAreas: "",
  announcementBarEnabled: false,
  announcementBarText: "",
  customScriptsHead: "",
  customScriptsBody: "",
  customScriptsFooter: ""
};

let tmpCounter = 0;
function nextTmpKey() {
  tmpCounter += 1;
  return `oh-${tmpCounter}`;
}

function hoursFromApi(hours: any[]): OpeningHourRow[] {
  return (hours || []).map((h) => ({ tmpKey: nextTmpKey(), label: h.label || "", value: h.value || "" }));
}

export default function SiteSettingsPage() {
  const [form, setForm] = useState<SiteSettingsForm>(EMPTY);
  const [hours, setHours] = useState<OpeningHourRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [uploading, setUploading] = useState<"logo" | "favicon" | "defaultOgImage" | null>(null);

  useEffect(() => {
    adminGet<any>("/settings/site")
      .then((res) => {
        const d = res.data || {};
        setForm({
          businessName: d.businessName || "",
          tagline: d.tagline || "",
          logo: d.logo || "",
          logoUrl: d.logoUrl || "",
          favicon: d.favicon || "",
          phone: d.phone || "",
          mobile: d.mobile || "",
          email: d.email || "",
          emailSecondary: d.emailSecondary || "",
          whatsapp: d.whatsapp || "",
          addressLine1: d.addressLine1 || "",
          addressLine2: d.addressLine2 || d.address || "",
          city: d.city || "",
          state: d.state || "",
          country: d.country || "",
          pin: d.pin || "",
          copyright: d.copyright || "",
          defaultSeoTitle: d.defaultSeoTitle || "",
          defaultSeoDescription: d.defaultSeoDescription || "",
          defaultOgImage: d.defaultOgImage || "",
          facebook: d.social?.facebook || "",
          youtube: d.social?.youtube || "",
          instagram: d.social?.instagram || "",
          twitter: d.social?.twitter || "",
          linkedin: d.social?.linkedin || "",
          whatsappUrl: d.social?.whatsapp || "",
          googleMaps: d.googleMaps || "",
          lat: d.lat != null ? String(d.lat) : "",
          lng: d.lng != null ? String(d.lng) : "",
          serviceAreas: (d.serviceAreas || []).join(", "),
          announcementBarEnabled: !!d.announcementBar?.enabled,
          announcementBarText: d.announcementBar?.text || "",
          customScriptsHead: d.customScripts?.head || "",
          customScriptsBody: d.customScripts?.body || "",
          customScriptsFooter: d.customScripts?.footer || ""
        });
        setHours(hoursFromApi(d.openingHours || []));
      })
      .catch((err) => {
        if (err instanceof AdminApiError && err.status === 401) return;
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  function set<K extends keyof SiteSettingsForm>(key: K, value: SiteSettingsForm[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function updateHour(tmpKey: string, patch: Partial<OpeningHourRow>) {
    setHours((hs) => hs.map((h) => (h.tmpKey === tmpKey ? { ...h, ...patch } : h)));
  }

  function addHourRow() {
    setHours((hs) => [...hs, { tmpKey: nextTmpKey(), label: "", value: "" }]);
  }

  function removeHourRow(tmpKey: string) {
    setHours((hs) => hs.filter((h) => h.tmpKey !== tmpKey));
  }

  async function handleUpload(key: "logo" | "favicon" | "defaultOgImage", file: File) {
    setUploading(key);
    try {
      const media = await uploadMedia(file);
      set(key, media.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(null);
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess(false);
    try {
      const {
        facebook,
        youtube,
        instagram,
        twitter,
        linkedin,
        whatsappUrl,
        googleMaps,
        lat,
        lng,
        serviceAreas,
        announcementBarEnabled,
        announcementBarText,
        customScriptsHead,
        customScriptsBody,
        customScriptsFooter,
        ...rest
      } = form;
      await adminPut("/settings/site", {
        ...rest,
        social: { facebook, youtube, instagram, twitter, linkedin, whatsapp: whatsappUrl },
        googleMaps,
        lat: lat.trim() ? Number(lat) : undefined,
        lng: lng.trim() ? Number(lng) : undefined,
        serviceAreas: serviceAreas
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        announcementBar: { enabled: announcementBarEnabled, text: announcementBarText },
        customScripts: { head: customScriptsHead, body: customScriptsBody, footer: customScriptsFooter },
        openingHours: hours.map((h) => ({ label: h.label, value: h.value }))
      });
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="admin-empty">Loading…</div>;

  const imageField = (key: "logo" | "favicon" | "defaultOgImage", label: string) => (
    <div className="admin-form-row">
      <label>{label}</label>
      <input type="text" value={form[key]} onChange={(e) => set(key, e.target.value)} placeholder="/uploads/... or https://..." />
      <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 10 }}>
        <label className="admin-btn small" style={{ cursor: "pointer" }}>
          {uploading === key ? "Uploading…" : "Upload"}
          <input
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleUpload(key, file);
              e.target.value = "";
            }}
          />
        </label>
        {form[key] ? <img src={mediaSrc(form[key])} alt="" style={{ height: 32, borderRadius: 4, border: "1px solid var(--c-border)" }} /> : null}
      </div>
    </div>
  );

  return (
    <div>
      <div className="admin-toolbar">
        <h2 style={{ margin: 0 }}>Site Settings</h2>
      </div>
      {error && <div className="admin-alert error">{error}</div>}
      {success && <div className="admin-alert success">Saved. Changes appear on the public site within a minute.</div>}
      <form onSubmit={submit}>
        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>Business info</h3>
          <div className="admin-form-grid">
            <div className="admin-form-row">
              <label>Business name</label>
              <input value={form.businessName} onChange={(e) => set("businessName", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>Tagline</label>
              <input value={form.tagline} onChange={(e) => set("tagline", e.target.value)} />
            </div>
            {imageField("logo", "Logo")}
            <div className="admin-form-row">
              <label>Logo URL (overrides Logo image if set)</label>
              <input value={form.logoUrl} onChange={(e) => set("logoUrl", e.target.value)} placeholder="/uploads/... or https://..." />
            </div>
            {imageField("favicon", "Favicon")}
          </div>
        </div>

        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>Contact details</h3>
          <div className="admin-form-grid">
            <div className="admin-form-row">
              <label>Phone</label>
              <input value={form.phone} onChange={(e) => set("phone", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>Mobile</label>
              <input value={form.mobile} onChange={(e) => set("mobile", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>WhatsApp number</label>
              <input value={form.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="For click-to-chat, distinct from WhatsApp link below" />
            </div>
            <div className="admin-form-row">
              <label>Email</label>
              <input value={form.email} onChange={(e) => set("email", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>Secondary email</label>
              <input value={form.emailSecondary} onChange={(e) => set("emailSecondary", e.target.value)} />
            </div>
            <div className="admin-form-row" style={{ gridColumn: "1 / -1" }}>
              <label>Address line 1 (institute name, shown first in the footer)</label>
              <input value={form.addressLine1} onChange={(e) => set("addressLine1", e.target.value)} />
            </div>
            <div className="admin-form-row" style={{ gridColumn: "1 / -1" }}>
              <label>Address</label>
              <input value={form.addressLine2} onChange={(e) => set("addressLine2", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>City</label>
              <input value={form.city} onChange={(e) => set("city", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>State</label>
              <input value={form.state} onChange={(e) => set("state", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>Country</label>
              <input value={form.country} onChange={(e) => set("country", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>PIN code</label>
              <input value={form.pin} onChange={(e) => set("pin", e.target.value)} />
            </div>
          </div>
        </div>

        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>Social links</h3>
          <div className="admin-form-grid">
            <div className="admin-form-row">
              <label>Facebook URL</label>
              <input value={form.facebook} onChange={(e) => set("facebook", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>YouTube URL</label>
              <input value={form.youtube} onChange={(e) => set("youtube", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>Instagram URL</label>
              <input value={form.instagram} onChange={(e) => set("instagram", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>Twitter / X URL</label>
              <input value={form.twitter} onChange={(e) => set("twitter", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>LinkedIn URL</label>
              <input value={form.linkedin} onChange={(e) => set("linkedin", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>WhatsApp link</label>
              <input value={form.whatsappUrl} onChange={(e) => set("whatsappUrl", e.target.value)} placeholder="https://wa.me/91..." />
            </div>
          </div>
        </div>

        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>Location</h3>
          <div className="admin-form-grid">
            <div className="admin-form-row" style={{ gridColumn: "1 / -1" }}>
              <label>Google Maps embed/link URL</label>
              <input value={form.googleMaps} onChange={(e) => set("googleMaps", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>Latitude</label>
              <input type="number" step="any" value={form.lat} onChange={(e) => set("lat", e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>Longitude</label>
              <input type="number" step="any" value={form.lng} onChange={(e) => set("lng", e.target.value)} />
            </div>
            <div className="admin-form-row" style={{ gridColumn: "1 / -1" }}>
              <label>Service areas (comma-separated)</label>
              <input value={form.serviceAreas} onChange={(e) => set("serviceAreas", e.target.value)} placeholder="Malleshpalya, Indiranagar, HAL" />
            </div>
          </div>
        </div>

        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>Opening hours</h3>
          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: "40%" }}>Label</th>
                  <th style={{ width: "40%" }}>Value</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {hours.map((h) => (
                  <tr key={h.tmpKey}>
                    <td>
                      <input value={h.label} onChange={(e) => updateHour(h.tmpKey, { label: e.target.value })} placeholder="Monday - Friday" />
                    </td>
                    <td>
                      <input value={h.value} onChange={(e) => updateHour(h.tmpKey, { value: e.target.value })} placeholder="9:00 am - 4:00 pm" />
                    </td>
                    <td className="actions">
                      <button className="admin-btn small danger" type="button" onClick={() => removeHourRow(h.tmpKey)}>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
                {hours.length === 0 && (
                  <tr>
                    <td colSpan={3} className="admin-empty">
                      No hours set.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="admin-form-actions">
            <button className="admin-btn" type="button" onClick={addHourRow}>
              + Add row
            </button>
          </div>
        </div>

        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>Announcement bar</h3>
          <div className="admin-form-grid">
            <div className="admin-form-row">
              <label>
                <input
                  type="checkbox"
                  checked={form.announcementBarEnabled}
                  onChange={(e) => set("announcementBarEnabled", e.target.checked)}
                  style={{ width: "auto", marginRight: 8 }}
                />
                Show announcement bar
              </label>
            </div>
            <div className="admin-form-row" style={{ gridColumn: "1 / -1" }}>
              <label>Announcement text</label>
              <input
                value={form.announcementBarText}
                onChange={(e) => set("announcementBarText", e.target.value)}
                disabled={!form.announcementBarEnabled}
              />
            </div>
          </div>
        </div>

        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>SEO defaults</h3>
          <div className="admin-form-grid">
            <div className="admin-form-row" style={{ gridColumn: "1 / -1" }}>
              <label>Default SEO title</label>
              <input value={form.defaultSeoTitle} onChange={(e) => set("defaultSeoTitle", e.target.value)} />
            </div>
            <div className="admin-form-row" style={{ gridColumn: "1 / -1" }}>
              <label>Default SEO description</label>
              <textarea value={form.defaultSeoDescription} onChange={(e) => set("defaultSeoDescription", e.target.value)} />
            </div>
            {imageField("defaultOgImage", "Default share image")}
            <div className="admin-form-row">
              <label>Footer copyright text</label>
              <input value={form.copyright} onChange={(e) => set("copyright", e.target.value)} />
            </div>
          </div>
        </div>

        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>Custom scripts (advanced)</h3>
          <p className="hint" style={{ marginTop: 0 }}>
            Only paste scripts from sources you trust. This code runs on every page for every visitor.
          </p>
          <div className="admin-form-grid">
            <div className="admin-form-row" style={{ gridColumn: "1 / -1" }}>
              <label>Head scripts</label>
              <textarea className="mono" value={form.customScriptsHead} onChange={(e) => set("customScriptsHead", e.target.value)} rows={4} />
            </div>
            <div className="admin-form-row" style={{ gridColumn: "1 / -1" }}>
              <label>Body scripts</label>
              <textarea className="mono" value={form.customScriptsBody} onChange={(e) => set("customScriptsBody", e.target.value)} rows={4} />
            </div>
            <div className="admin-form-row" style={{ gridColumn: "1 / -1" }}>
              <label>Footer scripts</label>
              <textarea className="mono" value={form.customScriptsFooter} onChange={(e) => set("customScriptsFooter", e.target.value)} rows={4} />
            </div>
          </div>
        </div>

        <div className="admin-form-actions">
          <button className="admin-btn primary" type="submit" disabled={saving}>
            {saving ? "Saving…" : "Save settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
