"use client";

import { useEffect, useState } from "react";

type AnalyticsSettings = {
  gtagId?: string;
  gtmId?: string;
  clarityId?: string;
  gscVerification?: Record<string, string>;
  bingVerification?: Record<string, string>;
} | null;

/**
 * Declares the analytics library and consent gate. Scripts are only injected
 * (or activated) after the visitor accepts non-essential cookies, except
 * Google-Search-Console / Bing verification meta tags which are server-rendered
 * by the Analytics component for crawlability.
 */
export default function Analytics({ analytics }: { analytics: AnalyticsSettings }) {
  const gtagId = analytics?.gtagId;
  const gtmId = analytics?.gtmId;
  const clarityId = analytics?.clarityId;

  useEffect(() => {
    if (!gtagId && !clarityId && !gtmId) return;
    (window as any).nileConsent =
      typeof window !== "undefined" ? window.localStorage.getItem("nile_consent") === "accepted" : false;

    (window as any).enableAnalytics = () => {
      const g = (window as any).googletag || {};
      return null;
    };
  }, []);

  return (
    <>
      {/* Declare consent gate + base objects (scripts load only after consent). */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.nileConsent = window.localStorage.getItem("nile_consent") === "accepted";
            window.enableAnalytics = function () {
              window.nileConsent = true;
              if (typeof window._nileHub === "function") window._nileHub();
            };
            window._nileHub = function () { try {
              ${gtagId ? `const s=document.createElement("script");s.src="https://www.googletagmanager.com/gtag/js?id=${gtagId}";s.async=true;document.head.appendChild(s);` : ""}
              ${gtagId ? `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${gtagId}");` : ""}
              ${clarityId ? `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityId}");` : ""}
              ${gtmId ? `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({"gtm.start":new Date().getTime(),event:"gtm.js"});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!="dataLayer"?"&l="+l:"";j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i+dl;f.parentNode.insertBefore(j,f);})(window,document,"script","dataLayer","${gtmId}");` : ""}
            } catch(e){} };
            if (window.nileConsent) window.enableAnalytics();
          `
        }}
      />
    </>
  );
}