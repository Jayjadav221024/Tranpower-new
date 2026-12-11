/* Motor brands — one landing page each, at /product/<id>.

   Array order is the display order on the Motors page, in the Products menu
   and in the brand switcher on each brand page.

   Each page shows that brand only, with a brochure download and no price
   list (the business quotes on request). A brand whose `brochure` is null
   shows "Brochure on request" until the manufacturer's PDF arrives: drop the
   file in public/assets/ and set the path here.

   Innomotics replaces the old "Siemens Motor" label (Siemens' low-voltage
   motor business now trades as Innomotics). The old /product/siemens-motor
   URL still works — see MOTOR_BRAND_ALIASES.

   CG Power is the company that used to trade as Crompton Greaves; the existing
   Crompton Greaves industrial range, logo and brochure moved to it. Crompton
   (Crompton Greaves Consumer Electricals) is listed separately.

   `ranges` is the product list the Transpower team supplied (Dec 2026), shown
   on each brand page under "range we supply" and summarised on the Motors
   page. Each entry is { group, items }; a null group is a flat list. An item
   is a name, or { name, brochure, catalogue } to give that range its own PDF
   downloads (either key may be left out).
   A brand without `ranges` falls back to the generic MOTOR_TYPES cards. */

/* What every brand page lists under "Motor types". */
export const MOTOR_TYPES = [
  { code: 'IE2', title: 'IE2 High Efficiency', desc: 'Three-phase induction motors for general industrial duty.' },
  { code: 'IE3', title: 'IE3 Premium Efficiency', desc: 'Lower running cost on pumps, fans and compressors that run all day.' },
  { code: 'IE4', title: 'IE4 Super Premium', desc: 'The highest efficiency class, for continuous-duty loads.' },
  { code: 'EE', title: 'Energy-Efficient Motors', desc: 'Selected to cut power consumption on new and retrofit drives.' },
];

export const MOTOR_BRANDS = [
  {
    id: 'innomotics-motor',
    name: 'Innomotics',
    title: 'Innomotics Motors (Siemens Motors)',
    formerly: 'formerly Siemens motors',
    logo: '/assets/images/brand_innomotics.png',
    image: '/assets/images/motor_siemens_3d.png',
    brochure: '/assets/siemens_innomotics_motors.pdf',
    types: ['IE2', 'IE3', 'IE4', 'EE'],
    desc: 'Innomotics low-voltage motors — the former Siemens motor range — with high protection degrees, robust cast-iron housings and efficient cooling. Built to international standards, with multiple mounting options for demanding plant environments.',
    ranges: [
      {
        group: null,
        /* Brochures: Innomotics' June 2026 1LE7 PDFs and the 1MB7 brochure
           (Oct 2025) and catalogue (July 2026), sent by the Transpower team in
           Dec 2026. The IE3 & IE4 brochure covers both classes; IE4 also has
           its own. Crane duty was added with its brochure. */
        items: [
          { name: 'IE2 Efficiency Safe Area Motor', brochure: '/assets/innomotics_1le7_ie2_severe_duty.pdf' },
          { name: 'IE3 Efficiency Safe Area Motor', brochure: '/assets/innomotics_1le7_ie3_ie4_severe_duty.pdf' },
          { name: 'IE4 Efficiency Safe Area Motor', brochure: '/assets/innomotics_1le7_ie4_severe_duty.pdf' },
          { name: 'Crane Duty Motors 1LE7 – IE2 (S4 duty)', brochure: '/assets/innomotics_1le7_crane_duty.pdf' },
          {
            name: 'Flameproof Motors 1MB7 – IE3',
            brochure: '/assets/innomotics_1mb7_ie3_flameproof_brochure.pdf',
            catalogue: '/assets/innomotics_1mb7_flameproof_catalogue.pdf',
          },
          { name: 'Aluminium Housing 1LE7 – IE2', brochure: '/assets/innomotics_1le7_aluminium_housing.pdf' },
          { name: 'Aluminium Housing 1LE7 – IE3', brochure: '/assets/innomotics_1le7_aluminium_housing.pdf' },
          '1PQ0 Series IE3 & IE4 – separately cooled converter-duty motors for constant-torque applications',
          '1LA8 N-Compact Motors – IE3',
        ],
      },
    ],
    specs: {
      'Frame Size': '56 to 450',
      'Output Rating': '0.09 kW to 1000 kW',
      'Efficiency Class': 'IE2, IE3, IE4',
      'Protection Degree': 'IP55 / IP56 / IP65',
      'Mounting': 'Foot (B3), Flange (B5), Face (B14)',
    },
  },
  {
    id: 'cg-power-motor',
    name: 'CG Power',
    title: 'CG Power Motors',
    formerly: 'formerly Crompton Greaves',
    logo: '/assets/images/brand_crompton.png',
    image: '/assets/images/motor_crompton_3d.jpg',
    brochure: '/assets/crompton_motors.pdf',
    types: ['IE2', 'IE3', 'IE4', 'EE'],
    desc: 'CG Power three-phase induction motors with strong cast-iron housings and high degrees of protection. Totally enclosed fan-cooled designs that give reliable, energy-efficient service across industrial applications.',
    ranges: [
      {
        group: 'Safe Area Motors',
        items: [
          'IE2 Efficiency Safe Area Motor',
          'IE3 Efficiency Safe Area Motor',
          'IE4 Efficiency Safe Area Motor',
          'High Efficiency Motors – IE2 Aluminium',
          'Premium Efficiency Motors – IE3 Aluminium',
          'Next Generation IE3 & IE4 General Purpose Safe Area Motors',
        ],
      },
      {
        group: 'Hazardous Area Motors',
        items: [
          'IE2 Efficiency Flameproof Motor',
          'IE3 Efficiency Flameproof Motor',
          'Super Premium Efficiency Flameproof Motors – IE4',
        ],
      },
      {
        group: 'DC & Slip Ring Motors',
        items: ['DC Motors', 'Slip Ring Motors'],
      },
    ],
    specs: {
      'Frame Size': '63 to 355',
      'Output Rating': '0.18 kW to 315 kW',
      'Efficiency Class': 'IE2, IE3, IE4',
      'Enclosure': 'Totally Enclosed Fan Cooled (TEFC)',
      'Applicable Standards': 'IS 12615, IEC 60034-30',
    },
  },
  {
    id: 'abb-motor',
    name: 'ABB',
    title: 'ABB Motors',
    logo: '/assets/images/brand_abb.svg',
    image: '/assets/images/motor_hero_photo.webp',
    brochure: null,
    types: ['IE2', 'IE3', 'IE4', 'EE'],
    desc: 'ABB low-voltage three-phase induction motors for process and general-purpose duty, available across the IE2, IE3 and IE4 efficiency classes. Tell us the rating and mounting you need and our motors desk will confirm the right frame.',
    ranges: [
      {
        group: 'Safe Area Motors',
        items: [
          'M2BAN Series – IE2',
          'M2BAX Series – IE2',
          'M2BAX Series – IE3',
          'M2BAX Series – IE4',
        ],
      },
      {
        group: 'Hazardous Area Motors',
        items: [
          'M2JAP Series – IE2',
          'M2JAP Series – IE3',
          'M2JAP Series – IE4',
        ],
      },
    ],
    specs: {
      'Motor Type': 'Three-phase induction',
      'Efficiency Class': 'IE2, IE3, IE4',
      'Range': 'Energy-efficient & general-purpose',
    },
  },
  {
    id: 'hindustan-motor',
    name: 'Hindustan',
    title: 'Hindustan Electric Motors',
    logo: '/assets/images/brand_hindustan.png',
    image: '/assets/images/motor_hindustan_3d.png',
    brochure: '/assets/hindustan_motors.pdf',
    types: ['IE2', 'IE3', 'IE4', 'EE'],
    desc: 'Hindustan Electric Motors (HEM) are known for durability and high protection levels. Cast-iron housings and efficient cooling make them a fit for continuous industrial duty, with versatile mounting options.',
    ranges: [
      {
        group: 'Safe Area Motors',
        items: [
          'IE2 Efficiency Safe Area Motor',
          'IE3 Efficiency Safe Area Motor',
          'IE4 Efficiency Safe Area Motor',
          'Two-Speed Induction Motors',
          'Cooling Tower Induction Motors',
          'Crane & Hoist Duty Squirrel Cage Induction Motors – IE2',
        ],
      },
      {
        group: 'Hazardous Area Motors',
        items: [
          'IE2 Efficiency Flameproof Motor',
          'IE3 Efficiency Flameproof Motor',
        ],
      },
    ],
    specs: {
      'Frame Size': '63 to 400',
      'Output Rating': '0.12 kW to 315 kW',
      'Body Material': 'FG200 Cast Iron',
      'Duty Cycle': 'S1 Continuous Duty',
      'Insulation Class': 'Class F with Class B temperature rise',
    },
  },
  {
    id: 'rotomotive-motor',
    name: 'Rotomotive',
    title: 'Rotomotive Motors & Industrial Gearboxes',
    logo: '/assets/images/brand_rotomotive.png',
    image: '/assets/images/motor_hero_photo.webp',
    brochure: null,
    types: ['IE2', 'IE3', 'IE4'],
    desc: 'Rotomotive three-phase induction motors for safe and hazardous areas, from IE2 to IE4, together with Rotomotive’s industrial gearbox series. Tell us the rating, duty and mounting and our motors desk will match the motor and gearbox to your drive.',
    ranges: [
      {
        group: 'Safe Area Motors',
        items: [
          'IE2 Efficiency Safe Area Motor',
          'IE3 Efficiency Safe Area Motor',
          'IE4 Efficiency Safe Area Motor',
        ],
      },
      {
        group: 'Hazardous Area Motors',
        items: ['REVVO Exd Series Flameproof Motors'],
      },
      {
        group: 'Industrial Gearboxes',
        items: [
          'QUBO – Worm Gearboxes',
          'MAGNUS – In-Line Helical Gearboxes',
          'BEVOX – Heli-Bevel Gearboxes',
          'STON – Parallel Shaft Helical Gearboxes',
          'ENDURO – Bevel Helical Gearboxes',
        ],
      },
    ],
    specs: {
      'Motor Type': 'Three-phase induction',
      'Efficiency Class': 'IE2, IE3, IE4',
      'Hazardous Area': 'REVVO Exd flameproof series',
      'Gearbox Series': 'QUBO, MAGNUS, BEVOX, STON, ENDURO',
    },
  },
  {
    id: 'crompton-motor',
    name: 'Crompton',
    title: 'Crompton Motors',
    logo: '/assets/images/brand_crompton_consumer.jpg',
    image: '/assets/images/motor_hero_photo.webp',
    brochure: null,
    types: ['IE2', 'IE3', 'EE'],
    desc: 'Crompton three-phase induction and energy-efficient motors for pumps, fans, blowers and general machinery. Our motors desk will match the rating, frame and efficiency class to your application.',
    specs: {
      'Motor Type': 'Three-phase induction',
      'Efficiency Class': 'IE2, IE3',
      'Range': 'Energy-efficient & general-purpose',
    },
  },
];

/* Old URLs that now land on a brand page. */
export const MOTOR_BRAND_ALIASES = {
  'siemens-motor': 'innomotics-motor',
};

export const findMotorBrand = (id) =>
  MOTOR_BRANDS.find((b) => b.id === (MOTOR_BRAND_ALIASES[id] || id)) || null;
