import { site } from '@/config/site';
import { activePlans, screenOptions } from '@/lib/plans';

export const slugOf = (path) => (path === '/' ? 'start' : path.replace(/^\/|\/$/g, '').replace(/\//g, '-'));

export function buildMetadata({ path, title, description, noindex }) {
  const url = site.url + path;
  const og = `${site.url}/og/gv-${slugOf(path)}.png`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: 'website', siteName: site.name, title, description, url, locale: 'de_DE',
      images: [{ url: og, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [og] },
  };
}

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

export const organization = () => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: site.name,
  alternateName: site.alternateNames,
  url: site.url + '/',
  logo: `${site.url}/logo-512.png`,
  email: site.email,
  description: 'IPTV Germany VIP bietet IPTV-Abos mit deutschen Sendern, Einrichtungsanleitungen für Fire TV Stick, Smart TV und Android Box sowie Hilfe auf Deutsch per WhatsApp.',
  areaServed: ['DE', 'AT', 'CH'],
  availableLanguage: 'de',
});

export const website = () => ({
  '@type': 'WebSite', '@id': SITE_ID, url: site.url + '/', name: site.name, alternateName: site.alternateNames,
  publisher: { '@id': ORG_ID }, inLanguage: 'de-DE',
});

export const webpage = ({ path, title, description, updated }, type = 'WebPage') => ({
  '@type': type, '@id': `${site.url}${path}#webpage`, url: site.url + path, name: title, description,
  isPartOf: { '@id': SITE_ID }, inLanguage: 'de-DE', dateModified: updated || site.updated,
});

export const breadcrumb = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: site.url + c.href })),
});

// Product mit allen 9 sichtbaren Preisen (Tarif x Geräte), gleiche Werte wie in plans.js und im Seitentext.
export const product = () => ({
  '@type': 'Product',
  '@id': `${site.url}/iptv-abo-preise/#product`,
  name: 'IPTV-Abo von IPTV Germany VIP',
  description: 'IPTV-Abo mit 40.000+ Live-Sendern und 200.000+ Filmen und Serien, Laufzeit 3, 6 oder 12 Monate, für 1, 2 oder 3 Geräte.',
  brand: { '@type': 'Brand', name: site.name },
  image: `${site.url}/og/gv-iptv-abo-preise.png`,
  offers: activePlans.flatMap((p) =>
    screenOptions.map((n) => ({
      '@type': 'Offer',
      name: `${p.months} Monate, ${n} ${n === 1 ? 'Gerät' : 'Geräte'}`,
      price: p.prices[n].toFixed(2),
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url: `${site.url}/iptv-abo-preise/`,
      seller: { '@id': ORG_ID },
    })),
  ),
});

export const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.plain || i.a } })),
});

export const howTo = ({ name, description, steps, image }) => ({
  '@type': 'HowTo', name, description, image,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.plain || s.body })),
});

export const article = (item, path, image, type = 'Article') => ({
  '@type': type,
  '@id': `${site.url}${path}#article`,
  headline: item.h1,
  description: item.description,
  datePublished: item.published,
  dateModified: item.updated,
  mainEntityOfPage: { '@id': `${site.url}${path}#webpage` },
  author: { '@type': 'Organization', name: 'Support-Team von IPTV Germany VIP', url: `${site.url}/ueber-uns/` },
  publisher: { '@id': ORG_ID },
  image: `${site.url}${image}`,
  inLanguage: 'de-DE',
});

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });
