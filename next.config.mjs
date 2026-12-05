/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [{ source: '/tags/bitcoin', destination: '/blog', permanent: true }]
  },
}

export default nextConfig
