/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site — deployed as static assets on Cloudflare.
  output: "export",
  trailingSlash: true,
  // Year of the build, inlined into server and client code alike (see
  // YEARS_OF_EXPERIENCE in src/lib/constants.ts).
  env: {
    BUILD_YEAR: String(new Date().getFullYear()),
  },
  images: {
    // No image optimization server in a static export.
    unoptimized: true,
  },
};

export default nextConfig;
