/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    // next/image only loads outside images from hosts listed here.
    // "*" covers Google's thumbnail servers (encrypted-tbn0, tbn1, ...).
    remotePatterns: [{ protocol: "https", hostname: "*.gstatic.com", pathname: "/images" }],
  },
};

export default nextConfig;
