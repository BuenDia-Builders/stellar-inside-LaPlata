// Astro supplies the same base for page links and generated assets.
export function sitePath(path) {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return import.meta.env.BASE_URL.replace(/\/$/, '') + path;
}
