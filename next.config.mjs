/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Mountain Pack lives on its own site; Iglo was replaced by Mountain Pack.
    const packSite = "https://mountainpack.vercel.app/";
    return [
      { source: "/mountain-pack", destination: packSite, permanent: false },
      { source: "/iglo", destination: packSite, permanent: false },
    ];
  },
};

export default nextConfig;
