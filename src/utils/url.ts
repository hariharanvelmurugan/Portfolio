/** Hostname for UI chrome labels. Falls back to the raw string if the URL cannot be parsed. */
export function urlHost(url?: string): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}
