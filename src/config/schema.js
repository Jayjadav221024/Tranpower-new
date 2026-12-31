import {
  SITE_ORIGIN, SITE_NAME, HEAD_OFFICE, MAP_LOCATION, MAP_URL, OPENING_HOURS, absoluteUrl,
} from './site';
import { CITIES } from '../data/cities';

/* The company as search engines and AI assistants should read it: one business,
   one address. Every page that describes it points at the same @id, so the
   details cannot differ from page to page. */
export const BUSINESS_ID = `${SITE_ORIGIN}/#business`;

export const businessSchema = () => ({
  '@type': 'LocalBusiness',
  '@id': BUSINESS_ID,
  name: SITE_NAME,
  url: absoluteUrl('/'),
  logo: `${SITE_ORIGIN}/favicon.png`,
  image: `${SITE_ORIGIN}/assets/images/hero_frp_grating.webp`,
  telephone: HEAD_OFFICE.phone,
  email: HEAD_OFFICE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: HEAD_OFFICE.street,
    addressLocality: HEAD_OFFICE.city,
    addressRegion: HEAD_OFFICE.region,
    postalCode: HEAD_OFFICE.postalCode,
    addressCountry: HEAD_OFFICE.country,
  },
  geo: { '@type': 'GeoCoordinates', ...MAP_LOCATION },
  hasMap: MAP_URL,
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: OPENING_HOURS.days,
    opens: OPENING_HOURS.opens,
    closes: OPENING_HOURS.closes,
  }],
  areaServed: CITIES.map((c) => ({ '@type': 'City', name: c.name })),
  sameAs: [
    'https://www.facebook.com/TranspowerTech',
    'https://www.instagram.com/transpower.technologies/',
    'https://www.linkedin.com/company/transpowertech/',
    'https://x.com/Transpower_Tech',
    'https://www.youtube.com/@TranspowerTechnologies',
  ],
});

export const localBusinessLd = () => ({ '@context': 'https://schema.org', ...businessSchema() });

export const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Transpower Technologies',
  url: absoluteUrl('/'),
  publisher: { '@id': BUSINESS_ID },
});
