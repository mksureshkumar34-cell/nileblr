import { getSite, getLanguages, type Section } from "@/lib/api";
import { SITE_DETAILS, telHref } from "@/lib/site-details";
import EnquiryForm from "../EnquiryForm";

export default async function ContactSection({ section }: { section: Section }) {
  const [, languages] = await Promise.all([getSite(), getLanguages()]);
  const { addressLine2: address, phone, mobile, email, hours } = SITE_DETAILS;

  return (
    <section className={`section${section.settings?.soft ? " soft" : ""}`}>
      <div className="container">
        {section.title && (
          <div className="section-head text-center" style={{ marginLeft: "auto", marginRight: "auto" }}>
            <h2>{section.title}</h2>
          </div>
        )}
        <div className="grid-2">
          <div>
            <h3>Our Availability</h3>
            {hours.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
            <p>
              <strong>Address:</strong>
              <br />
              {SITE_DETAILS.name}
              <br />
              {address}
            </p>
            <p>
              <strong>Phone:</strong> <a href={telHref(phone)}>{phone}</a>
            </p>
            <p>
              <strong>Mobile:</strong>{" "}
              {mobile.map((m, i) => (
                <span key={m}>
                  {i > 0 ? "/ " : ""}
                  <a href={telHref(m)}>{m}</a>
                </span>
              ))}
            </p>
            <p>
              <strong>Email:</strong> <a href={`mailto:${email}`}>{email}</a>
            </p>
          </div>
          <div className="card">
            <h3>{(section.settings as any)?.formHeading || "Send us an enquiry"}</h3>
            <EnquiryForm languages={(languages || []).map((l: any) => l.name).filter(Boolean)} phone={phone} email={email} />
          </div>
        </div>
      </div>
    </section>
  );
}