/* Transpower's own PDF brochures, and which product pages offer them.
   (Motor brand brochures live in motorBrands.js.)

   Both FRP PDFs were sent by the Transpower team in Dec 2026. The FRP
   products brochure covers cable trays, moulded and pultruded gratings,
   ladders and handrails, pipes, tanks, profiles and cooling towers; the
   moulded grating flyer is its two grating pages on their own. */

export const FRP_PRODUCTS_BROCHURE = {
  label: 'FRP Products Brochure',
  href: '/assets/transpower_frp_products_brochure.pdf',
  size: '7.1 MB',
};

export const FRP_GRATING_BROCHURE = {
  label: 'FRP Moulded Grating Brochure',
  href: '/assets/transpower_frp_moulded_grating.pdf',
  size: '0.7 MB',
};

/* /product/:id → the brochures that page lists, most specific first. */
export const PRODUCT_BROCHURES = {
  'frp-products': [FRP_PRODUCTS_BROCHURE, FRP_GRATING_BROCHURE],
  'molded-gratings': [FRP_GRATING_BROCHURE, FRP_PRODUCTS_BROCHURE],
  'meniscus-top': [FRP_GRATING_BROCHURE, FRP_PRODUCTS_BROCHURE],
  'grit-top': [FRP_GRATING_BROCHURE, FRP_PRODUCTS_BROCHURE],
  'chequered-plate': [FRP_GRATING_BROCHURE, FRP_PRODUCTS_BROCHURE],
  'cable-trays': [FRP_PRODUCTS_BROCHURE],
  'ladder-tray': [FRP_PRODUCTS_BROCHURE],
  'perforated-tray': [FRP_PRODUCTS_BROCHURE],
};
