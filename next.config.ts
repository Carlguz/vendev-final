import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  
  // Force rebuild for fresh deployments
  generateBuildId: async () => {
    return 'build-' + Date.now()
  },
  
  // Security headers for all routes
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Previene MIME type sniffing
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          // Previene clickjacking
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          // XSS Protection (navegadores antiguos)
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          // Control de referrer
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          // Permissions Policy
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      // Headers adicionales para APIs
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate',
          },
        ],
      },
      // Cache para archivos estáticos
      {
        source: '/icons/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  
  // Redirects para URLs comunes
  async redirects() {
    return [
      // Redirigir www a non-www (configurar según tu dominio)
      // {
      //   source: '/:path*',
      //   has: [{ type: 'host', value: 'www.vendev.pe' }],
      //   destination: 'https://vendev.pe/:path*',
      //   permanent: true,
      // },
    ];
  },
  
  // Imágenes optimizadas
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  
  // Variables de entorno públicas
  env: {
    NEXT_PUBLIC_APP_NAME: 'VenDev',
  },
};

export default nextConfig;
