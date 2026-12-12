import type { Metadata } from "next";
import Script from "next/script";
import { getSite, getAnalytics, getMenu, getPage, SITE_URL } from "@/lib/api";
import { SITE_DETAILS } from "@/lib/site-details";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import JsonLd from "@/components/JsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const fallbackTitle = "Nile - Institute of Languages & Education, Bangalore";
  const fallbackDesc =
    "Language training, IELTS preparation, corporate training, translation and localization services in Bangalore since 2010.";
  return {
    title: {
      default: site?.seoTitle || site?.defaultSeoTitle || fallbackTitle,
      template: `%s | ${site?.businessName || "Nile - Institute of Languages & Education"}`
    },
    description: site?.defaultSeoDescription || fallbackDesc,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: "/" },
    icons: site?.favicon ? { icon: site.favicon } : undefined,
    openGraph: {
      type: "website",
      url: SITE_URL,
      siteName: site?.businessName || "NILE - Institute of Languages & Education",
      title: site?.defaultSeoTitle || fallbackTitle,
      description: site?.defaultSeoDescription || fallbackDesc,
      images: site?.defaultOgImage ? [{ url: site.defaultOgImage }] : undefined,
      locale: "en_IN"
    },
    twitter: {
      card: "summary_large_image",
      title: site?.defaultSeoTitle || fallbackTitle,
      description: site?.defaultSeoDescription || fallbackDesc
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
    }
  };
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [site, menu, footerForeign, footerIndian, footerServices, footerLegal, footerPage, analytics] = await Promise.all([
    getSite(),
    getMenu("header"),
    getMenu("footer-foreign"),
    getMenu("footer-indian"),
    getMenu("footer-services"),
    getMenu("footer-legal"),
    getPage("__footer"),
    getAnalytics()
  ]);

  const newsletterSection = footerPage?.sections?.[0];
  const newsletter = newsletterSection
    ? {
        heading: newsletterSection.title,
        description: newsletterSection.subtitle,
        consent: newsletterSection.content,
        buttonLabel: newsletterSection.buttons?.[0]?.label,
        buttonHref: newsletterSection.buttons?.[0]?.href
      }
    : undefined;

  const orgJson = site
    ? {
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        name: SITE_DETAILS.name,
        alternateName: "Nile Institute of Languages and Education",
        url: SITE_URL,
        email: SITE_DETAILS.email,
        telephone: SITE_DETAILS.phone,
        foundingDate: "2010-04",
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_DETAILS.addressLine2,
          addressLocality: site.city || "Bangalore",
          addressRegion: site.state || "Karnataka",
          postalCode: site.pin || "560075",
          addressCountry: site.country === "India" ? "IN" : site.country || "IN"
        },
        openingHours: SITE_DETAILS.hours,
        sameAs: [site.social?.facebook, site.social?.youtube, site.social?.instagram, site.social?.twitter, site.social?.linkedin].filter(
          Boolean
        ),
        ...(site.lat && site.lng ? { geo: { "@type": "GeoCoordinates", latitude: site.lat, longitude: site.lng } } : {})
      }
    : null;

  return (
    <>
      {site?.customScripts?.head && (
        <Script id="custom-script-head" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: site.customScripts.head }} />
      )}
      <JsonLd data={orgJson} />
      <Header site={site} menu={menu?.items} />
      <main>{children}</main>
      <Footer
        site={site}
        foreign={footerForeign?.items}
        indian={footerIndian?.items}
        services={footerServices?.items}
        legal={footerLegal?.items}
        foreignTitle={footerForeign?.name}
        indianTitle={footerIndian?.name}
        servicesTitle={footerServices?.name}
        newsletter={newsletter}
      />
      <Analytics analytics={analytics} />
      {site?.customScripts?.body && (
        <Script id="custom-script-body" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: site.customScripts.body }} />
      )}
      {site?.customScripts?.footer && (
        <Script id="custom-script-footer" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: site.customScripts.footer }} />
      )}
    </>
  );
}
