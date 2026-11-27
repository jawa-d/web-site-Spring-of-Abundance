import { messages, paths, type Locale } from './site';

export const pageSlugs = ['about', 'business', 'capabilities', 'apparel', 'gallery', 'contact'] as const;
export type PageSlug = typeof pageSlugs[number];

export function toPage(locale: Locale, page?: PageSlug) {
  return page ? `${locale === 'ar' ? '' : paths.en}/${page}` : paths[locale];
}

export function pageLabel(locale: Locale, page: PageSlug) {
  const m = messages[locale];
  return {
    about: m.nav[1], business: m.nav[2], capabilities: m.nav[3],
    apparel: locale === 'ar' ? 'الملابس' : 'Apparel',
    gallery: locale === 'ar' ? 'المعرض' : 'Gallery',
    contact: m.nav[4],
  }[page];
}

export function isPageSlug(value: string): value is PageSlug {
  return pageSlugs.some(page => page === value);
}

export function pageDescription(locale: Locale, page: PageSlug) {
  const m = messages[locale];
  const descriptions = {
    about: m.about.description,
    business: m.hero.description,
    capabilities: locale === 'ar'
      ? 'تعرّف على إمكانات الشركة في المعدات وخدمة العملاء والعقود والعلامات التجارية.'
      : 'Explore corporate capabilities in equipment, customer service, contracts and trademarks.',
    apparel: m.apparel.description,
    gallery: locale === 'ar'
      ? 'تصفّح صور الملابس الرجالية حسب الفئة، من البدلات والمعاطف إلى تفاصيل الإكسسوارات وكواليس التصوير.'
      : 'Browse menswear by category, from suits and outerwear to accessory details and behind-the-scenes photography.',
    contact: locale === 'ar'
      ? 'أرقام الاتصال الرسمية وعنوان شركة ربيع الكوثر في بغداد، العراق.'
      : 'Official phone numbers and the Baghdad office address for Rabee Al-Kawthar.',
  };
  return descriptions[page];
}
