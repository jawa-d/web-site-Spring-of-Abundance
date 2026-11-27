import Image from 'next/image';
import Link from 'next/link';
import { Globe2, Menu } from 'lucide-react';
import { company } from '@/config/company';
import { messages, type Locale } from '@/lib/site';
import { pageLabel, pageSlugs, toPage, type PageSlug } from '@/lib/pages';
import { MobileMenu } from './mobile-menu';

type Props = { locale: Locale; page?: PageSlug };

export function Wordmark({ locale }: Props) {
  return <Link className="wordmark" href={toPage(locale)}><Image src="/logo/official.png" width={40} height={40} alt="" /><span>{company.brand[locale]}</span></Link>;
}

export function LanguageSwitch({ locale, page }: Props) {
  return <div className="language" role="group" aria-label={messages[locale].language} dir="ltr">
    <Globe2 size={15} aria-hidden="true" />
    <Link href={toPage('ar', page)} lang="ar" hrefLang="ar" aria-label="العربية" aria-current={locale === 'ar' ? 'page' : undefined}>AR</Link>
    <span aria-hidden="true">/</span>
    <Link href={toPage('en', page)} lang="en" hrefLang="en" aria-label="English" aria-current={locale === 'en' ? 'page' : undefined}>EN</Link>
  </div>;
}

export function Navigation({ locale, page }: Props) {
  return <>
    <Link href={toPage(locale)} aria-current={page === undefined ? 'page' : undefined}>{messages[locale].nav[0]}</Link>
    {pageSlugs.map(slug => <Link key={slug} href={toPage(locale, slug)} aria-current={page === slug ? 'page' : undefined}>{pageLabel(locale, slug)}</Link>)}
  </>;
}

export function Header({ locale, page }: Props) {
  const m = messages[locale];
  return <header className="site-header">
    <div className="wrap header-inner">
      <Wordmark locale={locale} />
      <nav className="desktop-nav" aria-label={m.menu}><Navigation locale={locale} page={page} /></nav>
      <div className="header-actions">
        <LanguageSwitch locale={locale} page={page} />
        <MobileMenu label={m.menu} icon={<Menu size={23} aria-hidden="true" />}><Navigation locale={locale} page={page} /></MobileMenu>
      </div>
    </div>
  </header>;
}
