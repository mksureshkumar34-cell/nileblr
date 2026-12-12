import type { Metadata } from "next";
import Link from "next/link";
import { getPage, getSite } from "@/lib/api";
import SectionRenderer from "@/components/SectionRenderer";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    title: site?.defaultSeoTitle || "Nile - Institute of Languages & Education, Bangalore",
    description: "Language training and translation services in Bangalore since 2010."
  };
}

export default async function HomePage() {
  const [page, site] = await Promise.all([getPage("home"), getSite()]);
  const sections = page?.sections?.filter((s: any) => s.visible !== false).sort((a: any, b: any) => (a.sortOrder || 0) - (b.sortOrder || 0)) || [];

  return (
    <>
      {sections.length ? (
        sections.map((section: any, i: number) => <SectionRenderer key={i} section={section} page={page} />)
      ) : (
        <section className="section">
          <div className="container text-center">
            <h1>{site?.businessName || "NILE - Institute of Languages & Education"}</h1>
            <p>
              Language training, IELTS preparation, corporate training, translation and localization services in
              Bangalore since 2010.
            </p>
            <Link className="button" href="/enquiry/">
              Get free quote
            </Link>
          </div>
        </section>
      )}
    </>
  );
}