import type { NextConfig } from "next";

/**
 * Security headers on every response, static files included. The page
 * Content-Security-Policy needs a fresh nonce per request, so it is set in
 * middleware.ts instead.
 */
const SECURITY_HEADERS = [
  // HTTPS only, for two years, on every subdomain; eligible for browser preload lists.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // No framing this site inside another (clickjacking).
  { key: "X-Frame-Options", value: "DENY" },
  // Files are only ever treated as the type they are served as.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other sites see only our domain, never full paths or queries.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Nothing on this site needs these; no script can ask for them.
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=(), hid=(), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=()",
  },
  // Pages opened from here cannot reach back into this window.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "Origin-Agent-Cluster", value: "?1" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // The API is never cached and never indexed.
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
