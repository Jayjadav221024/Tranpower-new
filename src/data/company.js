// Company-level contact, group, and testimonial data.
// Single source of truth across the entire application.

const makeTextLogoSvg = (text) => 
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="140" height="50" viewBox="0 0 140 50"><rect width="100%" height="100%" fill="none"/><text x="50%" y="58%" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="800" fill="%238892b0" text-anchor="middle">${text}</text></svg>`;

// Canonical company coordinates
export const COMPANY_DETAILS = {
  name: "Transpower Technologies Pvt. Ltd.",
  address: "346, Makarpura GIDC, Makarpura, Vadodara, Gujarat 390010, India",
  phones: ["+91 98255 07527", "+91 98255 07517", "+91 99099 57390"],
  whatsapp: "+91 98255 07527",
  // One universal address for every enquiry.
  emails: ["sales@transpower.net.in"],
};

/* The one email address shown anywhere on the site. Every enquiry goes here. */
export const UNIVERSAL_EMAIL = "sales@transpower.net.in";

/* WhatsApp is split by division, shown as one button each. `number` is in
   wa.me form (country code, digits only). These are the division heads'
   numbers from DEPARTMENTS below — swap in a dedicated division WhatsApp
   number here if the client supplies one. */
export const WHATSAPP_DIVISIONS = [
  { key: "switchgear", label: "Switchgear", number: "919825506945", text: "Hi, I have an enquiry about switchgear." },
  { key: "motors",     label: "Motors",     number: "919825507568", text: "Hi, I have an enquiry about motors." },
  { key: "frp",        label: "FRP",        number: "919909947490", text: "Hi, I have an enquiry about FRP products." },
];

export const whatsappLink = (division) =>
  `https://wa.me/${division.number}?text=${encodeURIComponent(division.text)}`;

// Department specific contact people
export const DEPARTMENTS = {
  MOTOR: [
    { name: "Dhara Panchal", phone: "+91 98255 07568", email: "dhara@transpower.net.in" },
    { name: "Saji Varghese", phone: "+91 96388 79797", email: "dhara@transpower.net.in" }
  ],
  SWITCHGEAR: [
    { name: "Viral Shah", phone: "+91 98255 06945", email: "viral@transpower.net.in" }
  ],
  FRP: [
    { name: "Rajesh Dutta", phone: "+91 99099 47490", email: "frp@transpower.net.in" }
  ],
  SALES: [
    { name: "Urjit Naik", phone: "+91 98255 07563", email: "sales@transpower.net.in" },
    { name: "Viral Shah", phone: "+91 98255 06945", email: "viral@transpower.net.in" },
    { name: "Rajesh Dutta", phone: "+91 99099 47490", email: "frp@transpower.net.in" }
  ]
};

// Group offices details. Names read "Company (Location)", at the owner's request.
// Apidel Technologies is left out of the office lists, also at the owner's request.
export const GROUP_OFFICES = [
  {
    name: "Transpower Technologies (Vadodara)",
    isHeadOffice: true,
    mapQuery: "Transpower Technologies, 346 Makarpura GIDC, Vadodara, Gujarat",
    description: "Main Sales Office",
    /* Highlighted on the Locations page. The Siemens awards (Best Performance,
       Champions Club, Highest Volume FY'22) were won from this office. */
    award: "Siemens award-winning branch",
    address: "346, Makarpura GIDC, Makarpura, Vadodara, Gujarat",
    pincode: "390010",
    phone: ["+91 98255 07527", "+91 98255 07517", "+91 99099 57390"],
    email: ["sales@transpower.net.in"],
    isSalesOffice: true
  },
  {
    name: "Techno Sales (Ankleshwar)",
    description: "Group Office",
    address: "B/5-6, Kewal Shopping Centre, Old N H No 8, GIDC, Ankleshwar, Gujarat",
    pincode: "393002",
    phone: [],
    email: [],
    isSalesOffice: true
  },
  {
    name: "Shreeraj Traders (Ahmedabad)",
    description: "Group Office",
    address: "39, Mahalaxmi Industrial Estate, Bombay Conductor Rd, Vatva, Ahmedabad, Gujarat",
    pincode: "382445",
    phone: [],
    email: [],
    isSalesOffice: true
  }
];

/* Google Maps for an office, built from its address. The keyless
   `maps?q=…&output=embed` form needs no API key. (The hand-written
   `/maps/embed?pb=…` URLs that used to be stored per office were malformed —
   one had a space inside the address — and are gone.) */
const officeQuery = (office) =>
  encodeURIComponent(`${office.mapQuery || office.address}, ${office.pincode}`);
export const officeMapEmbed = (office) =>
  `https://maps.google.com/maps?q=${officeQuery(office)}&z=15&output=embed`;
export const officeDirections = (office) =>
  `https://www.google.com/maps/search/?api=1&query=${officeQuery(office)}`;

// Testimonials from clients
export const TESTIMONIALS = [
  {
    quote: "The quality and durability of the FRP gratings purchased from Transpower Technologies are exceptional. Their composite products have solved our chemical corrosion issues, and the team provided excellent support throughout the procurement and installation process.",
    author: "Atul Panchal",
    company: "Shiva Pharma"
  },
  {
    quote: "As a company heavily reliant on industrial equipment, we appreciate the expertise and support provided by Transpower Technologies. Their knowledge of Siemens, Crompton Greaves, and Hindustan induction motors is unmatched, making them a valuable partner for our business.",
    author: "Abhay",
    company: "Spectom"
  },
  {
    quote: "We found Transpower Technologies to be very competitive in pricing for Siemens switchgear. Their technical assistance in product selection was extremely helpful, helping us choose the most efficient solution for our power systems.",
    author: "Mukesh Dobariya",
    company: "Hi-Mak"
  },
  {
    quote: "Transpower Technologies has been our reliable partner for sourcing Crompton Greaves induction motors. Their responsiveness to our queries and prompt delivery of products have helped us meet our project deadlines without any hassle.",
    author: "Rakesh Gaveriya",
    company: "Mech Tech Machine Pvt Ltd"
  }
];

// Certifications array
export const CERTIFICATIONS = [
  { name: "ISO 9001:2015", status: "Verified", body: "ISO" }
];

// Recognition — one list, read by the Achievements section on the home page
// and by "Our Achievements" on the About page, so the two cannot disagree.
// The wording is the company's own, as first published on the About page. Add
// an entry here only for an award that can be shown to a customer who asks
// about it. `icon` is a key into the icon map in components/site/Achievements.jsx;
// `emoji` is what the About page's cards have always shown.
export const ACHIEVEMENTS = [
  {
    icon: 'handshake',
    emoji: '🤝',
    title: '50 Years with Siemens',
    desc: 'Five decades as a trusted Siemens distribution and engineering partner — one of the longest-standing relationships in Gujarat.'
  },
  {
    icon: 'award',
    emoji: '🏭',
    title: 'Long-Lasting Client Relationships',
    desc: 'Plants across Gujarat have bought from us for decades, coming back for motors, switchgear and FRP project after project.'
  },
  {
    /* Three names from CLIENTS below; keep them in step with that list. */
    icon: 'star',
    emoji: '⭐',
    title: 'Our Valued Customers',
    desc: 'Trusted by leading names including:',
    list: ['Hero MotoCorp', 'Nayara Energy', 'GSFC']
  }
];

/* Photographs of the awards themselves — the same seven pictures the old
   site's About page showed under "Our Achievements", copied from there into
   public/assets/images/achievements/. Captions say only what is legible on
   the award. Shown by components/site/AwardPhotos.jsx on the home and About
   pages.

   Keep both lines short. A tile is about 160px wide when all seven sit in one
   row: `title` has room for two lines of roughly 18 characters, and `note`
   is held to a single line ("Issuer · year") and is cut with an ellipsis if
   it runs over. */
const AWARD_DIR = '/assets/images/achievements';

export const AWARD_PHOTOS = [
  {
    src: `${AWARD_DIR}/siemens-50-years-medal.png`,
    title: '50 Years of Partnership',
    note: 'Siemens',
    alt: 'Gold medal from Siemens marking 50 years of partnership with Transpower Technologies Pvt. Ltd.'
  },
  {
    src: `${AWARD_DIR}/siemens-highest-volume-fy22.png`,
    title: 'Highest Volume, LV Switchgear',
    note: "Siemens · FY'22",
    alt: "Siemens trophy for highest volume in LV switchgear, FY'22, awarded to Transpower Technologies Pvt. Ltd."
  },
  {
    src: `${AWARD_DIR}/cg-dealer-conference-2018.png`,
    title: 'Regional Dealer Conference',
    note: 'CG Power · 2018',
    alt: 'Certificate of participation from CG Power and Industrial Solutions, Regional Dealer Conference, December 2018'
  },
  {
    src: `${AWARD_DIR}/outstanding-performance-trophy.png`,
    title: 'Outstanding Performance',
    note: 'Sales trophy',
    alt: 'Gold trophy for outstanding performance awarded to Transpower Technologies Pvt. Ltd.'
  },
  {
    src: `${AWARD_DIR}/siemens-best-performance-motors-2004-05.png`,
    title: 'Best Performance, LV Motors',
    note: 'Siemens · 2004-05',
    alt: 'Siemens plaque for best performance in L.V. motors sales, Gujarat, 2004-05'
  },
  {
    src: `${AWARD_DIR}/siemens-best-performance-switchgear.png`,
    title: 'Best Performance, Switchgear',
    note: 'Siemens',
    alt: 'Siemens trophy for best performance in switchgear sales, Gujarat'
  },
  {
    src: `${AWARD_DIR}/siemens-champions-club-2019.png`,
    title: 'Champions Club',
    note: 'Siemens · 2019',
    alt: 'Siemens Champions Club 2019 certificate awarded to Transpower Technologies Pvt. Ltd.'
  }
];

/* Photos from the Siemens channel partner conference, shown under the awards
   by AwardPhotos.jsx. All are cropped to 4:3 (1200x900). The same three files
   are in the gallery (data/gallery.js). */
export const AWARD_EVENT_PHOTOS = [
  {
    src: `${AWARD_DIR}/siemens-conference-fy23-winner.webp`,
    title: 'Winner on Stage',
    note: 'Siemens channel partner conference, FY23',
    alt: 'Transpower Technologies Pvt Ltd, Vadodara, announced as a winner on stage at the Siemens channel partner conference'
  },
  {
    src: `${AWARD_DIR}/siemens-conference-fy23-team.webp`,
    title: 'Siemens Partner Conference',
    note: 'SI EP ChP Conference, FY23',
    alt: 'Group with award trophies in front of the Siemens SI EP ChP Conference FY23 backdrop'
  },
  {
    src: `${AWARD_DIR}/siemens-conference-fy23-trophy.webp`,
    title: 'Award Trophy',
    note: 'Siemens channel partner conference, FY23',
    alt: 'Award trophy held beside the Siemens SI EP ChP Conference FY23 display'
  },
];

// Partner brand ecosystem
export const BRANDS = [
  { name: 'SIEMENS', logo: '/assets/images/brand_siemens.png' },
  { name: 'INNOMOTICS', logo: '/assets/images/brand_innomotics.png', to: '/product/innomotics-motor' },
  { name: 'CG POWER', logo: '/assets/images/brand_crompton.png', to: '/product/cg-power-motor' },
  { name: 'ABB', logo: '/assets/images/brand_abb.svg', to: '/product/abb-motor' },
  { name: 'CROMPTON', logo: '/assets/images/brand_crompton_consumer.jpg', to: '/product/crompton-motor' },
  { name: 'HINDUSTAN ELECTRIC MOTORS', logo: '/assets/images/brand_hindustan.png', to: '/product/hindustan-motor' },
  { name: 'ROTOMOTIVE', logo: '/assets/images/brand_rotomotive.png' }
];

// Reputed clients list (populates logo strip using local assets).
// Logos are copied into public/assets/images rather than hot-linked, so a client
// redesigning their site cannot break this section. Anything still on
// makeTextLogoSvg is awaiting artwork we could not source.
export const CLIENTS = [
  { name: 'TBEA', logo: '/assets/images/client_tbea.png' },
  { name: 'Alembic', logo: '/assets/images/client_alembic.png' },
  { name: 'Aerzen', logo: '/assets/images/client_aerzen.svg' },
  { name: 'R-K Bio', logo: '/assets/images/client_rk_bio.svg' },
  { name: 'Hi-Mak', logo: makeTextLogoSvg('Hi-Mak') },
  { name: 'Nayara Energy', logo: '/assets/images/client_nayara.png' },
  { name: 'Shiva Pharmachem', logo: '/assets/images/client_shiva_pharmachem.png' },
  { name: 'Anupam Rasayan', logo: '/assets/images/client_anupam_rasayan.png' },
  { name: 'GEA', logo: '/assets/images/client_gea.svg' },
  { name: 'GSFC', logo: '/assets/images/client_gsfc.png' },
  { name: 'GACL', logo: '/assets/images/client_gacl.png' },
  { name: 'Hero MotoCorp', logo: '/assets/images/client_hero_motocorp.svg' },
  { name: 'PI Industries', logo: '/assets/images/client_pi_industries.png' }
];
