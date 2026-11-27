import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { About, ApparelTrade, Business, Capabilities, Contact, CorporateFacts, GlobalBusiness, Principles } from './corporate-page';
import { GallerySection } from './gallery-section';
import { messages, type Locale } from '@/lib/site';
import { pageDescription, pageLabel, toPage, type PageSlug } from '@/lib/pages';

export function InteriorPage({ locale, page }: { locale: Locale; page: PageSlug }) {
  const m = messages[locale];
  const details = page === 'gallery' ? undefined : {
    about: { text: m.about.lead, image: '/images/boardroom-editorial.webp' },
    business: { text: m.servicesLead, image: '/images/port-editorial.webp' },
    capabilities: { text: m.capabilitiesLead, image: '/images/agencies.webp' },
    apparel: { text: m.apparel.description, image: '/images/catalog/cover.webp' },
    contact: { text: pageDescription(locale, 'contact') },
  }[page];

  return <>
    <Header locale={locale} page={page} />
    <main id="main" tabIndex={-1}>
      {details && <section className={`page-banner${'image' in details ? ' page-banner-split' : ''}`}>
        <div className="wrap page-banner-inner">
          <div>
            <Link className="breadcrumb" href={toPage(locale)}>{m.nav[0]}</Link>
            <h1>{pageLabel(locale, page)}</h1>
            <p>{details.text}</p>
          </div>
          {'image' in details && details.image && <div className="page-banner-photo photo">
            <Image src={details.image} alt="" fill sizes="(min-width: 780px) 40vw, 90vw" preload />
          </div>}
        </div>
      </section>}
      {page === 'about' && <><About locale={locale} /><CorporateFacts locale={locale} /><Principles locale={locale} /></>}
      {page === 'business' && <><Business locale={locale} /><GlobalBusiness locale={locale} /></>}
      {page === 'capabilities' && <><Capabilities locale={locale} /><Principles locale={locale} /></>}
      {page === 'apparel' && <><GallerySection locale={locale} preview /><ApparelTrade locale={locale} /></>}
      {page === 'gallery' && <GallerySection locale={locale} />}
      <Contact locale={locale} />
    </main>
    <Footer locale={locale} page={page} />
  </>;
}
