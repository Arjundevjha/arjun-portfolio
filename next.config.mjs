/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'github.com',
      },
      {
        protocol: 'https',
        hostname: '*.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'release-assets.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'opengraph.githubassets.com',
      },
    ],
  },
  outputFileTracingExcludes: {
    '*': [
      'public/certificates/**/*',
    ],
  },
  async headers() {
    return [
      {
        source: '/resume.pdf',
        headers: [
          { key: 'Content-Type', value: 'application/pdf' },
          {
            key: 'Content-Disposition',
            value: 'inline; filename="Arjun-Dev-Jha-Resume.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
