"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { adminGet, AdminApiError } from "@/lib/admin-api";

interface Dashboard {
  totalPages: number;
  pageStatusCounts: Array<{ _id: string; count: number }>;
  languages: number;
  courses: number;
  exams: number;
  articles: number;
  testimonials: number;
  gallery: number;
  enquiries: number;
  faqs: number;
  menus: number;
  users: number;
}

export default function AdminDashboard() {
  const [data, setData] = useState<Dashboard | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    adminGet<Dashboard>("/settings/dashboard")
      .then((res) => setData(res.data))
      .catch((err) => {
        if (err instanceof AdminApiError && err.status === 401) return;
        setError(err.message);
      });
  }, []);

  const tiles = data
    ? [
        { label: "Published Pages", value: data.totalPages, href: "/admin/pages/" },
        { label: "Languages", value: data.languages, href: "/admin/languages/" },
        { label: "Courses", value: data.courses, href: "/admin/courses/" },
        { label: "Exam Prep Tracks", value: data.exams, href: "/admin/exams/" },
        { label: "Testimonials", value: data.testimonials, href: "/admin/testimonials/" },
        { label: "Gallery Items", value: data.gallery, href: "/admin/gallery/" },
        { label: "FAQs", value: data.faqs, href: "/admin/faqs/" },
        { label: "Menus", value: data.menus, href: "/admin/menus/" },
        { label: "New Enquiries", value: data.enquiries, href: "/admin/enquiries/" }
      ]
    : [];

  return (
    <div>
      {error && <div className="admin-alert error">{error}</div>}
      <div className="admin-stat-grid">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className="admin-stat" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="n">{t.value}</div>
            <div className="l">{t.label}</div>
          </Link>
        ))}
      </div>
      <div className="admin-card">
        <h3 style={{ marginTop: 0 }}>Quick links</h3>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link className="admin-btn" href="/admin/pages/">Edit pages</Link>
          <Link className="admin-btn" href="/admin/menus/">Edit menus</Link>
          <Link className="admin-btn" href="/admin/settings/">Site settings</Link>
          <Link className="admin-btn" href="/admin/media/">Media library</Link>
          <Link className="admin-btn" href="/admin/enquiries/">View enquiries</Link>
        </div>
      </div>
    </div>
  );
}
