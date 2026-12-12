"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useMotionSafe } from "@/hooks/useReducedMotion";
import { SITE_DETAILS, telHref } from "@/lib/site-details";

export type MenuItem = {
  label: string;
  href: string;
  external?: boolean;
  children?: MenuItem[];
};

function pathFromHref(href?: string): string {
  if (!href) return "/";
  if (href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel")) return href;
  try {
    const u = new URL(href, "https://nileblr.com");
    return `${u.pathname.replace(/\/$/, "") || "/"}${u.search}`;
  } catch {
    return href.startsWith("/") ? href : `/${href}`;
  }
}

function renderItems(items: MenuItem[]) {
  return (
    <ul>
      {items.map((item, i) =>
        item.children && item.children.length ? (
          <li key={i} className="has-children">
            <Link href={pathFromHref(item.children[0].href)}>{item.label}</Link>
            <div className="submenu">{renderItems(item.children)}</div>
          </li>
        ) : (
          <li key={i}>
            <Link href={pathFromHref(item.href)}>{item.label}</Link>
          </li>
        )
      )}
    </ul>
  );
}

const DEFAULT_ITEMS: MenuItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/", children: [{ label: "About us", href: "/about-us/" }, { label: "Our Team", href: "/our-team/" }] },
  { label: "Courses", href: "/courses-offered/", children: [{ label: "Courses Offered", href: "/courses-offered/" }, { label: "Online Classes", href: "/online-classes/" }] },
  { label: "Gallery", href: "/our-gallery/" },
  { label: "Contact", href: "/contact/" }
];

function MobileMenu({ items, open, onClose }: { items: MenuItem[]; open: boolean; onClose: () => void }) {
  const motionSafe = useMotionSafe();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("[data-mobile-close]")?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const transition = motionSafe ? { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const } : { duration: 0 };

  return (
    <motion.div
      className="mobile-nav-scrim"
      onClick={onClose}
      animate={{ opacity: open ? 1 : 0 }}
      initial={false}
      transition={transition}
      style={{ pointerEvents: open ? "auto" : "none" }}
      aria-hidden={!open}
    >
      <motion.div
        className="mobile-nav-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        animate={{ x: open ? 0 : "100%" }}
        initial={false}
        transition={transition}
      >
        <div className="mobile-nav-head">
          <span>Menu</span>
          <button
            type="button"
            className="mobile-nav-close"
            aria-label="Close menu"
            data-mobile-close
            tabIndex={open ? 0 : -1}
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        <nav className="mobile-nav-list" aria-label="Primary">
          {items.map((item, i) => (
            <motion.div
              className="mobile-nav-item"
              key={i}
              animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
              initial={false}
              transition={motionSafe ? { duration: 0.3, delay: open ? 0.08 + i * 0.05 : 0, ease: [0.16, 1, 0.3, 1] } : { duration: 0 }}
            >
              <Link href={pathFromHref(item.children?.length ? item.children[0].href : item.href)} onClick={onClose} tabIndex={open ? 0 : -1}>
                {item.label}
              </Link>
              {item.children?.length ? (
                <ul className="mobile-nav-sublist">
                  {item.children.map((child, j) => (
                    <li key={j}>
                      <Link href={pathFromHref(child.href)} onClick={onClose} tabIndex={open ? 0 : -1}>
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </motion.div>
          ))}
        </nav>
      </motion.div>
    </motion.div>
  );
}

export default function Header({ site, menu }: { site: any; menu?: MenuItem[] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const items = menu?.length ? menu : DEFAULT_ITEMS;
  const logo = site?.logoUrl || site?.logo;

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onResize() {
      if (window.innerWidth > 980) setOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div>
            <strong>{site?.businessName || "NILE - Institute of Languages & Education"}</strong>
            {"  |  "}
            <a href={telHref(SITE_DETAILS.phone)}>+91 {SITE_DETAILS.phone}</a>
          </div>
          <div className="socials">
            <a href={site?.social?.facebook || "https://www.facebook.com/nileinstituteblr/"} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z"/></svg>
            </a>
            <a href={site?.social?.youtube || "https://www.youtube.com/"} aria-label="YouTube" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24"><path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C19.3 5 12 5 12 5s-7.3 0-8.8.5A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7c.2.9.9 1.6 1.8 1.8 1.5.5 8.8.5 8.8.5s7.3 0 8.8-.5a2.5 2.5 0 0 0 1.8-1.8c.4-1.5.4-4.7.4-4.7zM9.8 15.3V8.7l5.8 3.3-5.8 3.3z"/></svg>
            </a>
            {site?.social?.instagram && (
              <a href={site.social.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24"><path d="M12 2c2.7 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.22.6 1.77 1.15.5.5.9 1.11 1.15 1.77.25.64.42 1.37.47 2.43.05 1.06.06 1.42.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.64.25-1.37.42-2.43.47-1.06.05-1.42.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.7 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.22 1.15-1.77A4.9 4.9 0 0 1 5.45.53C6.09.28 6.82.11 7.88.06 8.94.01 9.3 0 12 0zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-8.4a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z"/></svg>
              </a>
            )}
            {site?.social?.twitter && (
              <a href={site.social.twitter} aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24"><path d="M18.9 2H22l-7.6 8.7L23.3 22h-7l-5.5-7.2L4.5 22H1.4l8.1-9.3L1 2h7.2l5 6.6L18.9 2zm-1.2 18h1.7L7.4 4h-1.8l12.1 16z"/></svg>
              </a>
            )}
            {site?.social?.linkedin && (
              <a href={site.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97V21h-4V9z"/></svg>
              </a>
            )}
          </div>
        </div>
      </div>

      {site?.announcementBar?.enabled && site.announcementBar.text && (
        <div className="announcement-bar">
          <div className="container">{site.announcementBar.text}</div>
        </div>
      )}

      <header className={`site-header${scrolled ? " compact" : ""}`}>
        <div className="container header-inner">
          <Link className="brand" href="/" onClick={() => setOpen(false)}>
            {logo ? (
              <img src={logo} alt={site.businessName || "Nile logo"} />
            ) : (
              <span style={{ width: 44, height: 44, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "var(--c-primary)", color: "#fff", borderRadius: 6, fontWeight: 800, fontSize: "1.3rem" }}>
                N
              </span>
            )}
          </Link>

          <button
            className={`nav-toggle${open ? " is-open" : ""}`}
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className="nav" aria-label="Primary">
            {renderItems(items)}
          </nav>
        </div>
      </header>

      <MobileMenu items={items} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
