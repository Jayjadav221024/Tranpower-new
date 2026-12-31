/* Single source of truth for absolute URLs used in canonical tags, Open Graph
   metadata, JSON-LD and the sitemap. Kept here so the domain is changed once. */
export const SITE_ORIGIN = 'https://www.transpower.net.in';

export const SITE_NAME = 'Transpower Technologies Pvt. Ltd.';

export const COMPANY_EXPERIENCE_YEARS = '60+'; // Flagged for client sign-off (60+ years group history)

/* Head office — used for LocalBusiness structured data. */
export const HEAD_OFFICE = {
  street: '346, GIDC, Makarpura',
  city: 'Vadodara',
  region: 'Gujarat',
  postalCode: '390010',
  country: 'IN',
  phone: '+91-98255-07527',
  email: 'sales@transpower.net.in',
};

/* Copied from the company's Google Business Profile on 29 December 2026. Change
   both together: Google compares the website with the profile. */
export const MAP_LOCATION = { latitude: 22.2549258, longitude: 73.1875114 };
export const MAP_URL = 'https://www.google.com/maps?cid=4843116335320622647';
export const OPENING_HOURS = {
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  opens: '09:30',
  closes: '18:30',
  text: 'Monday to Saturday, 9:30 AM – 6:30 PM (Sunday closed)',
};

export const absoluteUrl = (path = '/') =>
  `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
