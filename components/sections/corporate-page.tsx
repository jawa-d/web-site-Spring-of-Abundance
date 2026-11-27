import Image from 'next/image';
import Link from 'next/link';
import {
  BadgeCheck, Building2, CircleDollarSign, Container, FileSignature, Globe2, Handshake,
  Headphones, Landmark, Mail, MapPin, MessageCircle, Network, PackageCheck, Phone, Scale, ShieldCheck, Shirt, Truck,
} from 'lucide-react';
import { company } from '@/config/company';
import { siteUrl } from '@/config/site';
import { contactMethods, messages, paths, type Locale } from '@/lib/site';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Reveal } from '@/components/ui/reveal';
import { toPage } from '@/lib/pages';
import { GallerySection } from './gallery-section';
import { VideoShowcase } from './video-showcase';
import { HomeIntro } from './home-intro';
import { CountUp } from '@/components/ui/count-up';

type Props = { locale: Locale };
const businessVisuals = [
  { icon: Container, image: '/images/trading-editorial.webp' },
  { icon: Handshake, image: '/images/brokerage-editorial.webp' },
  { icon: Network, image: '/images/agencies-editorial.webp' },
];
const capabilityIcons = [Truck, Building2, Headphones, FileSignature, Landmark, BadgeCheck];
const principleIcons = [Handshake, ShieldCheck, Network, Globe2];
const contactIcons = { email: Mail, phone: Phone, whatsapp: MessageCircle };

function Hero({ locale }: Props) {
  const { hero: m, apparel } = messages[locale];
  const words = m.title.split(' ');
  const titleStart = words.slice(0, -2).join(' ');
  const titleEnd = words.slice(-2).join(' ');
  return <section className="hero" id="home" tabIndex={-1} aria-labelledby="hero-title">
    <div className="wrap hero-content">
      <p className="eyebrow">{m.eyebrow}</p>
      <h1 id="hero-title">{titleStart}{' '}<span>{titleEnd}</span></h1>
      <p className="hero-copy">{m.description}</p>
      <div className="hero-actions">
        <Link className="button button-gold" href={toPage(locale, 'business')}>{m.cta}</Link>
        <Link className="button button-outline" href={toPage(locale, 'contact')}>{m.contact}</Link>
      </div>
      <Link className="hero-apparel-link" href={toPage(locale, 'apparel')}>{apparel.title}</Link>
    </div>
    <div className="hero-media">
      <Image src="/images/port-hero.webp" alt={m.alt} fill preload sizes="(min-width: 900px) calc(56vw + 4rem), 100vw" className="hero-photo" />
    </div>
  </section>;
}

const apparelVisuals = [
  { icon: Shirt, image: '/images/apparel-collection.webp' },
  { icon: PackageCheck, image: '/images/apparel-shipping.webp' },
];

export function ApparelTrade({ locale }: Props) {
  const m = messages[locale].apparel;
  return <section id="apparel" tabIndex={-1} className="section apparel" aria-labelledby="apparel-title">
    <div className="wrap">
      <Reveal className="apparel-intro">
        <div>
          <p className="eyebrow">{m.label}</p>
          <h2 id="apparel-title">{m.title}</h2>
          <p className="apparel-description">{m.description}</p>
        </div>
        <a className="button button-gold" href="#contact">{m.cta}</a>
      </Reveal>
      <Reveal className="apparel-grid">
        {m.cards.map((card, index) => {
          const { icon: Icon, image } = apparelVisuals[index];
          return <article className="apparel-card" key={card.title}>
            <div className="photo apparel-photo">
              <Image src={image} alt={card.alt} fill sizes="(min-width: 1500px) 660px, (min-width: 720px) 45vw, 90vw" />
            </div>
            <div className="apparel-card-copy">
              <Icon size={24} aria-hidden="true" />
              <div><h3>{card.title}</h3><p>{card.description}</p></div>
            </div>
          </article>;
        })}
      </Reveal>
    </div>
  </section>;
}

export function CorporateFacts({ locale }: Props) {
  const facts = messages[locale].facts;
  const icons = [CircleDollarSign, Network, MapPin, Scale];
  return <div className="facts"><Reveal as="dl" className="wrap facts-grid">
    {facts.map(([label, value], index) => {
      const Icon = icons[index];
      return <div className="fact" key={label}><dt><Icon aria-hidden="true" size={23} />{label}</dt><dd>
        {index === 0 ? <><CountUp locale={locale} value={company.capital} compact /> {value}</> : index === 1 ? <CountUp locale={locale} value={businessVisuals.length} /> : value}
      </dd></div>;
    })}
  </Reveal></div>;
}

export function About({ locale }: Props) {
  const m = messages[locale].about;
  return <section id="about" tabIndex={-1} className="section wrap" aria-labelledby="about-title">
    <Reveal className="about-grid">
      <div className="about-copy">
        <h2 id="about-title">{m.title}</h2>
        <p className="section-lead">{m.lead}</p>
        <p>{m.description}</p>
      </div>
      <div className="about-photo photo"><Image src="/images/boardroom-team-3d.webp" alt={m.alt} fill sizes="(min-width: 1500px) 710px, (min-width: 900px) 47vw, 90vw" /></div>
    </Reveal>
    <Reveal className="vision-grid">
      {m.principles.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
    </Reveal>
  </section>;
}

export function Business({ locale }: Props) {
  const m = messages[locale];
  return <section id="business" tabIndex={-1} className="section section-ivory" aria-labelledby="business-title">
    <div className="wrap">
      <Reveal className="section-heading"><h2 id="business-title">{m.servicesTitle}</h2><p className="section-lead">{m.servicesLead}</p></Reveal>
      <Reveal className="service-grid">
        {m.services.map((service, index) => {
          const { icon: Icon, image } = businessVisuals[index];
          return <article className="service-card" id={'service-' + index} key={service.title}>
            <div className="service-photo photo"><Image src={image} alt={service.alt} fill sizes="(min-width: 1500px) 432px, (min-width: 900px) 30vw, 90vw" /></div>
            <div className="service-content"><div className="service-heading"><Icon size={22} aria-hidden="true" /><h3>{service.title}</h3></div><ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul></div>
          </article>;
        })}
      </Reveal>
    </div>
  </section>;
}

export function Capabilities({ locale }: Props) {
  const m = messages[locale];
  return <section className="section wrap" id="capabilities" tabIndex={-1} aria-labelledby="capabilities-title">
    <Reveal className="section-heading"><h2 id="capabilities-title">{m.capabilitiesTitle}</h2><p className="section-lead">{m.capabilitiesLead}</p></Reveal>
    <Reveal className="capability-grid">
      {m.capabilities.map(([title, description], index) => {
        const Icon = capabilityIcons[index];
        return <article className="capability-card" key={title}><Icon size={25} aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>;
      })}
    </Reveal>
  </section>;
}

export function GlobalBusiness({ locale }: Props) {
  const m = messages[locale].global;
  return <section className="global section" aria-labelledby="global-title">
    <Image className="global-photo" src="/images/port-background.webp" alt="" fill sizes="(min-width: 960px) 960px, 100vw" />
    <Reveal className="wrap global-grid">
      <div><h2 id="global-title">{m.title}</h2><p>{m.text}</p></div>
      <Image src="/images/world-map.svg" alt="" width={680} height={340} />
    </Reveal>
  </section>;
}

export function Principles({ locale }: Props) {
  const m = messages[locale].why;
  return <section className="section wrap" aria-labelledby="principles-title">
    <Reveal className="section-heading"><h2 id="principles-title">{m.title}</h2></Reveal>
    <Reveal className="principles-grid">{m.items.map((item, index) => {
      const Icon = principleIcons[index];
      return <article key={item}><Icon size={24} aria-hidden="true" /><h3>{item}</h3></article>;
    })}</Reveal>
  </section>;
}

export function Contact({ locale }: Props) {
  const m = messages[locale].contact;
  const primary = contactMethods.find(method => method.key === 'phone');
  return <section className="section contact-band" id="contact" tabIndex={-1} aria-labelledby="contact-title">
    <Reveal className="wrap contact-grid">
      <div><p className="eyebrow">{m.label}</p><h2 id="contact-title">{m.title}</h2>
        {primary && <a className="button button-gold contact-action" href={primary.href}>
          <Phone size={18} aria-hidden="true" />{locale === 'ar' ? 'اتصل بنا' : 'Call us'}
        </a>}
      </div>
      <address className="contact-details">
        <strong>{company.name[locale]}</strong>
        <p><MapPin size={20} aria-hidden="true" /><bdi>{company.address[locale]}</bdi></p>
        {contactMethods.map(method => {
          const Icon = contactIcons[method.key];
          return <p key={method.href}><Icon size={20} aria-hidden="true" /><a href={method.href}>{m[method.key]} <bdi dir="ltr">{method.value}</bdi></a></p>;
        })}
      </address>
    </Reveal>
  </section>;
}

export function CorporatePage({ locale }: Props) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name[locale],
    alternateName: company.name[locale === 'ar' ? 'en' : 'ar'],
    url: siteUrl ? new URL(paths[locale], siteUrl).href : undefined,
    logo: siteUrl ? new URL('/logo/official.png', siteUrl).href : undefined,
    address: { '@type': 'PostalAddress', streetAddress: company.address[locale], addressLocality: locale === 'ar' ? 'بغداد' : 'Baghdad', addressCountry: 'IQ' },
    email: contactMethods.find(method => method.key === 'email')?.value,
    telephone: contactMethods.filter(method => method.key === 'phone').map(method => method.href.slice('tel:'.length)),
  };

  return <>
    <Header locale={locale} />
    <main id="main" className="corporate-home" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
      <HomeIntro label={locale === 'ar' ? 'الفيديو الافتتاحي' : 'Opening video'}
        continueLabel={locale === 'ar' ? 'استكشف الموقع' : 'Explore the site'} />
      <Hero locale={locale} />
      <CorporateFacts locale={locale} />
      <About locale={locale} />
      <Business locale={locale} />
      <Capabilities locale={locale} />
      <GlobalBusiness locale={locale} />
      <Principles locale={locale} />
      <ApparelTrade locale={locale} />
      <GallerySection locale={locale} preview />
      <VideoShowcase locale={locale} />
      <Contact locale={locale} />
    </main>
    <Footer locale={locale} />
  </>;
}
