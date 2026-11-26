import type { Metadata } from 'next';
import { ar } from '@/messages/ar';
import { en } from '@/messages/en';
import { company } from '@/config/company';
import { indexable, siteUrl } from '@/config/site';
export const messages = { ar, en };
export type Locale = keyof typeof messages;
export const paths = { ar: '/', en: '/en' };
export const sections = ['home', 'about', 'business', 'capabilities', 'contact'];
export const languageUrls = siteUrl ? {
  ar: new URL(paths.ar, siteUrl).href,
  en: new URL(paths.en, siteUrl).href,
  'x-default': new URL(paths.ar, siteUrl).href,
} : undefined;
export function metadataFor(locale: Locale): Metadata {
  const m = messages[locale];
  const title = company.brand[locale] + ' | ' + m.hero.eyebrow;
  const description = m.footer.description;
  const canonical = languageUrls?.[locale];
  const image = siteUrl ? new URL('/images/social-hero.webp', siteUrl).href : undefined;
  return {
    title, description,
    robots: indexable ? undefined : { index: false, follow: false },
    alternates: canonical ? { canonical, languages: languageUrls } : undefined,
    openGraph: {
      title, description, siteName: company.brand[locale], url: canonical, type: 'website',
      images: image ? [{ url: image, width: 1200, height: 630, alt: m.hero.alt }] : undefined,
      locale: locale === 'ar' ? 'ar_IQ' : 'en_US', alternateLocale: locale === 'ar' ? 'en_US' : 'ar_IQ',
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, images: image ? [{ url: image, alt: m.hero.alt }] : undefined },
  };
}
const { email, phones, whatsapp } = company.contact;
const emailPattern = /^[a-z0-9._%+~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
const phonePattern = /^\+[1-9]\d{6,14}$/;
export const contactMethods = ([
  { key: 'email', href: emailPattern.test(email) ? 'mailto:' + encodeURIComponent(email).replace('%40', '@') : '', value: email },
  ...phones.map(value => {
    const number = value.replace(/\s/g, '');
    return { key: 'phone' as const, href: phonePattern.test(number) ? 'tel:' + number : '', value };
  }),
  { key: 'whatsapp', href: phonePattern.test(whatsapp) ? 'https://wa.me/' + whatsapp.slice(1) : '', value: whatsapp },
] as const).filter(method => method.href);
