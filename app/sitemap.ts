import type { MetadataRoute } from 'next';
import { indexable, siteUrl } from '@/config/site';
import { languageUrls } from '@/lib/site';
import { pageSlugs, toPage } from '@/lib/pages';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable || !languageUrls || !siteUrl) return [];
  return [undefined, ...pageSlugs].flatMap(page => {
    const ar = new URL(toPage('ar', page), siteUrl).href;
    const en = new URL(toPage('en', page), siteUrl).href;
    return [ar, en].map(url => ({ url, alternates: { languages: { ar, en, 'x-default': ar } } }));
  });
}
