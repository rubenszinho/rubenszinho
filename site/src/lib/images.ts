// Project screenshots, bundled (hashed) from assets/projects/<name>-{1600,900}.webp.
const files = import.meta.glob('../assets/projects/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

/** The screenshot's URLs, or undefined when the project has none. */
export function shot(name?: string) {
  if (!name) return undefined;
  const big = files[`../assets/projects/${name}-1600.webp`];
  const small = files[`../assets/projects/${name}-900.webp`];
  return big ? { src: big, srcSet: `${small ?? big} 900w, ${big} 1600w` } : undefined;
}
