import Link from "next/link";
import { SITE_DETAILS, telHref } from "@/lib/site-details";
import type { MenuItem } from "./Header";

function pathFromHref(href?: string): string {
  if (!href) return "/";
  if (href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel")) return href;
  try {
    const u = new URL(href, "https://nileblr.com");
    return `${u.pathname.replace(/\/$/, "") || "/"}`;
  } catch {
    return href.startsWith("/") ? href : `/${href}`;
  }
}

// Sanskrit has no page behind it (see the /sanskrit redirect in next.config.mjs),
// so it's filtered out of CMS-driven menus until it's removed there too.
const RETIRED_MENU_SLUGS = new Set(["sanskrit"]);

function isRetired(item: MenuItem): boolean {
  const slug = pathFromHref(item.href).split("/").filter(Boolean).pop() || "";
  return RETIRED_MENU_SLUGS.has(slug.toLowerCase());
}

function FooterCol({ title, items }: { title: string; items?: MenuItem[] }) {
  const visible = items?.filter((it) => !isRetired(it));
  if (!visible?.length) return null;
  return (
    <div className="footer-widget">
      <h3 className="fw-medium">{title}</h3>
      <ul className="custom-links p-0 mb-0 list-unstyled">
        {visible.map((it, i) => (
          <li key={i}>
            <Link href={pathFromHref(it.href)}>{it.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

type Newsletter = {
  heading?: string;
  description?: string;
  consent?: string;
  buttonLabel?: string;
  buttonHref?: string;
};

export default function Footer({
  site,
  foreign,
  indian,
  services,
  legal,
  foreignTitle,
  indianTitle,
  servicesTitle,
  newsletter
}: {
  site: any;
  foreign?: MenuItem[];
  indian?: MenuItem[];
  services?: MenuItem[];
  legal?: MenuItem[];
  foreignTitle?: string;
  indianTitle?: string;
  servicesTitle?: string;
  newsletter?: Newsletter;
}) {
  const year = new Date().getFullYear();
  const c = {
    name: SITE_DETAILS.name,
    addr: SITE_DETAILS.addressLine2,
    phone: SITE_DETAILS.phone,
    mobile: SITE_DETAILS.mobile.join(" / "),
    email: SITE_DETAILS.email
  };
  const legalLinks: MenuItem[] = legal?.length
    ? legal
    : [
        { label: "Privacy Policy", href: "/privacy-policy/" },
        { label: "Terms of Service", href: "/terms-of-use/" },
        { label: "Contact Us", href: "/contact/" }
      ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="subscribe-box">
          <div className="subscribe-content">
            <h3 className="fw-semibold">{newsletter?.heading || "Subscribe to Newsletter"}</h3>
            <p>{newsletter?.description || "Stay updated with our latest news and offers"}</p>
          </div>
          <div className="subscribe-form">
            <Link className="button" href={newsletter?.buttonHref || "/enquiry/"}>
              {newsletter?.buttonLabel || "Get in touch"}
            </Link>
            {newsletter?.consent ? (
              <p dangerouslySetInnerHTML={{ __html: newsletter.consent }} />
            ) : (
              <p>By subscribing, you agree to our Privacy Policy</p>
            )}
          </div>
        </div>
        <div className="footer-widgets">
          <div className="footer-widget footer-brand">
            <a href="/" className="logo d-inline-block">
              <img src={site?.logoUrl || site?.logo} alt={c.name} />
            </a>
            <p>
              <strong>Address:</strong>
              <br />
              {c.name}
              <br />
              {c.addr}
            </p>
            <p>
              <strong>Phone:</strong> <a href={telHref(c.phone)}>{c.phone}</a>
            </p>
            <p>
              <strong>Mobile:</strong>{" "}
              {SITE_DETAILS.mobile.map((m, i) => (
                <span key={m}>
                  {i > 0 ? "/ " : ""}
                  <a href={telHref(m)}>{m}</a>
                </span>
              ))}
            </p>
            <p>
              <strong>Email:</strong> <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>
              <strong>Hours:</strong>
              <br />
              {SITE_DETAILS.hours.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < SITE_DETAILS.hours.length - 1 ? <br /> : null}
                </span>
              ))}
            </p>
            <div className="socials">
              <a href={site?.social?.facebook || "#"} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z"/></svg>
              </a>
              <a href={site?.social?.youtube || "#"} aria-label="YouTube" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24"><path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C19.3 5 12 5 12 5s-7.3 0-8.8.5A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7c.2.9.9 1.6 1.8 1.8 1.5.5 8.8.5 8.8.5s7.3 0 8.8-.5a2.5 2.5 0 0 0 1.8-1.8c.4-1.5.4-4.7.4-4.7zM9.8 15.3V8.7l5.8 3.3-5.8 3.3z"/></svg>
              </a>
            </div>
          </div>
          <FooterCol title={foreignTitle || "Foreign Languages"} items={foreign} />
          <FooterCol title={indianTitle || "Indian Languages"} items={indian} />
          <FooterCol title={servicesTitle || "Services & Info"} items={services} />
        </div>
        <div className="copyright-area border-top">
          <div className="copyright-inner">
            <div>
              <p className="mb-0">{site?.copyright || `© ${year} ${c.name}. All rights reserved.`}</p>
            </div>
            <ul className="custom-links">
              {legalLinks.map((it, i) => (
                <li key={i}>
                  <Link href={pathFromHref(it.href)}>{it.label}</Link>
                </li>
              ))}
            </ul>
            <div className="socials">
              {site?.social?.facebook && (
                <a href={site.social.facebook} aria-label="Facebook" className="rounded-circle text-center" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z"/></svg>
                </a>
              )}
              {site?.social?.twitter && (
                <a href={site.social.twitter} aria-label="X" className="rounded-circle text-center" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24"><path d="M18 6h-2.4l-3.1 4.1L9.7 6H6.6l4.5 6.3L6.7 18h2.4l3.3-4.4L15.8 18h3.1l-4.7-6.4L18 6z"/></svg>
                </a>
              )}
              {site?.social?.instagram && (
                <a href={site.social.instagram} aria-label="Instagram" className="rounded-circle text-center" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24"><path d="M12 2c2.7 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.22.6 1.77 1.15.5.5.9 1.11 1.15 1.77.25.64.42 1.37.47 2.43.05 1.06.06 1.42.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.64.25-1.37.42-2.43.47-1.06.05-1.42.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.7 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.22 1.15-1.77A4.9 4.9 0 0 1 5.45.53C6.09.28 6.82.11 7.88.06 8.94.01 9.3 0 12 0zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-8.4a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z"/></svg>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
