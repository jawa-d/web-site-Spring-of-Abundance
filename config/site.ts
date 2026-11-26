const configuredOrigin = process.env.SITE_URL?.trim();

function readOrigin(value: string | undefined) {
  if (!value) return undefined;
  const url = URL.parse(value);
  if (!url || url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL must be an HTTPS origin, such as https://example.com.');
  }
  return url.origin;
}

export const siteUrl = readOrigin(configuredOrigin);
export const indexable = Boolean(siteUrl) && process.env.VERCEL_ENV !== 'preview';
