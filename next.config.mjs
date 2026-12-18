
/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: "publish",
  reactCompiler: true,
  compress: true,
  poweredByHeader: false,

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.devlixsolution.com" }],
        destination: "https://devlixsolution.com/:path*",
        permanent: true,
      },
    ];
  },

  experimental: {
    optimizePackageImports: ["react-icons"],
  },

  async headers() {
    return [
      {
        source: "/admin/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "private, no-cache, no-store, max-age=0, must-revalidate",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },

  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [32, 48, 64, 96, 128, 256],

    localPatterns: [
      { pathname: "/images/**" },
      { pathname: "/uploads/**" },
    ],

    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
