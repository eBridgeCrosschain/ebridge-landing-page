const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const homePath = `${basePath}/`;
export const statusPath = '#service-status';

export function assetPath(path: string) {
  return `${basePath}${path}`;
}
