/** @type {import('next').NextConfig} */
const nextConfig = {
 images: { unoptimized: true },
 agentRules: false,
 async redirects() {
  return [
   { source: '/site3', destination: '/', permanent: true },
   { source: '/site3/:path*', destination: '/:path*', permanent: true },
  ]
 },
 async headers() {
  return [
   { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
   { source: '/teste3d/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
  ]
 },
}
export default nextConfig
