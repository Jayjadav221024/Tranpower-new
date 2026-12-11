/* ==========================================================================
   Site-wide search index.

   Built once from the data the pages themselves render, so a result cannot
   point at something the site does not have:

     products   PRODUCT_CARDS (the product types) + the range under each
     pages      every public route and the anchorable home-page sections
     locations  the city pages under /locations
     contacts   the department desks on /contact

   Blog articles are not in here — they live in the database, so GlobalSearch
   asks the API for those and appends them as a fourth group.

   Product results come out in catalogue order (the order of PRODUCT_CARDS),
   so search follows the same type sequence as the menu and the catalogue
   without restating it.
   ========================================================================== */
import { PRODUCT_CARDS } from './products';
import { CITIES } from './cities';
import { DEPARTMENTS } from './company';

/* The individual product pages under each type. The ids are /product/:id
   routes and must match the keys of PRODUCT_DEFAULTS in pages/ProductPage.jsx.
   `words` holds what a buyer might type that the title does not contain —
   ratings, brand names and the usual misspellings. */
const RANGE = {
  'electric-motors': [
    { id: 'innomotics-motor', title: 'Innomotics Motors (Siemens Motors)', sub: 'Formerly Siemens motors — IE2 / IE3 / IE4, flameproof 1MB7, 1LE7, 1PQ0, 1LA8', words: 'innomotics siemens induction ie2 ie3 ie4 ip55 cast iron electric brochure safe area flameproof flame proof 1mb7 1le7 1pq0 1la8 n-compact aluminium aluminum converter duty severe duty crane hoist s4' },
    { id: 'cg-power-motor',   title: 'CG Power Motors',           sub: 'Formerly Crompton Greaves — safe area, flameproof, DC and slip ring motors', words: 'cg power crompton greaves tefc induction ie2 ie3 ie4 electric brochure safe area hazardous flameproof flame proof dc motor slip ring aluminium aluminum' },
    { id: 'abb-motor',        title: 'ABB Motors',                sub: 'M2BAN / M2BAX safe area and M2JAP flameproof, IE2 to IE4',     words: 'abb induction ie2 ie3 ie4 energy efficient electric m2ban m2bax m2jap safe area hazardous flameproof' },
    { id: 'hindustan-motor',  title: 'Hindustan Electric Motors', sub: 'Safe area, flameproof, two-speed, cooling tower and crane duty', words: 'hindustan hem cast iron s1 class f induction brochure ie2 ie3 ie4 safe area hazardous flameproof two speed cooling tower crane hoist squirrel cage' },
    { id: 'rotomotive-motor', title: 'Rotomotive Motors & Industrial Gearboxes', sub: 'IE2 to IE4 motors, REVVO flameproof, QUBO / MAGNUS / BEVOX / STON / ENDURO gearboxes', words: 'rotomotive induction ie2 ie3 ie4 safe area hazardous flameproof revvo exd gearbox gear box qubo worm magnus inline in-line helical bevox heli-bevel ston parallel shaft enduro bevel helical' },
    { id: 'crompton-motor',   title: 'Crompton Motors',           sub: 'Three-phase induction and energy-efficient motors',              words: 'crompton induction ie2 ie3 energy efficient electric' },
  ],
  'switchgears': [
    { id: 'control',      title: 'Low Voltage Control Products',            sub: 'Contactors, overload relays, MPCBs and SIMOCODE',              words: 'contactor relay mpcb simocode motor protection starter control switchgear siemens' },
    { id: 'distribution', title: 'Low Voltage Power Distribution Products', sub: 'ACBs and MCCBs, 630 A to 6300 A, for main power intake',       words: 'acb mccb air circuit breaker lv distribution panel siemens switchgear' },
    { id: 'sinova',       title: 'Sinoplus Products',                         sub: 'Siemens Sinoplus MCCBs, ACBs and load break switches',            words: 'sinoplus sinova siemens mccb acb load break switch fuse' },
    { id: 'mcb',          title: 'Electrical Installation Products',        sub: 'MCBs, RCCBs, isolators and distribution boards',               words: 'mcb miniature circuit breaker rccb rcbo isolator distribution board db sp dp tp fp siemens' },
  ],
  'gear-boxes': [
    { id: 'robus-gearbox', title: 'Rotomotive ROBUS Helical Gear Box', sub: 'Cast-iron helical gearmotors, up to 4300 Nm', words: 'rotomotive robus helical gearmotor gearbox' },
    { id: 'qubo-gearbox',  title: 'Rotomotive QUBO Worm Gear Box',     sub: 'Compact worm gearboxes, sizes 25 to 150',    words: 'rotomotive qubo worm gearbox reducer' },
  ],
  'frp-products': [
    { id: 'molded-gratings', title: 'FRP Gratings',    sub: 'Meniscus, grit and chequered top molded gratings', words: 'frp grp fiberglass molded moulded grating gratings walkway platform brochure pdf' },
    { id: 'cable-trays',     title: 'FRP Cable Trays', sub: 'Ladder and perforated composite cable trays',      words: 'frp grp cable tray cabletray ladder perforated brochure pdf' },
    { id: 'meniscus-top',    title: 'Meniscus Top FRP Grating',    sub: 'Concave slip-resistant surface for wet and oily areas',  words: 'meniscus concave molded moulded grating frp grp fiberglass walkway' },
    { id: 'grit-top',        title: 'Grit Top FRP Grating',        sub: 'Quartz-grit surface for maximum traction',              words: 'grit quartz anti slip molded moulded grating frp grp fiberglass' },
    { id: 'chequered-plate', title: 'Chequered Plate FRP Grating', sub: 'Solid laminated top sheet over a molded grid',          words: 'chequered checkered plate covered grating trench cover frp grp' },
    { id: 'ladder-tray',     title: 'Ladder Type Cable Tray', sub: 'Side rails and rungs for heavy power cable runs',           words: 'ladder cable tray frp grp cabletray' },
    { id: 'perforated-tray', title: 'Perforated Cable Tray',  sub: 'Ventilated tray for control and instrumentation cabling',  words: 'perforated trough cable tray frp grp cabletray' },
  ],
};

/* What people actually type for each product type, title aside. */
const TYPE_WORDS = {
  'electric-motors': 'motor motors moter morter induction three phase siemens crompton hindustan innomotics abb cg power rotomotive flameproof',
  'switchgears':     'switchgear switch gear swichgear mcc acb mccb mcb panel breaker siemens sinoplus sinova',
  'gear-boxes':      'gearbox gear box gearboxes gearmotor helical worm rotomotive reducer',
  'frp-products':    'frp grp fiberglass fibreglass composite grating gratings gratting walkway platform cable tray cabletray cabel tray ladder perforated',
};

const PAGES = [
  { title: 'Product Catalog',           sub: 'All product types in one place',             to: '/products',           words: 'products catalogue range all' },
  { title: 'Request a B2B Quote',       sub: 'Send your specification for a price',             to: '/#quote',             words: 'quote rfq price pricing enquiry inquiry cost rate order buy' },
  { title: 'Download Brochure',         sub: 'Corporate catalogue as a PDF',                    to: '/#download-brochure', words: 'brochure pdf catalogue catalog download' },
  { title: 'Our Achievements',          sub: 'Awards and recognition',                          to: '/#achievements',      words: 'award awards recognition champions club achievement' },
  { title: 'Industrial Applications',   sub: 'Where the products are used',                     to: '/#applications',      words: 'application industry chemical power water mining sector' },
  { title: 'Authorized Brands',         sub: 'Siemens, Crompton Greaves, Innomotics, Hindustan, Rotomotive', to: '/#brands', words: 'brand brands partner dealer authorised authorized channel' },
  { title: 'Our Clients',               sub: 'Companies that specify Transpower',               to: '/#clients',           words: 'client clients customers references' },
  { title: 'Customer Testimonials',     sub: 'What plant engineers say',                        to: '/#testimonials',      words: 'testimonial review reviews feedback' },
  { title: 'About Us',                  sub: 'Company history, leadership and milestones',      to: '/about',              words: 'about company history director leadership timeline group' },
  { title: 'Our Teams',                 sub: 'The people behind Transpower',                    to: '/our-teams',          words: 'team teams staff people board members' },
  { title: 'Gallery',                   sub: 'Facility, product and team photographs',          to: '/gallery',            words: 'gallery photos pictures images' },
  { title: 'Blog',                      sub: 'Engineering articles and buying guides',          to: '/blog',               words: 'blog article articles news guide guides' },
  { title: 'Locations',                 sub: 'Cities we supply across Gujarat',                 to: '/locations',          words: 'location locations city cities service area gujarat branch' },
  { title: 'Contact Us',                sub: 'Phone, email, offices and department desks',      to: '/contact',            words: 'contact phone call email address office map whatsapp' },
  { title: 'Privacy Policy',            sub: 'How visitor data is handled',                     to: '/privacy-policy',     words: 'privacy policy cookies data' },
  { title: 'Terms of Use',              sub: 'Terms governing this website',                    to: '/terms',              words: 'terms conditions legal' },
];

const DESKS = [
  { key: 'MOTOR',      title: 'Motor Division',            words: 'motor motors' },
  { key: 'SWITCHGEAR', title: 'Switchgear Department',     words: 'switchgear' },
  { key: 'FRP',        title: 'FRP Composite Products',    words: 'frp grating cable tray composite' },
  { key: 'SALES',      title: 'General Industrial Sales',  words: 'sales general' },
];

/* ─── Build ──────────────────────────────────────────────────────────────── */

const norm = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

function entry({ group, title, sub, to, words = '' }) {
  const t = norm(title);
  const rest = norm(`${sub} ${words}`);
  return {
    group, title, sub, to,
    _title: t,
    _titleWords: t.split(' '),
    _all: `${t} ${rest}`,
    _allWords: [...new Set(`${t} ${rest}`.split(' '))],
    /* "gear box" has to find "gearbox" and the other way round. */
    _squashed: `${t} ${rest}`.replace(/ /g, ''),
  };
}

const products = PRODUCT_CARDS.flatMap((card) => [
  entry({
    group: 'Products',
    title: card.title,
    sub: card.desc,
    to: `/product/${card.id}`,
    words: `${card.specs.join(' ')} ${TYPE_WORDS[card.id] || ''}`,
  }),
  ...(RANGE[card.id] || []).map((item) =>
    entry({
      group: 'Products',
      title: item.title,
      sub: item.sub,
      to: `/product/${item.id}`,
      /* The type's words ride along, so "motor" lists every motor and
         "switchgear" every switchgear line, not just the type page. */
      words: `${item.words} ${card.title}`,
    })
  ),
]);

const pages = PAGES.map((p) => entry({ group: 'Pages', ...p }));

const desks = DESKS.filter((d) => DEPARTMENTS[d.key]?.length).map((d) =>
  entry({
    group: 'Pages',
    title: `${d.title} — contacts`,
    sub: DEPARTMENTS[d.key].map((c) => c.name).join(', '),
    to: '/contact',
    words: `${d.words} contact phone ${DEPARTMENTS[d.key].map((c) => `${c.name} ${c.phone}`).join(' ')}`,
  })
);

const locations = CITIES.map((c) =>
  entry({
    group: 'Locations',
    title: c.aka ? `${c.name} (${c.aka})` : c.name,
    sub: c.isHeadOffice ? 'Head office and supply base' : `Supply and service area · ${c.district} district`,
    to: `/locations/${c.slug}`,
    words: `${c.district} ${(c.areas || []).join(' ')} gujarat city location`,
  })
);

const INDEX = [...products, ...pages, ...desks, ...locations];

/* ─── Match ──────────────────────────────────────────────────────────────── */

/* Edit distance with adjacent swaps counted once ("cabel" → "cable" is one
   slip, not two). Bails out as soon as the gap exceeds `max`. */
function editDistance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev2 = null;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        v = Math.min(v, prev2[j - 2] + 1);
      }
      row[j] = v;
      if (v < best) best = v;
    }
    if (best > max) return max + 1;
    prev2 = prev;
    prev = row;
  }
  return prev[b.length];
}

/* How many slips a word of this length is allowed. Short words get none —
   at three letters almost anything is one edit from something else. */
const tolerance = (len) => (len >= 7 ? 2 : len >= 4 ? 1 : 0);

function scoreToken(e, token) {
  if (e._title === token) return 120;
  if (e._title.startsWith(token)) return 100;
  if (e._titleWords.some((w) => w.startsWith(token))) return 80;
  if (e._title.includes(token)) return 60;
  if (e._allWords.some((w) => w.startsWith(token))) return 40;
  if (e._all.includes(token)) return 25;

  const max = tolerance(token.length);
  if (max > 0) {
    if (e._titleWords.some((w) => editDistance(token, w, max) <= max)) return 30;
    if (e._allWords.some((w) => editDistance(token, w, max) <= max)) return 12;
  }
  return 0;
}

const GROUP_ORDER = ['Products', 'Pages', 'Locations'];
const GROUP_LIMIT = { Products: 7, Pages: 4, Locations: 4 };

/**
 * Returns `[{ group, items }]`, groups in a fixed order, items best-first.
 * Every word typed has to match somewhere in an entry for it to be listed.
 */
export function searchSite(query) {
  const q = norm(query);
  if (!q) return [];
  const tokens = q.split(' ');
  const squashed = q.replace(/ /g, '');

  const hits = [];
  INDEX.forEach((e, order) => {
    let total = 0;
    for (const token of tokens) {
      const s = scoreToken(e, token);
      if (!s) { total = 0; break; }
      total += s;
    }
    /* "gear box" typed as two words, stored as one — or the reverse. */
    if (!total && tokens.length > 1 && squashed.length >= 4 && e._squashed.includes(squashed)) total = 50;
    if (!total && tokens.length === 1 && squashed.length >= 5 && e._title.replace(/ /g, '').includes(squashed)) total = 50;
    if (total) hits.push({ e, total, order });
  });

  /* Ties keep index order, which for products is the catalogue sequence. */
  hits.sort((a, b) => b.total - a.total || a.order - b.order);

  return GROUP_ORDER
    .map((group) => {
      const inGroup = hits.filter((h) => h.e.group === group);
      /* A word buried in a description should not sit beside a title match:
         "motor" is in the gearbox copy ("gearmotors") but nobody typing it
         wants a gearbox. Anything far behind the best hit is dropped. */
      const floor = inGroup.length ? inGroup[0].total * 0.4 : 0;
      return {
        group,
        items: inGroup
          .filter((h) => h.total >= floor)
          .slice(0, GROUP_LIMIT[group])
          .map(({ e }) => ({ group: e.group, title: e.title, sub: e.sub, to: e.to })),
      };
    })
    .filter((g) => g.items.length);
}

/* Shown before anything is typed: the product types, in catalogue order. */
export const BROWSE_TYPES = PRODUCT_CARDS.map((card) => ({
  group: 'Products',
  title: card.title,
  sub: (RANGE[card.id] || []).map((i) => i.title).join(' · ') || card.desc,
  to: `/product/${card.id}`,
}));

export const POPULAR_SEARCHES = ['Siemens motor', 'MCB', 'Gear box', 'FRP grating', 'Cable tray'];
