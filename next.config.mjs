/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // static site -> deploy anywhere (Netlify, Vercel, GitHub Pages)
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
