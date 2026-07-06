/** @type {import('next').NextConfig} */
const nextConfig = {
  // Proxy API calls to backend (only for local development)
  // In production, the API client calls the backend directly with CORS
  async rewrites() {
    // Only enable proxy in development
    if (process.env.NODE_ENV === 'development') {
      const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
      return [
        {
          source: '/api/:path*',
          destination: `${backendUrl}/api/:path*`,
        },
      ]
    }
    return []
  },
}

module.exports = nextConfig
