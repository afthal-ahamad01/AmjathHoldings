import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */ images: {
    domains: [
      'firebasestorage.googleapis.com',
      // Add other domains you use for images
      'lh3.googleusercontent.com', // Common Firebase auth domain
      'localhost', // For local development
    ],
  },
};

export default nextConfig;
