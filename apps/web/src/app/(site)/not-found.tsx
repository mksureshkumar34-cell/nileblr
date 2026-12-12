import Link from "next/link";
import { getPage } from "@/lib/api";
import SectionRenderer from "@/components/SectionRenderer";

export default async function NotFound() {
  const page = await getPage("__404");

  if (page?.sections?.length) {
    return (
      <>
        {page.sections.map((s: any, i: number) => (
          <SectionRenderer key={i} section={s} page={page} />
        ))}
      </>
    );
  }

  return (
    <section className="section">
      <div className="container text-center">
        <h1 style={{ fontSize: "3rem", color: "var(--c-primary)" }}>404</h1>
        <h2>Page not found</h2>
        <p>
          The page you are looking for may have moved or no longer exists. Explore the site below or contact us
          and we will point you in the right direction.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 20 }}>
          <Link className="button" href="/">
            Go to homepage
          </Link>
          <Link className="button secondary" href="/enquiry/">
            Get free quote
          </Link>
          <a className="button outline" href="tel:9019891318">
            Call 9019891318
          </a>
        </div>
        <div className="grid-3" style={{ marginTop: 40, textAlign: "left" }}>
          <div className="card">
            <h3>Popular pages</h3>
            <ul>
              <li><Link href="/courses-offered/">Courses Offered</Link></li>
              <li><Link href="/ielts/">IELTS Preparation</Link></li>
              <li><Link href="/english/">English Classes</Link></li>
            </ul>
          </div>
          <div className="card">
            <h3>Services</h3>
            <ul>
              <li><Link href="/language-translation/">Translation</Link></li>
              <li><Link href="/corporate-training/">Corporate Training</Link></li>
              <li><Link href="/online-classes/">Online Classes</Link></li>
            </ul>
          </div>
          <div className="card">
            <h3>Get in touch</h3>
            <ul>
              <li><Link href="/contact/">Contact Us</Link></li>
              <li><Link href="/about-us/">About Us</Link></li>
              <li><Link href="/faq/">FAQ</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
