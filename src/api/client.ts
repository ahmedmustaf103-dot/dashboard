/**
 * Same-origin JSON "API" served from `public/api/v1/*.json`.
 * Works in dev (`vite`) and static production hosts (e.g. Vercel, Netlify).
 */
export function apiUrl(path: string): string {
  const base = import.meta.env.BASE_URL;
  const normalized = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${normalized}`.replace(/([^:]\/)\/+/g, "$1");
}

export async function apiGetJson<T>(path: string): Promise<T> {
  const res = await fetch(apiUrl(path));
  if (!res.ok) {
    throw new Error(`${path} → ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}
