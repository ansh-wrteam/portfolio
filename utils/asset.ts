// Prefix a /public path with the site's base path (set for GitHub Pages builds).
// next/link adds the base path itself; use this for <img>, <a>, <link>, video and data URLs.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const asset = (path: string): string => `${BASE_PATH}${path}`;
