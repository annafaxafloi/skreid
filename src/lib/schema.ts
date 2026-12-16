/**
 * Structured data (schema.org JSON-LD) for search engines and AI tools.
 * Everything is generated from src/data/site.json and src/data/menu.json,
 * so it stays correct when you edit those files.
 */
import site from '../data/site.json';
import menu from '../data/menu.json';

export const SITE_URL = 'https://skreid.is';
const RESTAURANT_ID = `${SITE_URL}/#restaurant`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const MENU_ID = `${SITE_URL}/menu/#menu`;

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function restaurant() {
  return {
    '@type': 'Restaurant',
    '@id': RESTAURANT_ID,
    name: site.name,
    alternateName: 'Skreid',
    description: site.descriptionEn,
    url: `${SITE_URL}/`,
    telephone: site.phone.replace(/\s/g, ''),
    email: site.email,
    image: [`${SITE_URL}/og-image.jpg`],
    logo: `${SITE_URL}/icon-512.png`,
    servesCuisine: ['Tapas', 'Basque', 'Spanish'],
    priceRange: '$$',
    currenciesAccepted: 'ISK',
    acceptsReservations: true,
    hasMenu: { '@id': MENU_ID },
    menu: `${SITE_URL}/menu/`,
    hasMap: site.links.maps,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      postalCode: site.address.postcode,
      addressLocality: site.address.city,
      addressCountry: 'IS',
    },
    openingHoursSpecification: site.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => dayNames[d]),
      opens: h.open,
      closes: h.close === '24:00' ? '23:59' : h.close,
    })),
    specialOpeningHoursSpecification: (site.specialDays as { date: string; closed?: boolean; open?: string; close?: string }[])
      .filter((d) => d.date >= new Date().toISOString().slice(0, 10))
      .map((d) => ({ '@type': 'OpeningHoursSpecification', validFrom: d.date, validThrough: d.date, opens: d.closed || !d.open ? '00:00' : d.open, closes: d.closed || !d.open ? '00:00' : (d.close === '24:00' ? '23:59' : d.close) })),
    potentialAction: {
      '@type': 'ReserveAction',
      target: { '@type': 'EntryPoint', urlTemplate: site.links.booking, inLanguage: 'is', actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'] },
      result: { '@type': 'FoodEstablishmentReservation', name: 'Borðapöntun / Table reservation' },
    },
    makesOffer: [
      {
        '@type': 'Offer',
        name: 'Gleðistund / Happy hour',
        description: `${site.happyHour.whenEn}: ${site.happyHour.schedule.map((r) => `${r.labelEn} ${r.from}-${r.to}`).join(', ')}. ${site.happyHour.textEn}`,
      },
      {
        '@type': 'Offer',
        name: `${site.chefsChoice.title} / Chef's choice`,
        description: site.chefsChoice.textEn,
        price: toNumber(site.chefsChoice.price),
        priceCurrency: 'ISK',
      },
      {
        '@type': 'Offer',
        name: 'Gjafabréf / Gift card',
        url: site.links.giftcard,
      },
    ],
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Private room for 4-8 guests', value: true },
      { '@type': 'LocationFeatureSpecification', name: "Chef's table (The Kitchen Bar)", value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Bar seating', value: true },
    ],
    sameAs: [site.links.instagram, site.links.facebook],
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: site.name,
    inLanguage: ['is', 'en'],
    publisher: { '@id': RESTAURANT_ID },
  };
}

/** "3.500" -> 3500, "1.900 / 8.490" -> 1900 */
function toNumber(price: string): number | undefined {
  const first = price.split('/')[0].replace(/[^\d]/g, '');
  return first ? Number(first) : undefined;
}

function offers(price: string) {
  if (!price) return undefined;
  const parts = price.split('/').map((p) => p.trim()).filter(Boolean);
  if (parts.length === 2) {
    return [
      { '@type': 'Offer', name: 'Glas / Glass', price: toNumber(parts[0]), priceCurrency: 'ISK' },
      { '@type': 'Offer', name: 'Flaska / Bottle', price: toNumber(parts[1]), priceCurrency: 'ISK' },
    ];
  }
  return { '@type': 'Offer', price: toNumber(parts[0]), priceCurrency: 'ISK' };
}

function diet(name: string) {
  if (/\(v\)/.test(name)) return ['https://schema.org/VeganDiet', 'https://schema.org/VegetarianDiet'];
  if (/\(veg\)/.test(name)) return 'https://schema.org/VegetarianDiet';
  return undefined;
}

type Section = { title: string; titleEn: string; items: { name: string; en: string; price: string }[] };

function section(s: Section) {
  return {
    '@type': 'MenuSection',
    name: s.title === s.titleEn ? s.title : `${s.title} / ${s.titleEn}`,
    hasMenuItem: s.items.map((it) => ({
      '@type': 'MenuItem',
      name: it.name.replace(/\s*\*$/, ''),
      description: it.en || undefined,
      offers: offers(it.price),
      suitableForDiet: diet(it.name),
    })),
  };
}

export function menuSchema() {
  return {
    '@type': 'Menu',
    '@id': MENU_ID,
    name: 'Matseðill Skreiðar / Skreið menu',
    url: `${SITE_URL}/menu/`,
    inLanguage: ['is', 'en'],
    description: `${menu.intro} ${menu.introEn}`,
    hasMenuSection: [
      { '@type': 'MenuSection', name: 'Matur / Food', hasMenuSection: menu.food.map(section) },
      { '@type': 'MenuSection', name: 'Drykkir / Drinks', hasMenuSection: menu.drinks.map(section) },
      { '@type': 'MenuSection', name: 'Vín / Wine', description: menu.wineNote, hasMenuSection: menu.wine.map(section) },
    ],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
  };
}

/** Wraps nodes in one @graph and drops undefined values. */
export function graph(nodes: object[]) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }, (_k, v) => (v === undefined ? undefined : v));
}
