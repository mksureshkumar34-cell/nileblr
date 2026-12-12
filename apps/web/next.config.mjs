import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STATIC = process.env.STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: STATIC ? "export" : "standalone",
  trailingSlash: true,
  transpilePackages: ["@nile/shared"],
  outputFileTracingRoot: path.join(__dirname, "../../"),
  reactStrictMode: true,
  images: {
    unoptimized: STATIC,
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" }
    ]
  }
};

if (!STATIC) {
  nextConfig.rewrites = async () => {
    const api = process.env.API_URL || "http://localhost:4000";
    return [
      // Media served by the API (local uploads or CDN)
      { source: "/media/:path*", destination: `${api}/media/:path*` }
    ];
  };

  nextConfig.redirects = async () => [
    // Online-classes alias (302) to the primary long URL
    { source: "/online-classes", destination: "/instructor-led-online-language-training/", permanent: false },
    { source: "/online-classes/", destination: "/instructor-led-online-language-training/", permanent: false },
    // Legacy languages index -> Courses Offered
    { source: "/languages", destination: "/courses-offered/", permanent: true },
    { source: "/languages/", destination: "/courses-offered/", permanent: true },
    // Demo portfolio gallery -> our gallery
    { source: "/portfolio/:path*", destination: "/our-gallery/", permanent: true },
    // Sanskrit has no page
    { source: "/sanskrit", destination: "/courses-offered/", permanent: false },
    { source: "/sanskrit/", destination: "/courses-offered/", permanent: false },
    // www -> apex handled in middleware
    { source: "/enquiry-form", destination: "/enquiry/", permanent: true }
  ];

  nextConfig.headers = async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }
      ]
    }
  ];
}

export default nextConfig;
