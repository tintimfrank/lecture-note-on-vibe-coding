const isDev = process.env.NODE_ENV === 'development'
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Static export serves public/index.html at "/" directly; rewrites and
  // headers are unsupported in export mode, so they only apply to `next dev`.
  ...(isDev && {
    async rewrites() {
      return {
        beforeFiles: [{ source: '/', destination: '/index.html' }],
      }
    },
    async headers() {
      return [
        {
          source: '/:path*',
          headers: [
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          ],
        },
      ]
    },
  }),
}

export default nextConfig
