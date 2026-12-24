import type { NextConfig } from "next";

// Content-Security-Policy tuned for: Next.js, React Three Fiber / Three.js (needs
// 'wasm-unsafe-eval'), Cal.com embed (frame + script), Resend (server-only), and
// Vercel Analytics.
//
// IMPORTANT: `next dev` evaluates JS via eval (HMR) and serves assets over
// http://localhost, so in development we must allow 'unsafe-eval' + ws: and must
// NOT send `upgrade-insecure-requests` (it would break localhost). Production
// stays strict.
const isDev = process.env.NODE_ENV !== "production";

const scriptSrc = [
  "'self'",
  "'unsafe-inline'", // Next inline bootstrap + framer-motion injected styles
  "'wasm-unsafe-eval'", // Three.js / draco
  isDev && "'unsafe-eval'", // webpack eval-source-map in dev only
  "https://app.cal.com",
  "https://cal.com",
  "https://va.vercel-scripts.com",
]
  .filter(Boolean)
  .join(" ");

const connectSrc = [
  "'self'",
  "https://app.cal.com",
  "https://cal.com",
  "https://api.resend.com",
  "https://va.vercel-scripts.com",
  "https://vitals.vercel-insights.com",
  isDev && "ws:", // HMR websocket
  isDev && "http://localhost:*",
]
  .filter(Boolean)
  .join(" ");

const ContentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  `script-src ${scriptSrc}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  `connect-src ${connectSrc}`,
  "frame-src 'self' https://app.cal.com https://cal.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: ContentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "**.vercel.app" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "raw.githubusercontent.com" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/book",
        destination: "/#contact",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
