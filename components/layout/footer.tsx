import { company } from '@/config/company';
import { contactMethods, messages, type Locale } from '@/lib/site';
import { Reveal } from '@/components/ui/reveal';
import { LanguageSwitch, Navigation, Wordmark } from './header';
import { toPage, type PageSlug } from '@/lib/pages';

export function Footer({ locale, page }: { locale: Locale; page?: PageSlug }) {
  const m = messages[locale];
  return <footer className="site-footer">
    <div className="wrap">
      <Reveal className="footer-grid">
        <div><Wordmark locale={locale} /><p>{m.footer.description}</p></div>
        <nav aria-label={m.footer.quick}><h2>{m.footer.quick}</h2><Navigation locale={locale} page={page} /></nav>
        <div><h2>{m.servicesTitle}</h2>{m.services.map((service, index) => <a key={service.title} href={toPage(locale, 'business') + '#service-' + index}>{service.title}</a>)}</div>
        <div><h2>{m.contact.label}</h2><p>{company.address[locale]}</p>{contactMethods.map(method => <a key={method.href} href={method.href}><bdi dir="ltr">{method.value}</bdi></a>)}</div>
      </Reveal>
      <Reveal className="footer-bottom">
        <p><bdi dir="ltr">© {company.copyrightYear}</bdi>{' '}{company.brand[locale]}. {m.footer.rights}</p>
        <LanguageSwitch locale={locale} page={page} />
      </Reveal>
    </div>
  </footer>;
}
