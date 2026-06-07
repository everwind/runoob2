import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  async rewrites() {
    return [
      {
        source: '/:tutorialSlug/:chapterSlug.html',
        destination: '/tutorials/:tutorialSlug/:chapterSlug'
      }
    ];
  }
};

export default nextConfig;
