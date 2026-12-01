/* ==========================================================================
   Gallery photos.

   Every entry is an editable slot. The `key` becomes a data-edit-key on the
   <img>, which is what the admin visual customiser targets — so replacing a
   photo is Admin ▸ Pages ▸ Edit Gallery ▸ click the image ▸ pick from Media.
   No code change, no redeploy.

   The caption and detail under each photo are editable the same way. They hang
   off the image key as `<key>_caption` and `<key>_detail`, so a photo and its
   title are always overridden together — put a new image in a slot, click its
   title, retype it, Save. Deriving the text keys from the image key (rather
   than storing them here) is what keeps the pairing impossible to break.

   Swapping a photo in the admin panel stores an override against its key; the
   `src` below stays as the fallback if an override is ever removed.

   The captions describe the photographs currently sitting in each slot — the
   office, team and stores shots uploaded through the panel — not the product
   renders still named in `src`. Replace a photo and its caption together, or
   the two drift apart again.

   To add a slot, append an entry with a NEW key. Never renumber existing keys
   — an override is bound to its key, so renumbering would move photos around.
   ========================================================================== */

export const GALLERY_CATEGORIES = [
  { id: 'all',        label: 'All Photos' },
  { id: 'facility',   label: 'Facility & Plant' },
  { id: 'products',   label: 'Products' },
  { id: 'projects',   label: 'Site Installations' },
  { id: 'team',       label: 'Team & Events' },
];

export const GALLERY_ITEMS = [
  {
    key: 'galleryImage_13',
    category: 'team',
    src: '/assets/images/gallery_team_award.jpg',
    alt: 'Transpower team receiving an award achievement',
    caption: 'Team Achievement Award',
    detail: 'Celebrating group excellence and milestones',
  },
  {
    key: 'galleryImage_14',
    category: 'team',
    src: '/assets/images/gallery_team_event.jpg',
    alt: 'Transpower team gathered for a special celebration event',
    caption: 'Inauguration Ceremony',
    detail: 'Special gatherings and team celebrations',
  },
  {
    key: 'galleryImage_15',
    category: 'team',
    src: '/assets/images/gallery_team_office.jpg',
    alt: 'Transpower team standing in front of Transpower House',
    caption: 'Transpower House Team',
    detail: 'Group photograph at our corporate headquarters',
  },
  {
    key: 'galleryImage_16',
    category: 'team',
    src: '/assets/images/gallery_team_planting.jpg',
    alt: 'Transpower team planting a tree sapling',
    caption: 'Tree Plantation Event',
    detail: 'Contributing to sustainability and environment',
  },
];
