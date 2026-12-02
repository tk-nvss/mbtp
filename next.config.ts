import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [
      {
        source: '/idsonsell',
        destination: '/marketplace',
        permanent: true,
      },
      {
        source: '/idsonsell/:slug',
        destination: '/marketplace/:slug',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|ico|woff|woff2|ttf)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  images: {
    dangerouslyAllowLocalIP: true,
    formats: ['image/webp'],
    deviceSizes: [640, 828, 1200],
    imageSizes: [32, 64, 128, 256, 384],
    minimumCacheTTL: 2678400, // cache optimized images for 31 days to minimize transformations & CPU
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.pinimg.com" },
      {
        protocol: "https",
        hostname: "busan-public.s3.ap-south-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "1gamestopup.com",
      },
      {
        protocol: "https",
        hostname: "elitedias.com",
      },
      {
        protocol: "http",
        hostname: "game-off-ten.vercel.app",
      },
      {
        protocol: "https",
        hostname: "game-off-ten.vercel.app",
      }
    ],
  },
  serverExternalPackages: ["nodemailer"],
  experimental: {
    inlineCss: true,
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
      'react-icons',
      'react-icons/fi',
      'react-icons/fa',
      'react-icons/gi',
      'react-icons/hi',
      'react-icons/hi2',
      'react-icons/ai',
      'react-icons/md',
      'react-icons/tb',
      'react-icons/io',
      'react-icons/io5',
      'react-icons/bs',
      'react-icons/bi',
      'react-icons/cg',
      'react-icons/ri',
      'react-icons/si',
      'react-icons/vsc',
      'canvas-confetti',
      'axios',
      'crypto-js',
    ],
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
};

export default nextConfig;
