/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  distDir: 'dist',
  allowedDevOrigins: ['192.168.68.100'],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: { '/**': ['./.v0-cms/**/*.md'] },
}

export default nextConfig
