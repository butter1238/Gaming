import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.dreamdelhi.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'tezcdn.io',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: "cdn.dreamcasino.live",
        port: "",
        pathname: "/**",
      },
      {
        protocol: 'http',
        hostname: "cdn.dreamcasino.live",
        port: "",
        pathname: "/**",
      },
      {
        protocol: 'https',
        hostname: 'cdn.hub88.io',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.mac88.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'speedcdn.io',
        port: '',
        pathname: '/**',
      }
    ],
  },
};

export default nextConfig;
