/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/Restaurante',
  assetPrefix: '/Restaurante/',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
