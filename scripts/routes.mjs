/* Every public address on the site except the blog articles, which live in the
   database. Read by the sitemap (generate-sitemap.mjs) and by the build that
   writes each page's HTML (prerender.mjs).

   A new page goes in App.jsx and here. Left out of this list, it has no HTML of
   its own and the server answers its address with a 404. */
import { CITIES } from '../src/data/cities.js';
import { MOTOR_BRANDS } from '../src/data/motorBrands.js';

const product = (id, priority = '0.7') => ({ loc: `/product/${id}`, changefreq: 'monthly', priority });

export const PUBLIC_ROUTES = [
  { loc: '/', changefreq: 'monthly', priority: '1.0' },
  { loc: '/about', changefreq: 'yearly', priority: '0.6' },
  { loc: '/products', changefreq: 'monthly', priority: '0.9' },
  { loc: '/contact', changefreq: 'yearly', priority: '0.8' },
  { loc: '/locations', changefreq: 'monthly', priority: '0.9' },
  { loc: '/blog', changefreq: 'weekly', priority: '0.8' },
  { loc: '/gallery', changefreq: 'monthly', priority: '0.7' },
  { loc: '/our-teams', changefreq: 'yearly', priority: '0.5' },
  { loc: '/privacy-policy', changefreq: 'yearly', priority: '0.2' },
  { loc: '/terms', changefreq: 'yearly', priority: '0.2' },

  ...CITIES.map((c) => ({
    loc: `/locations/${c.slug}`,
    changefreq: 'monthly',
    priority: c.isHeadOffice ? '0.9' : '0.8',
  })),

  /* Product lines */
  ...['switchgears', 'electric-motors', 'frp-products', 'molded-gratings', 'cable-trays', 'gear-boxes']
    .map((id) => product(id, '0.8')),
  /* One landing page per motor brand */
  ...MOTOR_BRANDS.map((b) => product(b.id)),
  /* Single products and ranges */
  ...[
    'siemens-switchgear', 'distribution', 'control', 'mcb', 'sinova',
    'meniscus-top', 'grit-top', 'chequered-plate',
    'ladder-tray', 'perforated-tray',
    'robus-gearbox', 'qubo-gearbox',
  ].map((id) => product(id, '0.6')),
];
