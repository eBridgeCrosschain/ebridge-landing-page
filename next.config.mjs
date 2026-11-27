import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

if (basePath && !/^\/[\w.-]+(?:\/[\w.-]+)*$/.test(basePath)) {
  throw new Error('NEXT_PUBLIC_BASE_PATH must be an absolute URL path without a trailing slash.');
}

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  outputFileTracingRoot: dirname(fileURLToPath(import.meta.url)),
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default config;
