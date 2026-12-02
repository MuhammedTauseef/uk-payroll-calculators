import type { NextConfig } from "next";

/**
 * Baseline security headers (added after the 7 Nov 2026 expert
 * audit): MIME-sniffing protection, a referrer policy, frame
 * protection, and a Content Security Policy. The policy began as
 * 'self'-only for a static, login-free site; the blog + admin panel
 * (Nov 2026) extends it with exactly the origins the panel needs:
 * the site's own Supabase project (API/auth/storage over https, plus
 * its realtime websocket) for connect-src, and Supabase storage for
 * img-src (blog cover images). Everything else stays 'self'.
 *
 * GA4 fix (2026-11-09): the layout loads the Google tag from
 * www.googletagmanager.com and GA4 collects to the google-analytics
 * endpoints — both were missing here, so the CSP silently blocked
 * Google Analytics (GA4 read empty while Search Console showed real
 * visits). Allow exactly the origins SRG's working policy allows.
 * Hero backgrounds (2026-11-09): the homepage hero crossfades
 * hotlinked Pexels photos (see src/components/HeroCarousel), so
 * img-src gains exactly the Pexels image CDN origin — nothing else.
 * Council Energy Support Finder (2026-11-29): the finder's postcode
 * lookup calls the free postcodes.io API from the browser, so
 * connect-src gains exactly https://api.postcodes.io — its absence
 * silently blocked the lookup on the live site.
 * AdSense verification (2026-11-29): the root layout loads the
 * adsbygoogle library from pagead2.googlesyndication.com on every
 * page, but script-src never allowed that origin, so the CSP
 * silently blocked the verification script. script-src gains
 * exactly that origin; no ad units are placed by the tag.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Content-Security-Policy",
    value:
      "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://pagead2.googlesyndication.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.supabase.co https://images.pexels.com https:; font-src 'self' data:; connect-src 'self' https://*.supabase.co wss://*.supabase.co https://www.google-analytics.com https://analytics.google.com https://*.google-analytics.com https://api.postcodes.io; frame-ancestors 'self'; base-uri 'self'; form-action 'self'",
  },
];

// Blog cover images are served from the project's own Supabase
// storage (the public 'blog-images' bucket). next/image may only
// optimise remote hosts listed here, so allow exactly that origin's
// public-object path — derived from the configured Supabase URL,
// never a wildcard host (the reference sites' pattern). Before the
// env var exists, the list is simply empty.
const supabaseHostname = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").hostname || null;
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
  // Standard Next.js standalone output — the fleet-wide Dockerfile
  // (7 Nov 2026) copies .next/standalone and runs it with node.
  output: "standalone",
  images: {
    remotePatterns: supabaseHostname
      ? [
          {
            protocol: "https",
            hostname: supabaseHostname,
            pathname: "/storage/v1/object/public/**",
          },
        ]
      : [],
  },
  // Domain migration (15 Nov 2026): the site now lives at
  // payrollcalc.co.uk. The www host and the old vercel.app host
  // permanently redirect (308) to the apex, path preserved.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.payrollcalc.co.uk" }],
        destination: "https://payrollcalc.co.uk/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "uk-payroll-calculators.vercel.app" }],
        destination: "https://payrollcalc.co.uk/:path*",
        permanent: true,
      },
      // Retired blog URLs (2 Dec 2026): these three /blog/ paths still earn
      // thousands of impressions in Search Console but 404 today — the
      // content moved to the live pages below, so the old paths permanently
      // redirect (308) to their successors.
      {
        source: "/blog/best-hr-software",
        destination: "/blog/hr-software-uk",
        permanent: true,
      },
      {
        source: "/blog/annuity-calculator",
        destination: "/annuity-calculator",
        permanent: true,
      },
      {
        source: "/blog/kg-to-stone",
        destination: "/kg-to-stone-converter",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
