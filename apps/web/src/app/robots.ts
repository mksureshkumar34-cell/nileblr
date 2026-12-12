import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/api";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const disallow: string[] = ["/api/", "/admin/", "/404", "/*?*"];
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow
      },
      {
        userAgent: "GPTBot",
        disallow: ["/"]
      },
      {
        userAgent: "CCBot",
        disallow: ["/"]
      }
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL.replace("https://", "")
  };
}