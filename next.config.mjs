/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Iglo was replaced by Mountain Pack.
    return [{ source: "/iglo", destination: "/mountain-pack", permanent: true }];
  },
};

export default nextConfig;
