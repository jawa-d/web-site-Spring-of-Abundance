import type { MetadataRoute } from 'next';
import { indexable } from '@/config/site';
import { languageUrls } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable || !languageUrls) return [];
  return ([languageUrls.ar, languageUrls.en]).map(url => ({ url, alternates: { languages: languageUrls } }));
}
