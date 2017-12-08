/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  output: 'export',
  images: {
    unoptimized: true, // <-- أضف هذا السطر
  },
};

export default nextConfig;
