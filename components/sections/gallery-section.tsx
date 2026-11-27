import Image from 'next/image';
import Link from 'next/link';
import { catalog } from '@/lib/catalog';
import { toPage } from '@/lib/pages';
import type { Locale } from '@/lib/site';
import { Reveal } from '@/components/ui/reveal';
import { PhotoGallery } from './photo-gallery';

const copy = {
  ar: {
    title: 'معرض الملابس الرجالية', label: 'تجارة الملابس',
    intro: 'إطلالات من التصوير المتاح للملابس الجاهزة، من البدلات والسترات إلى تفاصيل الحقائب والأحذية.',
    open: 'تصفّح المعرض كاملاً', all: 'الكل', previous: 'الصورة السابقة', next: 'الصورة التالية', close: 'إغلاق', fullscreen: 'ملء الشاشة',
    categories: {
      tailoring: ['البدلات والأطقم', 'إطلالات رسمية وأطقم متناسقة بألوان وقصّات مختلفة.'],
      outerwear: ['السترات والمعاطف', 'سترات ومعاطف وتنسيقات يومية مع الجينز والقمصان.'],
      details: ['الإكسسوارات والتفاصيل', 'لقطات قريبة للحقائب والأحذية وتفاصيل الأقمشة والقصّات.'],
      studio: ['خلف كواليس التصوير', 'لقطات واسعة تكشف الإضاءة ومساحة الاستوديو.'],
    },
  },
  en: {
    title: 'Menswear Gallery', label: 'Apparel Trading',
    intro: 'Explore ready-to-wear menswear photography, from suits and jackets to the details of bags and footwear.',
    open: 'Browse the full gallery', all: 'All photos', previous: 'Previous photo', next: 'Next photo', close: 'Close preview', fullscreen: 'Fullscreen preview',
    categories: {
      tailoring: ['Suits & Sets', 'Formal and coordinated looks across a range of colors and cuts.'],
      outerwear: ['Jackets & Outerwear', 'Jackets, coats and everyday looks styled with denim and shirts.'],
      details: ['Accessories & Details', 'Close-ups of bags, footwear, fabrics and tailoring details.'],
      studio: ['Behind the Scenes', 'Wide views of the studio, lighting and sets.'],
    },
  },
};

const covers = { tailoring: '0160', outerwear: '0855', details: '0520', studio: '0925' };
const entries = Object.entries(catalog) as [keyof typeof catalog, (typeof catalog)[keyof typeof catalog]][];

export function GallerySection({ locale, preview = false }: { locale: Locale; preview?: boolean }) {
  const m = copy[locale];
  const Title = preview ? 'h2' : 'h1';
  const photos = entries.flatMap(([category, items]) => items.map(item => ({
    category, src: `/images/catalog/${item.id}.webp`, width: item.width, height: item.height, alt: item[locale],
  })));
  return <section id="gallery" className={`section catalog${preview ? ' catalog-preview' : ''}`} aria-labelledby="gallery-title">
    <div className="wrap">
      <Reveal className="catalog-heading">
        <div><p className="eyebrow">{m.label}</p><Title id="gallery-title">{m.title}</Title></div>
        <p>{m.intro}</p>
      </Reveal>
      {preview ? <>
        <Reveal className="catalog-bento">
          {entries.map(([category, items]) => {
            const photo = items.find(item => item.id === covers[category]) ?? items[0];
            const [title, description] = m.categories[category];
            return <article className={`catalog-card catalog-${category}`} key={category}>
              <div className="photo catalog-image"><Image src={`/images/catalog/${photo.id}.webp`} alt={photo[locale]} fill sizes="(min-width: 900px) 47vw, (min-width: 600px) 45vw, 90vw" /></div>
              <div className="catalog-card-copy"><h3>{title}</h3><p>{description}</p></div>
            </article>;
          })}
        </Reveal>
        <Link className="button button-gold catalog-action" href={toPage(locale, 'gallery')}>{m.open}</Link>
      </> : <PhotoGallery photos={photos} labels={m} rtl={locale === 'ar'}
        categories={Object.fromEntries(entries.map(([key]) => [key, m.categories[key][0]]))} />}
    </div>
  </section>;
}
