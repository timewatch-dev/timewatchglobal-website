/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "localhost",
      "storage.googleapis.com",
      "timewatch2-0-311005204045.europe-west1.run.app",
      "cdn.timewatchindia.com",
      "assets.timewatchindia.com",
      "72.60.202.56",
      "timewatchindia.com",
      "www.timewatchindia.com",
      "preview.timewatchindia.com",
      "arabia.backend.timewatchindia.com",
      "timewatchuae.com",
      "timewatchglobal.com",
      "www.timewatchglobal.com",
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.timewatchglobal.com",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "timewatchglobal.com",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "cdn.timewatchindia.com",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "72.60.202.56",
        port: "3001",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "timewatchindia.com",
        port: "3001",
        pathname: "/**",
      },
      // add more
    ],
  },
  // experimental: {
  //   prefetchBrowser: false,
  // },

  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // 🔁 Non-www → www permanent redirect
      {
        source: "/:path*",
        has: [{ type: "host", value: "timewatchglobal.com" }],
        destination: "https://www.timewatchglobal.com/:path*",
        permanent: true,
      },

      // 🔁 General redirect: all /market-place/* → /products/*
      {
        source: "/market-place/:path*",
        destination: "/products/:path*",
        permanent: true,
      },

      // 🔁 Specific product redirects (old → new slugs)
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface1000e",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface1000e",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface1000ew",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface1000ew",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface1000d",
        destination: "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface1000d",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface1000dw",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface1000dw",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface12fp-e",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface12fp-e",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface12fp-d",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface12fp-d",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/attendance-series/trueface2000",
        destination:
          "/products/time-attendance-and-access-control/attendance-series/trueface2000",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface3000",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface3000",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface6000",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface6000",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface6000fp",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface6000fp",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface6000-pw",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface6000-pw",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface6000fp-pw",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface6000-pw",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface50",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface50",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface50-fp",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface50",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface1l",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface1l",
        permanent: true,
      },
      {
        source:
          "/market-place/time-attendance-and-access-control/ai-based-speed-face-series/trueface1l-fp",
        destination:
          "/products/time-attendance-and-access-control/ai-based-speed-face-series/trueface1l-fp",
        permanent: true,
      },

      // 🔁 Old flat /solutions/<page> URLs (from the previous site, still known
      // to Google) → their current /solutions/<category>/<page> path. Pages
      // that exist under two categories go to inspection-detection-solutions.
      ...[
        ["walk-through-metal-detector", "inspection-detection-solutions"],
        ["advanced-x-ray-baggage-screening", "inspection-detection-solutions"],
        ["hand-held-metal-detector-tw-hh100", "inspection-detection-solutions"],
        ["under-vehicle-surveillance-system-uvss-tw3300", "inspection-detection-solutions"],
        ["dfmd-door-frame-metal-detectors", "inspection-detection-solutions"],
        ["explosive-narcotics-detector", "inspection-detection-solutions"],
        ["timescan-cargo-vehicle-inspection-system", "inspection-detection-solutions"],
        ["access-control-system-terminals", "security-screening-solutions"],
        ["crowd-management-solutions-turnstile-gates-flap-barriers", "visitor-access-management"],
        ["what-is-a-visitor-management-system", "visitor-access-management"],
        ["cloud-attendance-payroll-software", "workforce-hr-solutions"],
        ["field-staff-tracking-solution", "workforce-hr-solutions"],
        ["geo-fencing-mobile-punch", "workforce-hr-solutions"],
        ["canteen-management-system", "facility-membership-management"],
        ["gym-management-solution", "facility-membership-management"],
      ].map(([page, category]) => ({
        source: `/solutions/${page}`,
        destination: `/solutions/${category}/${page}`,
        permanent: true,
      })),

      // 🔁 Old top-level product URLs that ranked in Nov 2026 → product pages
      {
        source: "/tw-dcld-7000",
        destination: "/products/parking-and-traffic-control/boom-barrier/tw-dcld-7000",
        permanent: true,
      },
      {
        source: "/edr-emergency-door-release",
        destination: "/products/accessories/accessories/edr-emergency-door-release",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;






