import { notFound } from 'next/navigation';
import { InteriorPage } from '@/components/sections/interior-page';
import { siteUrl } from '@/config/site';
import { metadataFor, type Locale } from './site';
import { isPageSlug, pageDescription, pageLabel, pageSlugs, toPage } from './pages';

export const staticPages = () => pageSlugs.map(slug => ({ slug }));

export type InteriorRouteProps = { params: Promise<{ slug: string }> };

export async function interiorMetadata(locale: Locale, { params }: InteriorRouteProps) {
  const { slug } = await params;
  if (!isPageSlug(slug)) notFound();
  const base = metadataFor(locale);
  const title = `${pageLabel(locale, slug)} | ${base.title}`;
  const description = pageDescription(locale, slug);
  const languages = siteUrl ? {
    ar: new URL(toPage('ar', slug), siteUrl).href,
    en: new URL(toPage('en', slug), siteUrl).href,
  } : undefined;
  return {
    ...base, title, description,
    alternates: languages && { canonical: languages[locale], languages: { ...languages, 'x-default': languages.ar } },
    openGraph: { ...base.openGraph, title, description, url: languages?.[locale] },
    twitter: { ...base.twitter, title, description },
  };
}

export async function renderInterior(locale: Locale, { params }: InteriorRouteProps) {
  const { slug } = await params;
  if (!isPageSlug(slug)) notFound();
  return <InteriorPage locale={locale} page={slug} />;
}
