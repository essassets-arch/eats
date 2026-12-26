/**
 * Resolves public asset paths cleanly against Vite's BASE_URL so every image,
 * font, SVG, and video works identically at '/' (local dev) and '/enr/' (subpath deploy).
 */
const BASE_URL = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');

export function assetUrl(relativePath: string): string {
  return `${BASE_URL}${relativePath.replace(/^\/+/, '')}`;
}
