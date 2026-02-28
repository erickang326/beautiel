import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";
import path from "path";

// Wrap in try-catch: this can fail on Windows due to file locking in .next/
try {
  initOpenNextCloudflareForDev();
} catch {
  // Silently continue — local dev works fine without Cloudflare bindings
}

const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin'
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()'
  },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://apis.google.com https://www.gstatic.com https://cdn.portone.io https://*.tosspayments.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: blob: https: http:",
      "font-src 'self' https://fonts.gstatic.com",
      "connect-src 'self' https://*.googleapis.com https://*.google.com https://*.firebaseio.com https://*.cloudfunctions.net wss://*.firebaseio.com https://generativelanguage.googleapis.com https://firestore.googleapis.com https://api.portone.io https://*.portone.io https://*.iamport.co https://*.tosspayments.com",
      "frame-src 'self' https://*.google.com https://*.firebaseapp.com https://*.portone.io https://*.iamport.co https://*.tosspayments.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ')
  }
];

const nextConfig: NextConfig = {
  // Security headers for all routes
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },

  // Disable x-powered-by header
  poweredByHeader: false,

  // Image domains configuration
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
      },
    ],
  },

  // Stub out protobufjs modules that use eval()/Function() for Cloudflare Workers.
  // Only apply in production builds — dev mode needs real protobufjs for Firestore gRPC.
  webpack: (config, { isServer, dev }) => {
    if (isServer && !dev) {
      config.resolve = config.resolve || {};
      config.resolve.alias = {
        ...config.resolve.alias,
        '@protobufjs/inquire': path.resolve(__dirname, 'src/lib/inquire-stub.js'),
        '@protobufjs/codegen': path.resolve(__dirname, 'src/lib/codegen-stub.js'),
      };
    }
    return config;
  },
};

export default nextConfig;
