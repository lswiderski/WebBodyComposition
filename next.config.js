/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export (out/): no image optimization server, and /faq/index.html instead of /faq.html
  // so that any static host finds the pages.
  images: { unoptimized: true },
  trailingSlash: true,
}

module.exports = nextConfig;

