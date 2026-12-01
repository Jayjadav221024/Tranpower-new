/* ==========================================================================
   City / service-area catalogue — drives the /locations SEO landing pages.

   Every product is manufactured at, and supplied from, the Makarpura (Vadodara)
   facility, so `products` below is the full range for every city. `focus` marks
   the lines that matter most to that city's dominant industry — it only changes
   the ordering and the on-page copy emphasis, never availability.

   NOTE FOR CONTENT REVIEW: `industries` and `areas` describe each city's
   well-known industrial estates. `distanceKm` is approximate road distance from
   the Vadodara plant. No delivery-time or on-site-stock promises are made
   anywhere in this file — add them only once commercially confirmed.
   ========================================================================== */

/* Product ids map to PRODUCT_CARDS in ./products.js and to /product/:id routes. */
export const ALL_PRODUCT_IDS = [
  'switchgears',
  'electric-motors',
  'molded-gratings',
  'cable-trays',
  'gear-boxes',
  'pultruded-profiles',
];

export const CITIES = [
  {
    slug: 'vadodara',
    name: 'Vadodara',
    aka: 'Baroda',
    district: 'Vadodara',
    distanceKm: 0,
    isHeadOffice: true,
    lead: 'Vadodara is our home: the head office and the Makarpura GIDC facility where our FRP gratings and cable trays are made, and the base from which Siemens switchgear, branded motors and gearboxes ship across Gujarat.',
    industries: [
      'Petrochemical & refinery complexes',
      'Power generation and transmission utilities',
      'Engineering and heavy fabrication units',
      'Pharmaceutical and specialty chemical plants',
    ],
    areas: ['Makarpura GIDC', 'Nandesari GIDC', 'Por-Ramangamdi', 'Savli GIDC', 'Halol', 'Waghodia'],
    focus: ['molded-gratings', 'cable-trays', 'switchgears'],
  },
  {
    slug: 'ahmedabad',
    name: 'Ahmedabad',
    district: 'Ahmedabad',
    distanceKm: 110,
    lead: 'Ahmedabad’s pharmaceutical, textile-processing and engineering clusters run on motors, MCC panels and gear drives — and on corrosion-prone plant floors where FRP replaces galvanised steel.',
    industries: [
      'Pharmaceutical and API manufacturing',
      'Textile processing and dyeing houses',
      'Engineering and machine-tool units',
      'Municipal water and sewage treatment',
    ],
    areas: ['Naroda GIDC', 'Odhav GIDC', 'Vatva GIDC', 'Changodar', 'Sanand', 'Narol'],
    focus: ['electric-motors', 'molded-gratings', 'gear-boxes', 'switchgears'],
  },
  {
    slug: 'anand',
    name: 'Anand',
    district: 'Anand',
    distanceKm: 40,
    lead: 'Anand’s dairy processing and agro-industrial plants need reliable motors and switchgear for pumps and chillers, drives that survive constant moisture, and hygienic, wash-down-resistant flooring.',
    industries: [
      'Dairy and food processing',
      'Agro-chemical and fertiliser units',
      'Cold storage and material handling',
      'Effluent treatment plants',
    ],
    areas: ['Vitthal Udyognagar', 'Vallabh Vidyanagar GIDC', 'Karamsad', 'Borsad', 'Petlad'],
    focus: ['electric-motors', 'molded-gratings', 'gear-boxes', 'pultruded-profiles'],
  },
  {
    slug: 'ankleshwar',
    name: 'Ankleshwar',
    district: 'Bharuch',
    distanceKm: 75,
    lead: 'Ankleshwar GIDC is one of Asia’s largest chemical estates. Its plants run on flameproof-area motors, MCCs and gearboxes, and its acid fumes are why FRP gratings replace mild-steel walkways here.',
    industries: [
      'Bulk drug and specialty chemical plants',
      'Dyes, pigments and intermediates',
      'Common effluent treatment plants (CETP)',
      'Agro-chemical formulation units',
    ],
    areas: ['Ankleshwar GIDC', 'Panoli GIDC', 'Jhagadia GIDC', 'Valia'],
    focus: ['molded-gratings', 'cable-trays', 'pultruded-profiles'],
  },
  {
    slug: 'bharuch',
    name: 'Bharuch',
    district: 'Bharuch',
    distanceKm: 70,
    lead: 'The Bharuch petrochemical belt runs large motor loads and LV distribution through corrosive atmospheres — Siemens switchgear and motors for the power side, dielectric FRP cable trays for the routing.',
    industries: [
      'Petrochemical and fertiliser complexes',
      'Power distribution and substations',
      'Fibre, polymer and resin manufacturing',
      'Port and jetty infrastructure',
    ],
    areas: ['Dahej SEZ', 'Vilayat GIDC', 'Vagra', 'Amod', 'Zadeshwar'],
    focus: ['cable-trays', 'switchgears', 'molded-gratings'],
  },
  {
    slug: 'surat',
    name: 'Surat',
    district: 'Surat',
    distanceKm: 150,
    lead: 'Surat’s textile processing, dyeing and diamond units run continuous-duty motors and gear drives on wet floors, with switchgear and MCCs keeping long production shifts running.',
    industries: [
      'Textile processing, dyeing and printing',
      'Diamond and gems processing',
      'Chemical and intermediates manufacturing',
      'Hazira industrial and port zone',
    ],
    areas: ['Hazira', 'Sachin GIDC', 'Pandesara GIDC', 'Katargam', 'Palsana', 'Kim'],
    focus: ['electric-motors', 'gear-boxes', 'molded-gratings', 'switchgears'],
  },
  {
    slug: 'rajkot',
    name: 'Rajkot',
    district: 'Rajkot',
    distanceKm: 300,
    lead: 'Rajkot’s casting, forging and machine-tool cluster is one of Gujarat’s densest engineering markets, with heavy demand for motors, high-torque drives and control panels.',
    industries: [
      'Casting, forging and foundry units',
      'Machine tools and auto components',
      'Submersible pump and motor manufacturing',
      'Bearing and engineering workshops',
    ],
    areas: ['Aji GIDC', 'Bhaktinagar GIDC', 'Shapar-Veraval', 'Metoda GIDC', 'Gondal Road'],
    focus: ['electric-motors', 'gear-boxes', 'switchgears', 'cable-trays'],
  },
  {
    slug: 'godhra',
    name: 'Godhra',
    district: 'Panchmahal',
    distanceKm: 75,
    lead: 'Godhra and the Panchmahal belt combine ceramics, quarrying and agro-processing — dusty, abrasive duty for motors, gearboxes and switchgear, where zero-maintenance FRP also pays back fast.',
    industries: [
      'Ceramics and refractory units',
      'Stone quarrying and mineral processing',
      'Agro-processing and grain handling',
      'Rural power distribution networks',
    ],
    areas: ['Godhra GIDC', 'Halol GIDC', 'Kalol (Panchmahal)', 'Shehera', 'Lunawada Road'],
    focus: ['gear-boxes', 'molded-gratings', 'switchgears'],
  },
  {
    slug: 'navsari',
    name: 'Navsari',
    district: 'Navsari',
    distanceKm: 180,
    lead: 'Navsari mixes chemical estates with sugar and agro-processing: pump and conveyor motors, distribution switchgear, and a coastal climate where FRP outlasts exposed steel.',
    industries: [
      'Chemical and intermediates manufacturing',
      'Sugar and agro-processing mills',
      'Coastal and marine installations',
      'Water treatment and irrigation infrastructure',
    ],
    areas: ['Vijalpore GIDC', 'Jalalpore', 'Gandevi', 'Bilimora', 'Chikhli'],
    focus: ['molded-gratings', 'pultruded-profiles', 'cable-trays'],
  },
  {
    slug: 'vapi',
    name: 'Vapi',
    district: 'Valsad',
    distanceKm: 240,
    lead: 'Vapi GIDC concentrates dyes, pigments and bulk chemicals. Its reactors and pumps need dependable motors and switchgear, and its atmosphere is the toughest test any walkway material faces.',
    industries: [
      'Dyes, pigments and bulk chemicals',
      'Paper, pulp and packaging mills',
      'Common effluent treatment plants (CETP)',
      'Pharmaceutical intermediates',
    ],
    areas: ['Vapi GIDC', 'Sarigam GIDC', 'Umbergaon GIDC', 'Daman Road', 'Pardi'],
    focus: ['molded-gratings', 'cable-trays', 'pultruded-profiles'],
  },
  {
    slug: 'bhuj',
    name: 'Bhuj',
    district: 'Kutch',
    distanceKm: 450,
    lead: 'Kutch combines salt works, ports and large power generation — big motor and switchgear loads in a saline coastal atmosphere where FRP structures avoid constant corrosion repair.',
    industries: [
      'Salt works and marine chemicals',
      'Port, jetty and offshore infrastructure',
      'Thermal and renewable power generation',
      'Cement and mineral processing',
    ],
    areas: ['Bhuj GIDC', 'Anjar', 'Gandhidham', 'Mundra', 'Mandvi', 'Bhachau'],
    focus: ['cable-trays', 'molded-gratings', 'pultruded-profiles'],
  },
  {
    slug: 'amreli',
    name: 'Amreli',
    district: 'Amreli',
    distanceKm: 310,
    lead: 'Amreli’s agro-processing, cotton ginning and engineering workshops rely on continuous-duty motors, gear drives and dependable distribution panels across dispersed rural sites.',
    industries: [
      'Cotton ginning and oil milling',
      'Agro-processing and cold storage',
      'Engineering and fabrication workshops',
      'Rural power and irrigation networks',
    ],
    areas: ['Amreli GIDC', 'Savarkundla', 'Babra', 'Lathi', 'Rajula', 'Jafrabad'],
    focus: ['electric-motors', 'gear-boxes', 'switchgears', 'molded-gratings'],
  },
  {
    slug: 'dahod',
    name: 'Dahod',
    district: 'Dahod',
    distanceKm: 150,
    lead: 'Dahod’s railway workshops, agro-industry and mineral units need rugged motors, gearboxes and switchgear for continuous shift loads, and corrosion-free structures around them.',
    industries: [
      'Railway workshops and rolling stock',
      'Agro-processing and grain handling',
      'Mineral and stone processing',
      'Rural electrification infrastructure',
    ],
    areas: ['Dahod GIDC', 'Jhalod', 'Limkheda', 'Devgadh Baria', 'Garbada'],
    focus: ['electric-motors', 'gear-boxes', 'pultruded-profiles', 'switchgears'],
  },
  {
    slug: 'morbi',
    name: 'Morbi',
    district: 'Morbi',
    distanceKm: 290,
    lead: 'Morbi is India’s ceramic-tile capital. Its kilns, glaze lines and conveyors run around the clock in heat and abrasive dust — duty that calls for rugged gearboxes, efficient motors and dependable switchgear.',
    industries: [
      'Ceramic tile and sanitaryware plants',
      'Kiln, glaze and conveyor lines',
      'Wall-clock and small-appliance units',
      'Packaging and paper mills',
    ],
    areas: ['Lakhdhirpur Road ceramic zone', 'Jetpar Road', 'Wankaner', 'Halvad GIDC', 'Tankara'],
    focus: ['electric-motors', 'gear-boxes', 'switchgears', 'molded-gratings'],
  },
];

/* City order for the "Where We Supply" grid: largest city first, by
   population (Census of India 2011, city / urban area, rounded). Adding a
   city? Put its slug here too, or it is listed after these. */
const SIZE_ORDER = [
  'ahmedabad', // 5.6 M
  'surat',     // 4.5 M
  'vadodara',  // 1.7 M
  'rajkot',    // 1.3 M
  'anand',     // 0.20 M
  'morbi',     // 0.19 M
  'navsari',   // 0.17 M
  'bharuch',   // 0.17 M
  'vapi',      // 0.16 M
  'godhra',    // 0.16 M
  'bhuj',      // 0.15 M
  'dahod',     // 0.13 M
  'amreli',    // 0.12 M
  'ankleshwar',// 0.10 M (town)
];
const sizeRank = (slug) => {
  const i = SIZE_ORDER.indexOf(slug);
  return i === -1 ? SIZE_ORDER.length : i;
};
export const CITIES_BY_SIZE = [...CITIES].sort((a, b) => sizeRank(a.slug) - sizeRank(b.slug));

export const getCityBySlug = (slug) =>
  CITIES.find((c) => c.slug === String(slug || '').toLowerCase()) || null;

/* Focus products first, then the remainder of the range. */
/* Gratings and cable trays are one catalogue card now, "FRP Products". */
const CARD_ID = { 'molded-gratings': 'frp-products', 'cable-trays': 'frp-products' };
const toCardIds = (ids) => [...new Set(ids.map((id) => CARD_ID[id] || id))];

/* Every city lists the full range in the site's order — Switchgear, Motors,
   FRP Products, Gear Boxes — so no city page reads as FRP-only. A city's
   `focus` lines get the "Most specified here" flag instead of moving up. */
export const orderedProductIds = () => toCardIds(ALL_PRODUCT_IDS);

/* Is this catalogue card one of the city's top two focus lines? (Only two
   are flagged, or every card ends up "most specified".) `focus` is in order
   of importance. */
export const isFocusProduct = (city, cardId) =>
  toCardIds(city.focus.filter((id) => ALL_PRODUCT_IDS.includes(id)))
    .filter((id) => id !== 'pultruded-profiles')
    .slice(0, 2)
    .includes(cardId);

/* Three nearest other cities — used for internal linking between location pages. */
export const nearbyCities = (city, limit = 4) =>
  CITIES.filter((c) => c.slug !== city.slug)
    .map((c) => ({ ...c, gap: Math.abs(c.distanceKm - city.distanceKm) }))
    .sort((a, b) => a.gap - b.gap)
    .slice(0, limit);

/* FAQ blocks feed both the visible accordion and FAQPage structured data, so the
   answers must stay identical in both places. */
export const cityFaqs = (city, productTitles) => [
  {
    q: `Which products do you supply in ${city.name}?`,
    a: `Our full range — ${productTitles.join(', ')} — to industrial clients across ${city.name} and the surrounding ${city.district} district, including ${city.areas.slice(0, 3).join(', ')}. Everything is supplied and supported from our Vadodara head office.`,
  },
  {
    q: `Do you supply Siemens switchgear and branded motors in ${city.name}?`,
    a: `Yes. We are an authorised Siemens partner of 50 years for LV switchgear — ACBs, MCCBs, contactors, MCBs and MCC panels — and supply IE2, IE3 and IE4 motors from Innomotics, CG Power, ABB, Crompton and Hindustan to plants in ${city.name}.`,
  },
  {
    q: `Which industries in ${city.name} use Transpower products?`,
    a: `Our ${city.name} customers are concentrated in ${city.industries.slice(0, 3).join(', ').toLowerCase()}. These plants run continuous-duty motors and distribution switchgear, and many also face corrosion or chemical exposure where FRP gratings and cable trays outlast steel.`,
  },
  {
    q: `Why choose FRP over galvanised or stainless steel in ${city.name}?`,
    a: `FRP is non-conductive, immune to acid and chemical attack, roughly 75% lighter than structural steel, and needs no repainting or galvanising. In ${city.name}'s ${city.industries[0].toLowerCase()} settings that removes both the corrosion replacement cycle and the electrical ground-fault risk.`,
  },
  {
    q: `Can I get a quotation for a site in ${city.name}?`,
    a: `Yes. Send your requirement — motor ratings, switchgear schedule, gearbox duty, or FRP span and load — through the enquiry form on this page, or call +91 98255 07517. Mention your ${city.name} site and we will confirm the selection and pricing.`,
  },
  {
    q: `Are the products certified for industrial use?`,
    a: `Siemens LV switchgear conforms to IEC 60947 and the motors we supply to IS 12615 / IEC 60034. Our FRP range is made under ISO 9001:2015 quality management and carries an ASTM E84 Class 1 flame-spread rating.`,
  },
];
