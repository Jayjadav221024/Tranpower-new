import { UNIVERSAL_EMAIL } from './company';

/* The questions on the home page. Each answer is written to stand on its own,
   because a search engine or an AI assistant may quote it without the page
   around it. Keep them to facts the company can back up, and in step with the
   product pages (mesh sizes, heights, brands). */
export const HOME_FAQS = [
  {
    q: 'What does Transpower Technologies supply?',
    a: 'Transpower Technologies, based in Makarpura GIDC, Vadodara, supplies molded FRP gratings, FRP cable trays, industrial gear boxes, electric motors and power switchgear.',
    link: { to: '/products', label: 'See all products' },
  },
  {
    q: 'What are FRP gratings used for?',
    a: 'Molded FRP gratings are used for chemical plant walkways, trench covers and platform flooring. They are also used in water and sewage treatment plants, where moisture is high.',
    link: { to: '/product/molded-gratings', label: 'FRP gratings' },
  },
  {
    q: 'What sizes of molded FRP grating are available?',
    a: 'The standard mesh is 38 x 38 mm, in heights of 25 mm, 30 mm and 38 mm. A quartz grit top is available for anti-slip grip.',
    link: { to: '/product/molded-gratings#sizes', label: 'Grating sizes' },
  },
  {
    q: 'Why choose FRP instead of steel?',
    a: 'FRP does not conduct electricity, is lighter than steel, resists corrosion and needs no painting. It can be cut on site without welding.',
  },
  {
    q: 'Which types of FRP cable tray are available?',
    a: 'Ladder, perforated and trough types, made from non-conductive, UV-resistant fiberglass.',
    link: { to: '/product/cable-trays', label: 'FRP cable trays' },
  },
  {
    q: 'Which brands does Transpower work with?',
    a: 'Transpower is an authorised channel partner for motor, drive and switchgear makers including Siemens, Innomotics, CG Power (Crompton Greaves), ABB, Hindustan and Rotomotive.',
    link: { to: '/product/electric-motors', label: 'Motor brands' },
  },
  {
    q: 'How do I get a quote?',
    a: `Use the quote form on this page, call +91 98255 07527 or email ${UNIVERSAL_EMAIL}.`,
    link: { to: '/#quote', label: 'Request a quote' },
  },
];
