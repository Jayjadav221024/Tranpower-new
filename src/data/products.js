import {
  Box, CircuitBoard, Cog, Factory, Flame, Gauge, Power, ShieldCheck, Sun,
  TrendingUp, Waves, Zap, ZapOff,
} from 'lucide-react';

/* Hero carousel catalogue — drives the rotating product showcase.
   Array order is the display order, and matches the Products menu in
   SiteHeader: Switchgears, Motors, FRP Products (gratings and cable trays
   together, one slide), then Gear Box.

   `slot` is NOT the position. It is the number in the CMS key
   (`heroImage_<slot>`) that an admin's replacement image is saved under, so it
   has to stay with its product when the slides are reordered — otherwise a
   picture uploaded for the gratings would turn up on whichever slide took its
   place. A new slide takes the next unused number.

   `prefix` is the plain-coloured word printed ahead of the orange title, for
   the one title that is incomplete without it.

   `framed: true` shows the bundled image as what it is — a photograph on its
   own backdrop — in a rounded card. Every slide here is framed. Without the
   flag the hero runs an SVG filter over the picture to knock black out so the
   product "floats" on the page; on these photographs, whose backdrops are
   dark grey rather than true black, that left a blotchy, pixelated smudge
   around each product. The filter is still what a CMS-uploaded replacement
   gets (see isFramed in HeroCarousel.jsx), so upload those on pure black or
   as a transparent PNG.

   A pill's `icon` is a lucide-react component, not a character. Emoji are
   drawn by the visitor's operating system, so they came out in full colour
   and in a different style on every device, on a site that is otherwise
   line-drawn in the brand orange. */
export const HERO_PRODUCTS = [
  {
    slot: 3,
    rfq: 'switchgears',            // RFQ_PRODUCTS value the hero quote button selects
    badge: 'Authorised Siemens partner for 50 years',
    prefix: 'SIEMENS',
    accent: 'SWITCHGEAR',
    rest: '& MCCs',
    desc: 'Siemens air circuit breakers, MCCBs, motor control centers and power distribution panels, supplied by a Siemens partner of 50 years.',
    pills: [
      { icon: ShieldCheck, text: 'Reliable Circuit Protection' },
      { icon: CircuitBoard, text: 'Motor Control Centers (MCC)' },
      { icon: Power, text: 'ACB & MCCB Full Range' },
    ],
    /* Siemens 3WL/3WT air circuit breakers. The old switchgears_product.webp
       showed ABB, Eaton and Schneider gear under a "Siemens" headline. */
    image: '/assets/images/switchgear_siemens_hero.webp',
    framed: true,
    imgAlt: 'Transpower Siemens Switchgear',
    model: 'ACB / MCCB Panel Series',
    /* Without a label of its own the bar under the hero falls back to "Resin
       Matrix" — right for the FRP slides it was written for, and nonsense
       beside a switchgear panel or a gearbox. */
    resinLabel: 'Standard',
    resin: 'IEC Standards Compliant',
  },
  {
    slot: 4,
    rfq: 'electric-motors',            // RFQ_PRODUCTS value the hero quote button selects
    badge: 'Innomotics · CG Power · ABB · Crompton · Hindustan',
    accent: 'ELECTRIC',
    rest: 'MOTORS',
    desc: 'Three-phase induction and energy-efficient motors supplied as an authorised channel partner for Innomotics (Siemens is now Innomotics), CG Power and Industrial Solutions Limited (Crompton Greaves), ABB, Rotomotive and Hindustan.',
    pills: [
      { icon: Zap, text: 'Three-Phase Induction Motors' },
      { icon: Gauge, text: 'IE2 / IE3 / IE4 Efficiency Classes' },
      { icon: Factory, text: 'High-Performance Industrial Frames' },
    ],
    /* The only motor cut-out on file (motor_siemens_3d.png) is 300px and went
       soft at hero size. This is the photo half of the "Trusted by industry"
       blog banner, cropped to the stage's 4:3. */
    image: '/assets/images/motor_hero_photo.webp',
    framed: true,
    imgAlt: 'Transpower Industrial Electric Motors',
    model: 'Three-Phase Induction Motors',
    resinLabel: 'Efficiency Class',
    resin: 'IE2 / IE3 / IE4',
  },
  {
    slot: 0,
    rfq: 'frp-products',            // RFQ_PRODUCTS value the hero quote button selects
    badge: 'Manufactured at Makarpura GIDC, Vadodara',
    prefix: 'FRP',
    accent: 'GRATINGS',
    rest: '& CABLE TRAYS',
    desc: 'Molded FRP gratings and FRP cable trays in one composite range — corrosion-proof, non-conductive and fire retardant, for walkways, platforms and cable routing in chemical, marine and power plants.',
    pills: [
      { icon: ZapOff, text: 'Non-Conductive / Electrically Insulating' },
      { icon: ShieldCheck, text: 'Gratings: Meniscus, Grit & Chequered Top' },
      { icon: Waves, text: 'Ladder & Perforated Cable Trays' },
    ],
    image: '/assets/images/hero_frp_grating.webp',
    framed: true,
    imgAlt: 'Transpower FRP Molded Gratings & Cable Trays',
    model: 'Molded 38x38mm Mesh',
    resin: 'Fiberglass Reinforced Plastic',
  },
  {
    slot: 2,
    rfq: 'gearboxes',            // RFQ_PRODUCTS value the hero quote button selects
    badge: 'Rotomotive helical & worm gearboxes',
    accent: 'INDUSTRIAL',
    rest: 'GEAR BOXES',
    desc: 'High-torque helical, bevel, and planetary gearmotors engineered for continuous heavy-duty drives, conveyors, and agitator systems.',
    pills: [
      { icon: Cog, text: 'Helical & Bevel-Helical Drives' },
      { icon: TrendingUp, text: 'Optimised Power Transmission' },
      { icon: Box, text: 'Cast Iron / Alloy Housing' },
    ],
    image: '/assets/images/gearboxes_product.webp',
    framed: true,
    imgAlt: 'Transpower Industrial Gear Boxes',
    model: 'Helical Gearmotor Series',
    resinLabel: 'Lubrication',
    resin: 'Industrial Lubricated',
  },
];

/* Product catalogue grid.
   Array order is the display order, and matches the hero carousel and the
   Products menu: Switchgears, Motors, FRP Products, Gear Box. FRP gratings
   and cable trays are one card, "FRP Products" (/product/frp-products); their
   own pages, /product/molded-gratings and /product/cable-trays, still exist.
   PRODUCT_FILTERS below follows the same sequence. */
export const PRODUCT_CARDS = [
  {
    id: 'switchgears',
    category: 'switchgears',
    badge: 'Power Systems',
    /* Unbranded: the old switchgears_product.webp carried ABB, Eaton and
       Schneider marks; this one has the maker's labels painted out. The
       wide cut has the studio background extended left and right so the
       whole set of breakers fits the card's landscape frame uncropped. */
    image: '/assets/images/switchgear_card_wide.webp',
    imgAlt: 'Industrial air circuit breakers and switchgear',
    title: 'Switchgear',
    desc: 'Industrial circuit breakers, motor control centers (MCC), contactors, and power distribution switchgears for plant electrical safety.',
    specs: [
      'Air Circuit Breakers (ACB) & MCCB range',
      'Motor Control & Power Distribution Panels',
      'Standard industrial safety configurations',
    ],
    cta: 'Get Switchgear Specs',
  },
  {
    id: 'electric-motors',
    category: 'motors',
    badge: 'Authorized Dealer',
    image: '/assets/images/motor_hero_photo.webp',
    imgAlt: 'Transpower Industrial Electric Motors',
    title: 'Electric Motors',
    desc: 'Three-phase induction and energy-efficient motors supplied as an authorised channel partner for Innomotics (Siemens Motor), CG Power, ABB, Crompton and Hindustan.',
    specs: [
      'Three-phase induction motors',
      'Standard enclosure options',
      'High-performance industrial frames',
    ],
    cta: 'Get Motor Ratings',
  },
  {
    id: 'frp-products',
    category: 'frp',
    badge: 'Composites',
    image: '/assets/images/hero_frp_grating.webp',
    imgAlt: 'Transpower FRP gratings and cable trays',
    title: 'FRP Products',
    desc: 'Molded FRP gratings and FRP cable trays — corrosion-proof, non-conductive fiberglass for walkways, trench covers, platforms and cable routing.',
    specs: [
      'Gratings: meniscus, grit & chequered top',
      'Ladder & perforated cable trays',
      'Corrosion proof, non-conductive, fire retardant',
    ],
    cta: 'Get FRP Specs',
  },
  {
    id: 'gear-boxes',
    category: 'gearboxes',
    badge: 'New Line',
    image: '/assets/images/gearboxes_product.webp',
    imgAlt: 'Transpower Industrial Gear Boxes and Motors',
    title: 'Industrial Gear Boxes',
    desc: 'High-torque helical, bevel, worm, and planetary gearmotors designed for continuous heavy duty industrial drives and conveyors.',
    specs: [
      'Helical & Bevel-Helical Gear Drives',
      'High-performance power transmission',
      'Rugged cast iron / alloy housing options',
    ],
    cta: 'Get Gearbox Catalog',
  },
];

export const PRODUCT_FILTERS = [
  { key: 'all', label: 'All Products' },
  { key: 'switchgears', label: 'Switchgear' },
  { key: 'motors', label: 'Motors' },
  { key: 'frp', label: 'FRP Products' },
  { key: 'gearboxes', label: 'Gear Boxes' },
];

/* FRP vs steel comparison matrix. */
export const COMPARISON_ROWS = [
  {
    feature: 'Corrosion Resistance',
    frp: { text: 'Excellent – Chemically Inert to Acids, Alkalis & Solvents', tone: 'good' },
    galv: { text: 'Rusts over time', tone: 'bad' },
    ss: { text: 'Good — resists most media', tone: 'good' },
  },
  {
    feature: 'Electrical Insulation',
    frp: { text: 'Non-Conductive / Electrically Insulating', tone: 'good' },
    galv: { text: 'Highly Conductive', tone: 'bad' },
    ss: { text: 'Highly Conductive', tone: 'bad' },
  },
  {
    feature: 'Weight Efficiency',
    frp: { text: 'High Strength-to-Weight Ratio – Lighter than Steel', tone: 'good' },
    galv: { text: 'Very Heavy', tone: 'bad' },
    ss: { text: 'Very Heavy', tone: 'bad' },
  },
  {
    feature: 'Maintenance Requirement',
    frp: { text: 'Low Maintenance – No Painting or Coating Required', tone: 'good' },
    galv: { text: 'Regular Painting / Galvanizing', tone: 'bad' },
    ss: { text: 'Low — no coating required', tone: 'good' },
  },
  {
    feature: 'Slip Resistance',
    frp: { text: 'Excellent – Meniscus & Grit top options', tone: 'good' },
    galv: { text: 'Poor – Slippery when wet', tone: 'bad' },
    ss: { text: 'Moderate — requires serrated or chequered finish', tone: 'neutral' },
  },
  {
    feature: 'Installation Cost & Labour',
    frp: { text: 'Low – Lightweight, easy to cut on site', tone: 'good' },
    galv: { text: 'High – Heavy, requires welding & hot work', tone: 'bad' },
    ss: { text: 'High – Heavy, requires specialized welding', tone: 'bad' },
  },
  {
    feature: 'Impact Resistance',
    frp: { text: 'High – Elastic recovery prevents permanent deformation', tone: 'good' },
    galv: { text: 'Moderate – Dents permanently under impact', tone: 'neutral' },
    ss: { text: 'Moderate – Dents permanently under impact', tone: 'neutral' },
  },
  {
    feature: 'Service Life in Wet / Wastewater',
    frp: { text: 'Excellent – Will not rot or rust in wet conditions', tone: 'good' },
    galv: { text: 'Poor – Rapid coating deterioration', tone: 'bad' },
    ss: { text: 'Good, but subject to crevice corrosion', tone: 'neutral' },
  },
  {
    feature: 'Lifecycle Cost',
    frp: { text: 'Low total cost of ownership', tone: 'good' },
    galv: { text: 'Low upfront, high recoating cost', tone: 'bad' },
    ss: { text: 'Very high upfront cost', tone: 'bad' },
  },
];

/* Industrial application cards. */
export const APPLICATIONS = [
  {
    image: '/assets/images/industrial_walkway.webp',
    imgAlt: 'Chemical Processing Plant FRP Walkways',
    title: 'Chemical & Acid Plants',
    desc: 'Walkway platforms impervious to acid fumes and chemical spills.',
  },
  {
    image: '/assets/images/switchgear_card.webp',
    imgAlt: 'Power Sub-Stations Switchgears & Cable Trays',
    title: 'Power Sub-Stations',
    desc: 'Dielectric cable trays & switchgears eliminating ground fault risks.',
  },
  {
    image: '/assets/images/hero_frp_grating.webp',
    imgAlt: 'Water Treatment Plant Walkways',
    title: 'Water & Sewage Treatment',
    desc: 'Long-life deck gratings in high moisture zones.',
  },
  {
    image: '/assets/images/gearboxes_product.webp',
    imgAlt: 'Industrial Manufacturing Plants',
    title: 'Heavy Manufacturing & Mining',
    desc: 'Heavy duty gear drives & conveyor systems under continuous loads.',
  },
];

export const CERTIFICATIONS = [];

/* "Product Interest" in the quote form and the contact form. Same sequence as
   PRODUCT_CARDS above; the first entry is what both forms start on. Only the
   order changed — the values are what saved inquiries and the prefillRFQ event
   already use. */
export const RFQ_PRODUCTS = [
  { value: 'switchgears', label: 'Switchgear' },
  { value: 'electric-motors', label: 'Electric Motors' },
  { value: 'frp-products', label: 'FRP Products (Gratings & Cable Trays)' },
  { value: 'gearboxes', label: 'Industrial Gear Boxes' },
];

/* Which RFQ_PRODUCTS value a page starts the quote form on, from its URL.
   /product/<id> pages map by id; anything else (home, /products, a city page)
   starts on the first option. Motor brand pages are all "electric-motors". */
const RFQ_BY_PRODUCT_ID = {
  'electric-motors': 'electric-motors',
  'switchgears': 'switchgears', 'siemens-switchgear': 'switchgears', distribution: 'switchgears', control: 'switchgears', mcb: 'switchgears', sinova: 'switchgears',
  'gear-boxes': 'gearboxes', 'robus-gearbox': 'gearboxes', 'qubo-gearbox': 'gearboxes',
  'frp-products': 'frp-products',
  'molded-gratings': 'frp-products', 'meniscus-top': 'frp-products', 'grit-top': 'frp-products', 'chequered-plate': 'frp-products',
  'cable-trays': 'frp-products', 'ladder-tray': 'frp-products', 'perforated-tray': 'frp-products',
};

export function rfqProductForPath(pathname = '') {
  const match = pathname.match(/^\/product\/([^/?#]+)/);
  if (!match) return RFQ_PRODUCTS[0].value;
  const id = decodeURIComponent(match[1]);
  if (RFQ_BY_PRODUCT_ID[id]) return RFQ_BY_PRODUCT_ID[id];
  if (id.endsWith('-motor')) return 'electric-motors';
  return RFQ_PRODUCTS[0].value;
}
