import Image from 'next/image';
import { Globe2, Menu } from 'lucide-react';
import { company } from '@/config/company';
import { messages, paths, sections, type Locale } from '@/lib/site';
import { MobileMenu } from './mobile-menu';

export function Wordmark({ locale }: { locale: Locale }) {
  return <a className="wordmark" href="#home"><Image src="/logo/official.png" width="40" height="40" alt="" /><span>{company.brand[locale]}</span></a>;
}

export function LanguageSwitch({ locale }: { locale: Locale }) {
  return <div className="language" role="group" aria-label={messages[locale].language} dir="ltr">
    <Globe2 size={15} aria-hidden="true" />
    <a href={paths.ar} lang="ar" hrefLang="ar" aria-label="AR العربية" aria-current={locale === 'ar' ? 'page' : undefined}>AR</a>
    <span aria-hidden="true">/</span>
    <a href={paths.en} lang="en" hrefLang="en" aria-label="EN English" aria-current={locale === 'en' ? 'page' : undefined}>EN</a>
  </div>;
}

export function Navigation({ locale }: { locale: Locale }) {
  return messages[locale].nav.map((label, index) => <a href={'#' + sections[index]} key={label}>{label}</a>);
}

export function Header({ locale }: { locale: Locale }) {
  const m = messages[locale];
  return <header className="site-header">
    <div className="wrap header-inner">
      <Wordmark locale={locale} />
      <nav className="desktop-nav" aria-label={m.menu}><Navigation locale={locale} /></nav>
      <div className="header-actions">
        <LanguageSwitch locale={locale} />
        <MobileMenu label={m.menu} icon={<Menu size={23} aria-hidden="true" />}><Navigation locale={locale} /></MobileMenu>
      </div>
    </div>
  </header>;
}
