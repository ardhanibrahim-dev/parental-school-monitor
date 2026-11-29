const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: process.env.GITHUB_ACTIONS ? '/parental-school-monitor' : '',
  assetPrefix: process.env.GITHUB_ACTIONS ? '/parental-school-monitor/' : '',
  reactStrictMode: true,
};

export default nextConfig;
