import type {NextConfig} from 'next';
import {PHASE_DEVELOPMENT_SERVER} from 'next/constants';

export default function nextConfig(phase: string): NextConfig {
  const isCloudflareExport =
    process.env.CLOUDFLARE_BUILD === 'true' ||
    process.env.CF_PAGES === '1' ||
    process.env.WORKERS_CI === '1';

  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
    reactStrictMode: true,
    eslint: {
      ignoreDuringBuilds: true,
    },
    typescript: {
      ignoreBuildErrors: false,
    },
    // Allow access to remote image placeholder or Cloudflare static export loader.
    images: isCloudflareExport
      ? {
          loader: 'custom',
          loaderFile: './lib/cf-image-loader.ts',
        }
      : {
          remotePatterns: [
            {
              protocol: 'https',
              hostname: 'picsum.photos',
              port: '',
              pathname: '/**', // This allows any path under the hostname
            },
          ],
        },
    output: isCloudflareExport ? 'export' : 'standalone',
    ...(isCloudflareExport ? {trailingSlash: true} : {}),
    transpilePackages: ['motion'],
    webpack: (config, {dev}) => {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      if (dev && process.env.DISABLE_HMR === 'true') {
        config.watchOptions = {
          ignored: /.*/,
        };
      }
      return config;
    },
  };
}
