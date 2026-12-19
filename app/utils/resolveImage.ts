const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function resolveImage(src: string | null | undefined, fallback: string) {
  if (!src) return fallback;
  return src.startsWith("http") ? src : `${API_URL}${src}`;
}
