"use client";

import { useMemo, useState } from "react";
import { API_URL } from "@/lib/api";

const DEFAULT_LANGUAGES = [
  "English",
  "Spanish",
  "Italian",
  "French",
  "German",
  "Japanese",
  "Russian",
  "Chinese / Mandarin",
  "Arabic",
  "Hindi",
  "Kannada",
  "Malayalam",
  "Tamil",
  "Telugu"
];

// Deliberately curated service categories, not the raw Course collection (which holds
// granular per-course entries like "C Language"/"HTML" too specific for this dropdown).
const COURSES = [
  "Online Classes",
  "IELTS",
  "IT Courses",
  "Corporate Training",
  "Translation / Interpretation",
  "Academics",
  "Other"
];

type Status = "idle" | "sending" | "success" | "error";

export default function EnquiryForm({
  languages,
  phone,
  email
}: {
  languages?: string[];
  phone?: string;
  email?: string;
}) {
  const LANGUAGES = languages?.length ? languages : DEFAULT_LANGUAGES;
  const displayPhone = phone || "9019891318";
  const telPhone = displayPhone.replace(/[^\d+]/g, "");
  const displayEmail = email || "nileblr@gmail.com";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    language: "",
    message: ""
  });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const valid = useMemo(
    () =>
      form.name.trim().length > 1 &&
      /^\S+@\S+\.\S+$/.test(form.email) &&
      form.phone.replace(/\D/g, "").length >= 10,
    [form]
  );

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/enquiries`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, type: "web" })
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "Submission failed");
      setStatus("success");
      setForm({ name: "", email: "", phone: "", course: "", language: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : `Something went wrong. Please call us at ${displayPhone}.`);
    }
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        Thank you! Your enquiry has been received. We will get back to you within 1 business day. You can also call us at{" "}
        <a href={`tel:${telPhone}`}>{displayPhone}</a>.
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="enq-name">Name *</label>
          <input id="enq-name" required value={form.name} onChange={set("name")} autoComplete="name" />
        </div>
        <div className="form-field">
          <label htmlFor="enq-email">Email *</label>
          <input id="enq-email" type="email" required value={form.email} onChange={set("email")} autoComplete="email" />
        </div>
        <div className="form-field">
          <label htmlFor="enq-phone">Phone *</label>
          <input id="enq-phone" type="tel" required value={form.phone} onChange={set("phone")} autoComplete="tel" />
        </div>
        <div className="form-field">
          <label htmlFor="enq-course">Course / Service</label>
          <select id="enq-course" value={form.course} onChange={set("course")}>
            <option value="">Select…</option>
            {COURSES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="enq-language">Language (if any)</label>
          <select id="enq-language" value={form.language} onChange={set("language")}>
            <option value="">Select…</option>
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="enq-message">Message</label>
          <input id="enq-message" value={form.message} onChange={set("message")} />
        </div>
      </div>
      {status === "error" && <div className="form-error">{error}</div>}
      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Enquiry"}
      </button>
      <p className="form-note">
        We respond within 1 business day. You can also call us at {displayPhone} or write to {displayEmail}.
      </p>
    </form>
  );
}
