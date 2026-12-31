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

   An entry with a `video` plays that file in the viewer; its `src` is the still
   shown on the tile.

   To add a slot, append an entry with a NEW key. Never renumber existing keys
   — an override is bound to its key, so renumbering would move photos around.
   ========================================================================== */

export const GALLERY_CATEGORIES = [
  { id: 'all',        label: 'All' },
  { id: 'expo',       label: 'VCCI Expo 2026' },
  { id: 'facility',   label: 'Facility & Plant' },
  { id: 'products',   label: 'Products' },
  { id: 'projects',   label: 'Site Installations' },
  { id: 'team',       label: 'Team & Events' },
];

export const GALLERY_ITEMS = [
  /* VCCI Expo 2026: 24-27 December 2026, Navlakhi Ground, Vadodara. */
  {
    key: 'galleryExpo2026_stall',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-stall.webp',
    alt: 'Transpower Technologies stall at VCCI Expo 2026 with a switchgear panel, display screen and circuit breakers',
    caption: 'Transpower Exhibition Stall',
    detail: 'VCCI Expo 2026, Vadodara',
  },
  {
    key: 'galleryExpo2026_recap',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-recap-poster.webp',
    video: '/assets/videos/vcci-expo-2026-recap.mp4',
    alt: 'Transpower team at the VCCI Expo 2026 stall, under the words Thank You, Team',
    caption: 'VCCI Expo 2026 Highlights',
    detail: 'Video, 3 min 30 sec',
  },
  {
    key: 'galleryExpo2026_visitors',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-visitors.webp',
    alt: 'Visitors gathered at the Transpower stall beside a motor and switchgear display',
    caption: 'Visitors at Transpower Stall',
    detail: 'VCCI Expo 2026, Vadodara',
  },
  {
    key: 'galleryExpo2026_stall_tour',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-stall-tour-poster.webp',
    video: '/assets/videos/vcci-expo-2026-stall-tour.mp4',
    alt: 'View across the Transpower and Innomotics counters at VCCI Expo 2026',
    caption: 'Exhibition Stall Walkthrough',
    detail: 'Video, 52 sec',
  },
  {
    key: 'galleryExpo2026_motor_demo',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-motor-demo.webp',
    alt: 'Visitors examining an electric motor at the Transpower stall',
    caption: 'Electric Motor Demonstration',
    detail: 'VCCI Expo 2026, Vadodara',
  },
  {
    key: 'galleryExpo2026_reel',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-reel-poster.webp',
    video: '/assets/videos/vcci-expo-2026-reel.mp4',
    alt: 'Transpower Technologies stall display from the VCCI Expo 2026 reel',
    caption: 'Transpower Product Showcase',
    detail: 'Video, 1 min 15 sec',
  },
  {
    key: 'galleryExpo2026_counter',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-counter.webp',
    alt: 'People talking at the Transpower counter in front of the brand display wall',
    caption: 'Product Information Counter',
    detail: 'VCCI Expo 2026, Vadodara',
  },
  {
    key: 'galleryExpo2026_switchgear_wall',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-switchgear-wall.webp',
    alt: 'Two people looking at the switchgear display wall with Siemens, ABB and Rotomotive logos at the Transpower stall',
    caption: 'Switchgear Product Display',
    detail: 'VCCI Expo 2026, Vadodara',
  },
  {
    key: 'galleryExpo2026_handshake',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-handshake.webp',
    alt: 'Two people shaking hands across the counter at VCCI Expo 2026, with a motor and brochures on the table',
    caption: 'Welcoming Business Visitors',
    detail: 'VCCI Expo 2026, Vadodara',
  },
  {
    key: 'galleryExpo2026_discussion',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-discussion.webp',
    alt: 'Group in discussion around the counter with product brochures',
    caption: 'Group Product Discussion',
    detail: 'VCCI Expo 2026, Vadodara',
  },
  {
    key: 'galleryExpo2026_motor_conversation',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-motor-conversation.webp',
    alt: 'People in conversation beside electric motors on the Transpower stall counter',
    caption: 'Industrial Motor Discussion',
    detail: 'VCCI Expo 2026, Vadodara',
  },
  {
    key: 'galleryExpo2026_enquiry',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-enquiry.webp',
    alt: 'Two people talking at the Transpower stall counter',
    caption: 'Customer Product Enquiry',
    detail: 'VCCI Expo 2026, Vadodara',
  },
  {
    key: 'galleryExpo2026_catalogue',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-catalogue.webp',
    alt: 'Visitor holding a Transpower brochure while talking at the expo',
    caption: 'Product Brochure Review',
    detail: 'VCCI Expo 2026, Vadodara',
  },
  {
    key: 'galleryExpo2026_counter_discussion',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-counter-discussion.webp',
    alt: 'People talking across the counter with Transpower brochures open in front of them',
    caption: 'Product Range Discussion',
    detail: 'VCCI Expo 2026, Vadodara',
  },
  {
    key: 'galleryExpo2026_innomotics',
    category: 'expo',
    src: '/assets/images/expo/vcci-expo-2026-innomotics.webp',
    alt: 'Two people talking in front of the Innomotics motor display',
    caption: 'Innomotics Motor Display',
    detail: 'VCCI Expo 2026, Vadodara',
  },
  {
    key: 'galleryImage_17',
    category: 'team',
    src: '/assets/images/achievements/siemens-conference-fy23-winner.webp',
    alt: 'Transpower Technologies Pvt Ltd, Vadodara, announced as a winner on stage at the Siemens channel partner conference',
    caption: 'Siemens Partner Award Winner',
    detail: 'Siemens channel partner conference, FY23',
  },
  {
    key: 'galleryImage_18',
    category: 'team',
    src: '/assets/images/achievements/siemens-conference-fy23-team.webp',
    alt: 'Group with award trophies in front of the Siemens SI EP ChP Conference FY23 backdrop',
    caption: 'Siemens Partner Conference',
    detail: 'SI EP ChP Conference, FY23',
  },
  {
    key: 'galleryImage_19',
    category: 'team',
    src: '/assets/images/achievements/siemens-conference-fy23-trophy.webp',
    alt: 'Award trophy held beside the Siemens SI EP ChP Conference FY23 display',
    caption: 'Siemens Partner Award Trophy',
    detail: 'Siemens channel partner conference, FY23',
  },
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
    caption: 'Team at Transpower House',
    detail: 'Group photograph at our corporate headquarters',
  },
  {
    key: 'galleryImage_16',
    category: 'team',
    src: '/assets/images/gallery_team_planting.jpg',
    alt: 'Transpower team planting a tree sapling',
    caption: 'Tree Plantation Drive',
    detail: 'Contributing to sustainability and environment',
  },
];
