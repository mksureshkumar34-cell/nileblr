"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { clearSession, getStoredUser, getToken, type AdminUser } from "@/lib/admin-api";

const NAV: Array<{ heading: string; items: Array<{ href: string; label: string }> }> = [
  {
    heading: "Overview",
    items: [{ href: "/admin/", label: "Dashboard" }]
  },
  {
    heading: "Content",
    items: [
      { href: "/admin/pages/", label: "Pages" },
      { href: "/admin/languages/", label: "Languages" },
      { href: "/admin/courses/", label: "Courses" },
      { href: "/admin/exams/", label: "Exam Prep" },
      { href: "/admin/testimonials/", label: "Testimonials" },
      { href: "/admin/faqs/", label: "FAQs" },
      { href: "/admin/gallery/", label: "Gallery" },
      { href: "/admin/media/", label: "Media Library" }
    ]
  },
  {
    heading: "Structure",
    items: [
      { href: "/admin/menus/", label: "Menus" },
      { href: "/admin/redirects/", label: "Redirects" }
    ]
  },
  {
    heading: "Business",
    items: [
      { href: "/admin/enquiries/", label: "Enquiries" },
      { href: "/admin/settings/", label: "Site Settings" }
    ]
  }
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [ready, setReady] = useState(false);

  const isLogin = pathname?.startsWith("/admin/login");

  useEffect(() => {
    if (isLogin) {
      setReady(true);
      return;
    }
    const token = getToken();
    const stored = getStoredUser();
    if (!token || !stored) {
      router.replace("/admin/login/");
      return;
    }
    setUser(stored);
    setReady(true);
  }, [isLogin, pathname, router]);

  if (isLogin) return <>{children}</>;

  if (!ready) {
    return (
      <div className="admin-shell">
        <div className="admin-main">
          <div className="admin-content">Loading…</div>
        </div>
      </div>
    );
  }

  function logout() {
    clearSession();
    router.replace("/admin/login/");
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/admin/" className="admin-brand">
          NILE Admin
        </Link>
        <span className="admin-brand-sub">Content Management</span>
        {NAV.map((group) => (
          <div key={group.heading}>
            <div className="admin-nav-heading">{group.heading}</div>
            <ul className="admin-nav">
              {group.items.map((item) => {
                const active = item.href === "/admin/" ? pathname === "/admin/" || pathname === "/admin" : pathname?.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link href={item.href} className={active ? "active" : ""}>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </aside>
      <div className="admin-main">
        <div className="admin-topbar">
          <h1>NILE CMS</h1>
          <div className="admin-user">
            <span>
              {user?.name} <span style={{ opacity: 0.6 }}>({user?.role})</span>
            </span>
            <button className="admin-btn small" onClick={logout} type="button">
              Log out
            </button>
            <Link className="admin-btn small" href="/" target="_blank">
              View site ↗
            </Link>
          </div>
        </div>
        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
}
