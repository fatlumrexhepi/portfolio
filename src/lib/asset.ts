/**
 * Resolves a file in /public against Vite's base URL,
 * so links keep working if the site is ever served from a sub-path.
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}
