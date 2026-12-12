"use client";

import { useEffect, useState } from "react";

const CONSENT_KEY = "nile_consent";

type Consent = "accepted" | "declined" | null;

function readConsent(): Consent {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(CONSENT_KEY);
  return v === "accepted" || v === "declined" ? v : null;
}

export default function AnalyticsBanner() {
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setConsent(readConsent());
    setReady(true);
  }, []);

  useEffect(() => {
    if (consent === "accepted") {
      const { enableAnalytics } = window as any;
      if (typeof enableAnalytics === "function") enableAnalytics();
    }
  }, [consent]);

  const decide = (value: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* ignore */
    }
    setConsent(value);
    if (value === "accepted") {
      const { enableAnalytics } = window as any;
      if (typeof enableAnalytics === "function") enableAnalytics();
    }
  };

  if (!ready || consent !== null) return null;

  return (
    <div className="consent-banner" role="region" aria-label="Cookie consent">
      <div>
        We use cookies to understand how you use this site and improve your
        experience. <a href="/privacy-policy/">Privacy policy</a>.
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <button className="button" onClick={() => decide("accepted")}>
          Accept all
        </button>
        <button className="button outline" onClick={() => decide("declined")}>
          Reject non-essential
        </button>
      </div>
    </div>
  );
}