import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BadgeCheck, Download } from 'lucide-react';
import { publicApi, assetUrl } from '../api/client';
import SEO from '../components/common/SEO';
import SEOKeywordsBlock from '../components/common/SEOKeywordsBlock';
import RfqForm from '../components/site/RfqForm';
import { requestQuote } from '../utils/quote';
import { rfqProductForPath } from '../data/products';
import MotorBrandPage from './MotorBrandPage';
import { MOTOR_BRANDS, findMotorBrand } from '../data/motorBrands';
import { LV_CONTROL_PRODUCTS } from '../data/lvControlProducts';
import { LV_DISTRIBUTION_PRODUCTS } from '../data/lvDistributionProducts';
import { SINOPLUS_PRODUCTS } from '../data/sinoplusProducts';
import { ELECTRICAL_INSTALLATION_PRODUCTS } from '../data/electricalInstallationProducts';
import '../styles/lv-control-range.css';

/* Siemens switchgear pages that show a product-range grid below the main
   product block, keyed by /product/:id. */
const LV_RANGES = {
  control: { eyebrow: 'Siemens Low Voltage Control', items: LV_CONTROL_PRODUCTS },
  distribution: { eyebrow: 'Siemens Low Voltage Power Distribution', items: LV_DISTRIBUTION_PRODUCTS },
  sinova: { eyebrow: 'Siemens Sinoplus', items: SINOPLUS_PRODUCTS },
  mcb: { eyebrow: 'Siemens Electrical Installation', items: ELECTRICAL_INSTALLATION_PRODUCTS },
};

/* Emoji are drawn differently on every device; text saved in the CMS may
   still start with one. */
const stripEmoji = (text = '') =>
  String(text).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]\u{FE0F}?\s*/gu, '').trim();

const PRODUCT_DEFAULTS = {
  'cable-trays': {
    title: 'FRP Cable Trays',
    category: 'Cable Management',
    badge: 'Non-Conductive',
    feature1: 'Corrosion Proof',
    feature2: 'Non-Conductive',
    feature3: 'UV Stabilised',
    feature4: 'Flame Retardant',
    benefit1: 'Zero Sparking',
    benefit2: 'Anti-Slip',
    benefit3: 'Long Life',
    benefit4: 'Easy Install',
    detailsText: 'Non-conductive ladder and perforated trough cable management trays engineered for high-voltage power stations and marine offshore platforms.',
    benefitsText: 'Provides zero short-circuit risks, runs maintenance-free, and handles high physical load and spans in highly corrosive zones.',
    useText: 'Commonly utilized in chemical walkways, oil & gas decks, electrical substations, and coastal installations.',
    productImage: '/assets/images/cable_tray_product.webp'
  },
  'gear-boxes': {
    title: 'Industrial Gear Boxes',
    category: 'Power Transmission',
    badge: 'High-Torque',
    feature1: 'High Torque',
    feature2: 'Helical & Bevel',
    feature3: 'Cast Iron Body',
    feature4: 'Low Maintenance',
    benefit1: 'Helical Gears',
    benefit2: 'Smooth Run',
    benefit3: 'Heavy Load',
    benefit4: 'Compact Fit',
    detailsText: 'High-torque helical, bevel, worm, and planetary gearmotors designed for continuous heavy-duty industrial drives and conveyors.',
    benefitsText: 'Engineered for high power transmission efficiency. Rugged housing options built for harsh industrial atmospheres.',
    useText: 'Widely used in mining conveyors, chemical mixers, water treatment drives, and material handling systems.',
    productImage: '/assets/images/gearboxes_product.webp'
  },
  'switchgears': {
    title: 'Switchgear',
    category: 'Power Distribution',
    badge: 'High-Voltage',
    feature1: 'Tested Safety',
    feature2: 'ACB & MCCB',
    feature3: 'Modular Panels',
    feature4: 'Arc Resistant',
    benefit1: 'Fast Break',
    benefit2: 'Thermal Sensor',
    benefit3: 'Solid Enclosure',
    benefit4: 'Busbar System',
    detailsText: 'Industrial circuit breakers, motor control centers (MCC), contactors, and power distribution switchgears for plant electrical safety.',
    benefitsText: 'Fully compliant with IEC safety standards to guard critical factory machinery.',
    useText: 'Installed in main substations, plant control rooms, and commercial power supply grids.',
    productImage: '/assets/images/switchgears_product.webp'
  },
  'molded-gratings': {
    title: 'Molded FRP Gratings',
    category: 'FRP Composites',
    badge: 'Structural',
    feature1: 'Grit Top Grip',
    feature2: 'Acid Proof',
    feature3: 'Bidirectional',
    feature4: 'Rust Free',
    benefit1: 'Slip Resistant',
    benefit2: 'Long Lifespan',
    benefit3: 'Low Weight',
    benefit4: 'Fire Safe',
    detailsText: 'Bi-directional strength molded fiberglass mesh panels for chemical plant walkways, trench covers, and platform flooring.',
    benefitsText: 'Features quartz-grit anti-slip top coat. Lightweight panels cut and install on site with zero hot-work permits required.',
    useText: 'Ideal for refinery walkways, drainage trench covers, access stairs, and water treatment decks.',
    productImage: '/assets/images/hero_frp_grating.webp'
  },
  'electric-motors': {
    title: 'Electric Motors',
    category: 'Rotating Equipment',
    badge: 'Authorized Dealer',
    feature1: 'Three-Phase',
    feature2: 'Standard Frames',
    feature3: 'Induction Type',
    feature4: 'Enclosed Frame',
    benefit1: 'Energy Saving',
    benefit2: 'Low Vibration',
    benefit3: 'Long Bearing Life',
    benefit4: 'Wide Frame Range',
    detailsText: 'Three-phase induction and energy-efficient motors supplied as an authorised channel partner for Siemens, Crompton Greaves, Innomotics, Hindustan Electric Motors and Rotomotive.',
    benefitsText: 'Induction motor frames cut running costs on continuous-duty loads, with designs suitable for demanding chemical and engineering applications.',
    useText: 'Driving pumps, compressors, conveyors, agitators, fans and blowers across chemical, textile, water treatment and engineering plants.',
    productImage: '/assets/images/gearboxes_product.webp'
  },
  'meniscus-top': {
    title: 'Meniscus Top FRP Grating',
    category: 'FRP Composites',
    badge: 'Slip Resistant',
    feature1: 'Concave Top',
    feature2: 'Corrosion Free',
    feature3: 'Lightweight',
    feature4: 'Low Maintenance',
    benefit1: 'Slip Resistant',
    benefit2: 'Long Life',
    benefit3: 'Acid Resistant',
    benefit4: 'Bidirectional',
    detailsText: "Transpower's Meniscus Top FRP Gratings feature a concave slip-resistant surface designed specifically for wet, chemical, and oily environments. They deliver durable, low-maintenance performance for industrial walkways and drainage spans.",
    benefitsText: 'Excellent resistance to industrial acids, non-conductive property for high-voltage zones, and fast field installation without welding.',
    useText: 'Walkways, stairs, and chemical processing plants.',
    productImage: '/assets/images/grating_meniscus_3d.jpg'
  },
  'grit-top': {
    title: 'Grit Top FRP Grating',
    category: 'FRP Composites',
    badge: 'Coarse Texture',
    feature1: 'Quartz Grit',
    feature2: 'R13 Slip Rating',
    feature3: 'Impact Proof',
    feature4: 'Fire Retardant',
    benefit1: 'Ultimate Grip',
    benefit2: 'Rugged Wear',
    benefit3: 'Chemical Proof',
    benefit4: 'High Strength',
    detailsText: "Grit Top FRP Gratings embed quartz grit into the surface resin matrix to provide maximum traction. They offer a highly durable traction grip for oily decks, wastewater plants, and marine environments.",
    benefitsText: 'Provides robust slip safety meeting R13 standards, remains completely rust-proof in saltwater zones, and resists mechanical impacts.',
    useText: 'Offshore oil platforms, marine docks, refinery flooring, and wastewater treatment platforms.',
    productImage: '/assets/images/grating_grit_3d.jpg'
  },
  'chequered-plate': {
    title: 'Chequered Plate FRP Grating',
    category: 'FRP Composites',
    badge: 'Laminated Flat Top',
    feature1: 'Solid Surface',
    feature2: 'Diamond Pattern',
    feature3: 'Gas/Odour Seal',
    feature4: 'Corrosion Proof',
    benefit1: 'Debris Guard',
    benefit2: 'Non-Corrosive',
    benefit3: 'No Denting',
    benefit4: 'Odor Containment',
    detailsText: "Chequered Plate FRP Gratings combine a standard molded grid with a solid laminated top sheet. Designed for inspection channels, loading platforms, and walkways requiring a completely closed floor.",
    benefitsText: 'Prevents tools or small debris from falling through, contains industrial chemical vapors, and provides a dry diamond tread walkway surface.',
    useText: 'Trench covers, inspection hatches, chemical storage zones, and pedestrian loading platforms.',
    productImage: '/assets/images/grating_chequered_3d.jpg'
  },
  'ladder-tray': {
    title: 'Ladder Type Cable Tray',
    category: 'Cable Management',
    badge: 'High Load Span',
    feature1: 'Side Rail Structure',
    feature2: 'High Rung Load',
    feature3: 'UV Stabilised',
    feature4: 'Non-Conductive',
    benefit1: 'Zero Sparking',
    benefit2: 'Thermal Release',
    benefit3: 'Corrosion Free',
    benefit4: 'High Stability',
    detailsText: 'FRP ladder type cable trays are built with rigid composite side profiles and rungs. They provide outstanding mechanical stability to route large, heavy high-voltage power cables in chemical plants.',
    benefitsText: 'Ensures zero short-circuit risks, allows natural heat dissipation from cables, and operates without oxidation in acidic coastal zones.',
    useText: 'Chemical processing units, power plants, and oil rigs.',
    productImage: '/assets/images/cabletray_ladder_3d.jpg'
  },
  'perforated-tray': {
    title: 'Perforated Cable Tray',
    category: 'Cable Management',
    badge: 'Air Flow Pattern',
    feature1: 'Precision Punched',
    feature2: 'Air Ventilation',
    feature3: 'Lightweight Build',
    feature4: 'Easy Cable Tie',
    benefit1: 'Heat Release',
    benefit2: 'No Moisture',
    benefit3: 'Simple Cut',
    benefit4: 'Neat Routing',
    detailsText: 'Perforated cable trays provide a lightweight, ventilating path for control and communication cabling. Features structured air-flow patterns for cooling and drainage.',
    benefitsText: 'Minimizes heat buildup around instrumentation cables, avoids moisture trap zones, and installs easily around complex plant designs.',
    useText: 'Control panels, instrumentation lines, server racks, and automation control rooms.',
    productImage: '/assets/images/cabletray_perforated_3d.jpg'
  },
  'distribution': {
    title: 'Low Voltage Power Distribution Products',
    category: 'Power Distribution',
    badge: 'Main Intake',
    feature1: 'IEC Compliant',
    feature2: 'Modular Panels',
    feature3: 'ACB Support',
    feature4: 'High Short-Circuit',
    benefit1: 'Overload Safety',
    benefit2: 'Easy Busbar Fit',
    benefit3: 'Modbus Support',
    benefit4: 'Arc Protection',
    detailsText: 'Designed for incoming plant electrical feeds, low voltage distribution panels organize main Air Circuit Breakers (ACB) and sub-distribution units.',
    benefitsText: 'Provides reliable overcurrent safety limits, supports plant automation monitoring via Modbus, and ensures long-life substation durability.',
    useText: 'Electrical sub-stations, factory intake boards, and main industrial panels.',
    productImage: '/assets/images/switchgear_distribution_3d.png'
  },
  'control': {
    title: 'Low Voltage Control Products',
    category: 'Power Control',
    badge: 'Motor Protection',
    feature1: 'Relays & Relays',
    feature2: 'MPCB Systems',
    feature3: 'Wide Voltage',
    feature4: 'Tested Safety',
    benefit1: 'Fast Trip Release',
    benefit2: 'Thermal Sensor',
    benefit3: 'Long Contact Life',
    benefit4: 'Compact Fit',
    detailsText: 'Low voltage control products protect critical plant motors. Features contactors, thermal overload relays, and Motor Protection Circuit Breakers (MPCB).',
    benefitsText: 'Safeguards industrial motors from single-phasing or overload damage, and guarantees millions of trouble-free operations.',
    useText: 'Motor Control Centers (MCC), pump houses, and machine automation desks.',
    productImage: '/assets/images/switchgear_control_3d.png'
  },
  'mcb': {
    title: 'Electrical Installation Products',
    category: 'Circuit Protection',
    badge: 'Miniature Breaker',
    feature1: 'Multiple Poles',
    feature2: 'Trip Curve B/C/D',
    feature3: 'IS/IEC Certified',
    feature4: 'RoHS Compliant',
    benefit1: 'Short Circuit Cut',
    benefit2: 'Finger Safe',
    benefit3: 'Quick Din Mount',
    benefit4: 'Green Build',
    detailsText: 'Miniature Circuit Breakers (MCB) offer reliable protection for electrical wiring and terminal machinery against overload and short-circuits.',
    benefitsText: 'Provides fast short-circuit breaking capacity, simple Din-rail mounting, and fully finger-safe connection terminals.',
    useText: 'Lighting circuits, control panel branch circuits, and auxiliary equipment runs.',
    productImage: '/assets/images/switchgear_mcb_3d.png'
  },
  'sinova': {
    title: 'Sinoplus Products',
    category: 'Siemens Partner Line',
    badge: 'Siemens Technology',
    feature1: 'Siemens Partnered',
    feature2: 'ACB to 4000A',
    feature3: 'MCCB to 630A',
    feature4: 'Fused Protections',
    benefit1: 'Cost Effective',
    benefit2: 'Global Standard',
    benefit3: 'Easy Select',
    benefit4: 'Reliable Life',
    detailsText: 'The Sinoplus range represents Siemens partnered electrical protection. Provides robust, cost-effective ACBs, MCCBs, and load break switches for commercial utilities.',
    benefitsText: 'Delivers trusted Siemens engineering performance at optimized pricing, with easy integration brackets.',
    useText: 'Commercial distribution lines, machinery feeds, and infrastructure projects.',
    productImage: '/assets/images/switchgear_sinova_3d.png'
  },
  'robus-gearbox': {
    title: 'Rotomotive ROBUS Helical Gear Box',
    category: 'Power Transmission',
    badge: 'Helical Series',
    feature1: 'Cast Iron Housing',
    feature2: 'Monobloc Body',
    feature3: 'Synthetic Oil',
    feature4: 'IEC Flange',
    benefit1: 'Up to 4300 Nm',
    benefit2: 'Lifetime Lube',
    benefit3: '0.5 to 425 hp',
    benefit4: 'Extreme Durability',
    detailsText: "The Rotomotive ROBUS helical gearbox series features a rigid cast iron monobloc body, base, and flange, providing extreme durability. Capacity runs up to 4300 Nm with output power ranging from 0.5 to 425 hp.",
    benefitsText: 'Pre-filled with synthetic oil for lifetime lubrication, detachable output flange options for modular use, and hollow output shaft.',
    useText: 'Mining conveyors, industrial mixers, wastewater agitators, and crane drives.',
    productImage: '/assets/images/gearbox_rotomotive_3d.jpg'
  },
  'qubo-gearbox': {
    title: 'Rotomotive QUBO Worm Gear Box',
    category: 'Power Transmission',
    badge: 'Worm Series',
    feature1: 'Sizes 25 to 150',
    feature2: 'Aluminium 25-90',
    feature3: 'Cast Iron 110-150',
    feature4: 'Flexible Mounting',
    benefit1: 'Compact Fit',
    benefit2: 'Maintenance Free',
    benefit3: 'Smooth Operation',
    benefit4: 'Modular Ratios',
    detailsText: "The Rotomotive QUBO worm gearbox series is available in sizes 25 to 150. Constructed with die-cast aluminium for sizes 25-90 and cast iron for sizes 110-150. Highly compact and modular.",
    benefitsText: 'Maintenance-free sizes 30 to 90 pre-filled with synthetic oil, mineral oil configurations for sizes 110-150, and flexible mounting options.',
    useText: 'Conveyor belts, packaging machines, printing presses, and small-scale mixers.',
    productImage: '/assets/images/gearbox_rotomotive_3d.jpg'
  }
};

/* Every product page ends with the quote form, opened on this page's
   product category (RfqForm reads it from the URL). */
export default function ProductPage() {
  const { id } = useParams();
  const brand = findMotorBrand(id);
  return (
    <>
      {brand ? <MotorBrandPage brand={brand} /> : <ProductPageBody id={id} />}
      <RfqForm />
    </>
  );
}

function ProductPageBody({ id }) {
  const productKey = id || 'cable-trays';
  const defaultData = PRODUCT_DEFAULTS[productKey] || PRODUCT_DEFAULTS['cable-trays'];

  const [data, setData] = useState(defaultData);
  const [activeQty, setActiveQty] = useState('2');
  const [purchaseTypeState, setPurchaseTypeState] = useState('once');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    // Reset state to default first on product key swap
    setData(defaultData);
    
    // Fetch overrides from backend for this specific product key
    publicApi.getPageContent(`productpage_${productKey}`)
      .then(res => {
        if (res && res.content) {
          setData(prev => ({ ...prev, ...res.content }));
        }
      })
      .catch(() => {});
  }, [productKey]);

  const getFullImageUrl = (path) => assetUrl(path);

  const pageKey = `productpage_${productKey}`;

  /* Siemens switchgear, in the client's order: Low Voltage Control, Low
     Voltage Power Distribution, Sinoplus, Electrical Installation. The `id`s
     are /product/:id routes and CMS keys (productpage_<id>), so they stay as
     they were even where a title changed ('mcb' is now Electrical
     Installation Products). The Control and Power Distribution descriptions
     used to be swapped; each now describes its own range. */
  const SWITCHGEAR_SUB_PRODUCTS = [
    {
      id: 'control',
      title: 'Low Voltage Control Products',
      desc: 'Siemens low voltage control products keep your motors and machines running safely. From versatile contactors and overload relays to motor protection circuit breakers (MPCBs), we offer complete motor-starter solutions — and the SIMOCODE smart motor management system adds monitoring, protection and control in one device.',
      image: '/assets/images/switchgear_control_3d.png',
      specs: {
        'Device Type': 'Power & vacuum contactors, overload relays, MPCBs, starters, soft starters, SIMOCODE, safety relays, capacitors',
        'Operating Voltage': 'Up to 690 V AC',
        'Mechanical Life': 'Up to 10 million operations',
        'Coil Types': 'Wide range AC/DC operating coils',
        'Application': 'Motor control centers (MCC), process automation boards'
      }
    },
    {
      id: 'distribution',
      title: 'Low Voltage Power Distribution Products',
      desc: 'Siemens low voltage power distribution products protect the main intake and feeders of your plant. Air circuit breakers (ACBs) and moulded case circuit breakers (MCCBs) safeguard low-voltage systems against overload and short circuits, with intelligent releases for monitoring.',
      image: '/assets/images/switchgear_distribution_3d.png',
      specs: {
        'Device Type': 'ACBs, MCCBs, changeover switches, SDFs, HRC fuses, control & emergency stop switches, PAC meters',
        'Current Rating': '630 A to 6300 A (ACB)',
        'Breaking Capacity': 'Up to 150 kA',
        'Standard': 'IEC 60947-2 compliant',
        'Releases': 'Microprocessor-based releases (Modbus/Profibus support)',
        'Application': 'Main power intake, heavy-duty industrial substations'
      }
    },
    {
      id: 'sinova',
      title: 'Sinoplus Products',
      desc: 'The Siemens Sinoplus range offers cost-effective electrical protection: MCCBs from 16 A to 630 A, ACBs for industrial applications up to 4000 A, load break switches for manual circuit switching, control switches, energy management systems, and fuses for overcurrent protection.',
      image: '/assets/images/switchgear_sinova_3d.png',
      specs: {
        'Brand Line': 'Siemens Sinoplus range',
        'MCCB Rating': '16 A to 630 A',
        'ACB Rating': 'Up to 4000 A',
        'Trip Units': 'Thermal-magnetic & electronic options',
        'Application': 'Cost-effective commercial & factory electrical distribution'
      }
    },
    {
      id: 'mcb',
      title: 'Electrical Installation Products',
      desc: 'Siemens electrical installation products protect the final circuits of a building or plant: miniature circuit breakers (MCBs) with ISI marking, multiple pole options and high breaking capacity, plus residual-current protection, isolators and distribution boards. RoHS compliant.',
      image: '/assets/images/switchgear_mcb_3d.png',
      specs: {
        'Range': 'MCBs, RCCBs, RCBOs, isolators, distribution boards',
        'MCB Poles': 'SP, DP, TP, FP (1P, 2P, 3P, 4P)',
        'Trip Curves': 'B, C and D curves',
        'Rated Current': '0.5 A to 125 A',
        'Breaking Capacity': 'Up to 15 kA',
        'Standards': 'IS/IEC 60898-1 certified, CE & RoHS marked'
      }
    }
  ];

  /* One row per brand on the Motors page; "More details" opens that brand's
     own landing page (MotorBrandPage). Data lives in data/motorBrands.js. */
  const MOTOR_SUB_PRODUCTS = MOTOR_BRANDS.map((b) => ({
    id: b.id,
    title: b.title,
    desc: b.desc,
    image: b.image,
    downloadUrl: b.brochure,
  }));

  // Specifications and details for each gearbox sub-product
  const GEARBOX_SUB_PRODUCTS = [
    {
      id: 'robus-gearbox',
      title: 'Rotomotive ROBUS Helical Gear Box',
      desc: "The ROBUS series helical gearboxes are designed with a rigid cast iron monobloc body, base, and flange, ensuring extreme durability. Pre-filled with long-life synthetic oil for lifetime maintenance-free operation. Modular design with detachable output flange and hollow shaft allows versatile B2B applications.",
      image: '/assets/images/gearbox_rotomotive_3d.jpg',
      buttonLabel: 'Download Brochure',
      downloadUrl: '/assets/rotomotive_qubo_gearboxes.pdf',
      specs: {
        'Series Type': 'ROBUS Helical Gearmotor Series',
        'Torque Capacity': 'Up to 4300 Nm',
        'Output Power': '0.5 to 425 hp',
        'Housing Material': 'Monobloc Cast Iron housing',
        'Lubrication': 'Long-life synthetic oil (Pre-filled)',
        'Key Specs': 'Detachable output flange, hollow shaft, full plug set'
      }
    },
    {
      id: 'qubo-gearbox',
      title: 'Rotomotive QUBO Worm Gear Box',
      desc: "The QUBO series worm gearboxes are compact, modular power transmission drives. Available in sizes 25 to 150. Housing configurations use die-cast aluminium for sizes 25-90 and cast iron for sizes 110-150. Pre-lubricated with synthetic oil for sizes 30-90 (maintenance-free) and mineral oil for sizes 110-150.",
      image: '/assets/images/gearbox_rotomotive_3d.jpg',
      buttonLabel: 'Download Brochure',
      downloadUrl: '/assets/rotomotive_qubo_gearboxes.pdf',
      specs: {
        'Series Type': 'QUBO Worm Gear Box',
        'Sizes Range': 'Sizes 25 to 150',
        'Housing (25-90)': 'Die-cast Aluminium (Lightweight & compact)',
        'Housing (110-150)': ' FG200 Cast Iron',
        'Lubrication (30-90)': 'Synthetic oil (Maintenance-free)',
        'Lubrication (110-150)': 'Mineral oil',
        'Mounting': 'Flexible foot, shaft, and output flange configurations'
      }
    }
  ];

  if (productKey === 'gear-boxes') {
    return (
      <>
        <SEO 
          title="Industrial Gear Boxes - Helical ROBUS & Worm QUBO Series" 
          description="Heavy-duty industrial gearboxes from Rotomotive. Helical ROBUS cast iron gearboxes and Worm QUBO series." 
          keywords="Gear Boxes, industrial gearboxes, Rotomotive, ROBUS series, QUBO series, B2B gearboxes Vadodara"
        />

        {/* Top Dark Header */}
        <div style={{ background: '#2c2d30', padding: '3.5rem 1.5rem', marginTop: '4.8rem' }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center' }}>
            <h1 style={{ color: '#ffffff', fontSize: '2.2rem', margin: 0, fontWeight: '700', letterSpacing: '0.5px' }}>Industrial Gear Boxes</h1>
          </div>
        </div>

        {/* Main Products Grid */}
        <div className="container" style={{ padding: '4rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '5rem' }}>
          {GEARBOX_SUB_PRODUCTS.map((prod, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={prod.id} 
                className="gearbox-product-row"
                style={{ 
                  display: 'flex', 
                  flexDirection: isEven ? 'row' : 'row-reverse', 
                  alignItems: 'center', 
                  gap: '4rem',
                  flexWrap: 'wrap'
                }}
              >
                {/* Description Column */}
                <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                    {prod.title}
                  </h2>
                  <p style={{ fontSize: '0.94rem', lineHeight: '1.6', color: 'var(--text-muted)', margin: 0 }}>
                    {prod.desc}
                  </p>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {prod.downloadUrl && (
                      <a 
                        href={prod.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="btn btn-primary"
                        style={{ 
                          background: 'transparent', 
                          color: 'var(--accent-orange)', 
                          border: '2px solid var(--accent-orange)', 
                          padding: '0.75rem 1.5rem', 
                          borderRadius: '6px', 
                          fontWeight: '700',
                          fontSize: '0.88rem',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          textDecoration: 'none'
                        }}
                      >
                        <Download size={17} aria-hidden="true" />
                        Download Brochure
                      </a>
                    )}
                    <Link 
                      to={`/product/${prod.id}`}
                      className="btn btn-primary"
                      style={{ 
                        background: 'var(--accent-orange)', 
                        color: '#fff', 
                        border: 'none', 
                        padding: '0.75rem 1.8rem', 
                        borderRadius: '6px', 
                        fontWeight: '700',
                        fontSize: '0.88rem',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s',
                        boxShadow: '0 2px 4px rgba(217, 101, 59, 0.2)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        textDecoration: 'none'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-orange-deep)'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-orange)'}
                    >
                      Click for More Details
                    </Link>
                  </div>
                </div>

                {/* Image Showcase Column */}
                <div style={{ 
                  flex: '1 1 300px', 
                  display: 'flex', 
                  justifyContent: 'center',
                  background: '#f8fafc', 
                  border: '1px solid var(--border)', 
                  borderRadius: '16px', 
                  padding: '2.5rem',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                }}>
                  <img 
                    src={prod.image} 
                    alt={prod.title} 
                    loading="lazy"
                    decoding="async"
                    style={{ maxWidth: '100%', maxHeight: '300px', objectFit: 'contain' }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Overlay */}
        {selectedProduct && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.55)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '1rem'
          }}>
            <div style={{
              background: '#ffffff',
              borderRadius: '12px',
              width: '100%',
              maxWidth: '600px',
              boxShadow: '0 20px 25px -5px rgba(0,0,0,0.15)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              maxHeight: '90dvh'
            }}>
              {/* Modal Header */}
              <div style={{
                padding: '1.2rem 1.5rem',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#f8fafc'
              }}>
                <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  {selectedProduct.title}
                </h3>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5rem',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '0.2rem'
                  }}
                >
                  &times;
                </button>
              </div>

              {/* Modal Body */}
              <div style={{ padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: 'var(--accent-orange)', fontWeight: '800', textTransform: 'uppercase' }}>Product Specifications</h4>
                  <div style={{ border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}>
                    {Object.entries(selectedProduct.specs).map(([label, val], idx) => (
                      <div 
                        key={label} 
                        style={{ 
                          display: 'grid', 
                          gridTemplateColumns: '150px 1fr', 
                          padding: '0.75rem 1rem',
                          background: idx % 2 === 0 ? '#f8fafc' : '#ffffff',
                          borderBottom: idx < Object.entries(selectedProduct.specs).length - 1 ? '1px solid var(--border)' : 'none',
                          fontSize: '0.85rem'
                        }}
                      >
                        <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{label}</span>
                        <span style={{ color: 'var(--text-muted)' }}>{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: 'rgba(217, 101, 59, 0.05)', border: '1px solid rgba(217, 101, 59, 0.15)', padding: '1rem', borderRadius: '8px' }}>
                  <h4 style={{ margin: '0 0 0.3rem 0', fontSize: '0.9rem', color: 'var(--accent-orange-deep)', fontWeight: '800' }}>B2B Specification Inquiry</h4>
                  <p style={{ margin: '0 0 1rem 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Need a custom quote, technical datasheet, or drawing configuration for this product?
                  </p>
                  <button 
                    onClick={() => {
                      setSelectedProduct(null);
                      requestQuote(rfqProductForPath(`/product/${productKey}`));
                    }}
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '0.6rem', fontSize: '0.85rem', fontWeight: '700' }}
                  >
                    Request Technical Specification
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  // Specifications and details for each cable tray sub-product
  const CABLETRAY_SUB_PRODUCTS = [
    {
      id: 'ladder-tray',
      title: 'Ladder Type Cable Tray',
      desc: "Ladder-type cable trays are a robust and versatile solution for organizing and protecting cables in industrial and commercial settings. Designed with a rugged, ladder-like structure, these trays provide excellent support and stability for heavy cable loads, while also allowing for easy installation, modification and maintenance. Ideal for power distribution, communication and data transmission applications, ladder-type cable trays are a reliable choice for efficient cable management systems.",
      image: '/assets/images/cabletray_ladder_3d.jpg',
      specs: {
        'Tray Type': 'Ladder Type Cable Management',
        'Rung Spacing': '150mm / 250mm / 300mm',
        'Resin Grades': 'Vinyl Ester (high chemical resistance) / Isophthalic Polyester',
        'Side Rail Height': '50mm, 75mm, 100mm, 150mm',
        'Key Properties': 'Excellent heat dissipation, B2B heavy load capacity, UV-stabilized'
      }
    },
    {
      id: 'perforated-tray',
      title: 'Perforated Cable Tray',
      desc: "Perforated cable trays offer a lightweight, versatile and cost-effective solution for cable management. Featuring precision-punched holes for easy cable tie access and optimal airflow, these trays provide excellent ventilation, reducing heat buildup and moisture accumulation. Ideal for telecommunications, data centers and commercial applications, perforated cable trays combine strength, durability and aesthetic appeal, making them a popular choice for efficient cable routing and organization.",
      image: '/assets/images/cabletray_perforated_3d.jpg',
      specs: {
        'Tray Type': 'Perforated Trough/Channel Type',
        'Ventilation Holes': 'Precision-punched air flow patterns',
        'Material Thickness': '1.5mm to 3mm composite thickness',
        'Standard Width': '50mm to 1000mm options',
        'Key Applications': 'Data centers, telecommunication runs, instrument control cable routing'
      }
    }
  ];

  if (productKey === 'cable-trays') {
    return (
      <>
        <SEO 
          title="FRP Cable Trays - Ladder & Perforated Channel Trays" 
          description="High-performance fiberglass reinforced plastic (FRP/GRP) cable trays. Non-conductive, chemical resistant ladder and perforated trough trays." 
          keywords="FRP Cable Trays, ladder cable tray, perforated cable tray, GRP cable tray, B2B cable routing Vadodara"
        />

        {/* Top Dark Header */}
        <div style={{ background: '#2c2d30', padding: '3.5rem 1.5rem', marginTop: '4.8rem' }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center' }}>
            <h1 style={{ color: '#ffffff', fontSize: '2.2rem', margin: 0, fontWeight: '700', letterSpacing: '0.5px' }}>FRP Cable Trays</h1>
          </div>
        </div>

        {/* Main Products Grid */}
        <div className="container" style={{ padding: '4rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '5rem' }}>
          {CABLETRAY_SUB_PRODUCTS.map((prod, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={prod.id} 
                className="cabletray-product-row"
                style={{ 
                  display: 'flex', 
                  flexDirection: isEven ? 'row' : 'row-reverse', 
                  alignItems: 'center', 
                  gap: '4rem',
                  flexWrap: 'wrap'
                }}
              >
                {/* Description Column */}
                <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                    {prod.title}
                  </h2>
                  <p style={{ fontSize: '0.94rem', lineHeight: '1.6', color: 'var(--text-muted)', margin: 0 }}>
                    {prod.desc}
                  </p>
                  <div>
                    <Link 
                      to={`/product/${prod.id}`}
                      className="btn btn-primary"
                      style={{ 
                        background: 'var(--accent-orange)', 
                        color: '#fff', 
                        border: 'none', 
                        padding: '0.75rem 1.8rem', 
                        borderRadius: '6px', 
                        fontWeight: '700',
                        fontSize: '0.88rem',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s',
                        boxShadow: '0 2px 4px rgba(217, 101, 59, 0.2)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        textDecoration: 'none'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-orange-deep)'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-orange)'}
                    >
                      Click for More Details
                    </Link>
                  </div>
                </div>

                {/* Image Showcase Column */}
                <div style={{ 
                  flex: '1 1 300px', 
                  display: 'flex', 
                  justifyContent: 'center',
                  background: '#f8fafc', 
                  border: '1px solid var(--border)', 
                  borderRadius: '16px', 
                  padding: '2.5rem',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                }}>
                  <img 
                    src={prod.image} 
                    alt={prod.title} 
                    loading="lazy"
                    decoding="async"
                    style={{ maxWidth: '100%', maxHeight: '300px', objectFit: 'contain' }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Overlay */}
        {selectedProduct && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.55)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '1rem'
          }}>
            <div style={{
              background: '#ffffff',
              borderRadius: '12px',
              width: '100%',
              maxWidth: '600px',
              boxShadow: '0 20px 25px -5px rgba(0,0,0,0.15)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              maxHeight: '90dvh'
            }}>
              {/* Modal Header */}
              <div style={{
                padding: '1.2rem 1.5rem',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#f8fafc'
              }}>
                <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  {selectedProduct.title}
                </h3>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5rem',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '0.2rem'
                  }}
                >
                  &times;
                </button>
              </div>

              {/* Modal Body */}
              <div style={{ padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: 'var(--accent-orange)', fontWeight: '800', textTransform: 'uppercase' }}>Product Specifications</h4>
                  <div style={{ border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}>
                    {Object.entries(selectedProduct.specs).map(([label, val], idx) => (
                      <div 
                        key={label} 
                        style={{ 
                          display: 'grid', 
                          gridTemplateColumns: '150px 1fr', 
                          padding: '0.75rem 1rem',
                          background: idx % 2 === 0 ? '#f8fafc' : '#ffffff',
                          borderBottom: idx < Object.entries(selectedProduct.specs).length - 1 ? '1px solid var(--border)' : 'none',
                          fontSize: '0.85rem'
                        }}
                      >
                        <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{label}</span>
                        <span style={{ color: 'var(--text-muted)' }}>{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: 'rgba(217, 101, 59, 0.05)', border: '1px solid rgba(217, 101, 59, 0.15)', padding: '1rem', borderRadius: '8px' }}>
                  <h4 style={{ margin: '0 0 0.3rem 0', fontSize: '0.9rem', color: 'var(--accent-orange-deep)', fontWeight: '800' }}>B2B Specification Inquiry</h4>
                  <p style={{ margin: '0 0 1rem 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Need a custom quote, technical datasheet, or drawing configuration for this product?
                  </p>
                  <button 
                    onClick={() => {
                      setSelectedProduct(null);
                      requestQuote(rfqProductForPath(`/product/${productKey}`));
                    }}
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '0.6rem', fontSize: '0.85rem', fontWeight: '700' }}
                  >
                    Request Technical Specification
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  // Specifications and details for each grating sub-product
  const GRATING_SUB_PRODUCTS = [
    {
      id: 'meniscus-top',
      title: 'Meniscus Top',
      desc: "Transpower Technologies Pvt. Ltd. offers a range of products designed for durability and safety. Transpower's Meniscus Top FRP Gratings provide a slip-resistant surface ideal for wet and oily conditions. Corrosion-free, low-maintenance, and lightweight, these Fiber Reinforced Plastic gratings offer long-lasting performance for industrial walkways, platforms, and drainage systems. Built to resist tough conditions, they're the intelligent choice for high-demand workspaces.",
      image: '/assets/images/grating_meniscus_3d.jpg',
      specs: {
        'Surface Finish': 'Concave Meniscus Slip-Resistant Top',
        'Standard Mesh Size': '38x38mm / 50x50mm / 40x40mm',
        'Resin Options': 'Isophthalic Polyester, Vinyl Ester, Phenolic',
        'Thickness': '25mm, 30mm, 38mm, 50mm',
        'Certifications': 'ASTM E84 Class 1 Flame Retardant, ISO 9001:2015'
      }
    },
    {
      id: 'grit-top',
      title: 'Grit Top',
      desc: "Transpower Technologies Pvt. Ltd. offers Grit Top FRP Gratings provide ultimate traction in addition to strength and offer a coarse finish for surface texture. Suitable for areas with high traffic and dangerous areas, the chemical, corrosion, and impact-resistant FRP gratings are ideal for factories, refineries, and marine platforms. Transpower's ruggedly designed FRP gratings ensure long-term performance and safety for workers.",
      image: '/assets/images/grating_grit_3d.jpg',
      specs: {
        'Surface Finish': 'Quartz Grit Embedded Textured Surface',
        'Slip Resistance Rating': 'R13 Class (DIN 51130)',
        'Resin Grades': 'Chemical resistant Vinyl Ester / General purpose Isophthalic',
        'Loading Capacity': 'High strength bi-directional load distribution',
        'Color Options': 'Yellow, Orange, Dark Gray, Green'
      }
    },
    {
      id: 'chequered-plate',
      title: 'Chequered Plate',
      desc: "Transpower Technologies Pvt. Ltd. offers a range of Chequered Plate FRP Gratings, offering a solid surface topped with the durability of Fiber Reinforced Plastic, perfect for applications requiring full surface coverage. Tough, non-corrosive, and impact-resistant, they're ideal for access platforms and loading zones. A solid option when there's debris or tools to be held back.",
      image: '/assets/images/grating_chequered_3d.jpg',
      specs: {
        'Surface Finish': 'Solid Flat Top with Diamond Tread Chequered Pattern',
        'Structure': 'Solid laminated FRP sheet bonded on core grid grating',
        'Odour/Gas Seal': 'Excellent containment of gas/vapours in drainage channels',
        'Impact Resistance': 'Heavy-duty load bearing, zero denting',
        'Key Applications': 'Walkway covers, trench covers, inspection hatches'
      }
    }
  ];

  /* FRP Products: gratings and cable trays on one page, in that order. Each
     row opens the product's own page; the two category pages are linked from
     the section headings. */
  if (productKey === 'frp-products') {
    const FRP_SECTIONS = [
      { heading: 'FRP Gratings', to: '/product/molded-gratings', items: GRATING_SUB_PRODUCTS },
      { heading: 'FRP Cable Trays', to: '/product/cable-trays', items: CABLETRAY_SUB_PRODUCTS },
    ];
    return (
      <>
        <SEO
          title="FRP Products - Molded Gratings & Cable Trays"
          description="Transpower FRP products: meniscus, grit and chequered top molded gratings, and ladder and perforated FRP cable trays. Corrosion-proof, non-conductive, made in Vadodara."
          keywords="FRP products, FRP gratings, molded gratings, FRP cable trays, GRP cable tray, fiberglass grating Vadodara"
        />

        <div style={{ background: '#2c2d30', padding: '3.5rem 1.5rem', marginTop: '4.8rem' }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center' }}>
            <h1 style={{ color: '#ffffff', fontSize: '2.2rem', margin: 0, fontWeight: '700', letterSpacing: '0.5px' }}>FRP Products</h1>
          </div>
        </div>

        {FRP_SECTIONS.map((section) => (
          <section key={section.heading} className="container" style={{ padding: '3.5rem 1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: 0, paddingBottom: '0.75rem', borderBottom: '2px solid var(--accent-orange)' }}>
              <Link to={section.to} style={{ color: 'var(--text-main)', textDecoration: 'none' }}>{section.heading}</Link>
            </h2>
            {section.items.map((prod, index) => (
              <div
                key={prod.id}
                style={{ display: 'flex', flexDirection: index % 2 === 0 ? 'row' : 'row-reverse', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}
              >
                <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>{prod.title}</h3>
                  <p style={{ fontSize: '0.94rem', lineHeight: '1.6', color: 'var(--text-muted)', margin: 0 }}>{prod.desc}</p>
                  <div>
                    <Link
                      to={`/product/${prod.id}`}
                      className="btn btn-primary"
                      style={{ padding: '0.75rem 1.8rem', borderRadius: '6px', fontWeight: '700', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
                    >
                      Click for More Details
                    </Link>
                  </div>
                </div>
                <div style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center', background: '#f8fafc', border: '1px solid var(--border)', borderRadius: '16px', padding: '2.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                  <img src={prod.image} alt={prod.title} loading="lazy" decoding="async" style={{ maxWidth: '100%', maxHeight: '300px', objectFit: 'contain' }} />
                </div>
              </div>
            ))}
          </section>
        ))}
        <div style={{ height: '3rem' }} />
      </>
    );
  }

  if (productKey === 'molded-gratings') {
    return (
      <>
        <SEO 
          title="Molded FRP Gratings - Meniscus, Grit & Chequered Plates" 
          description="High-strength composite Molded GRP/FRP Gratings. Meniscus, quartz grit top, and solid chequered plate walkways for chemical plants and offshore platforms." 
          keywords="FRP Gratings, molded grating, GRP grating, meniscus top, grit top, chequered plate, trench cover, composite walkway"
        />

        {/* Top Dark Header */}
        <div style={{ background: '#2c2d30', padding: '3.5rem 1.5rem', marginTop: '4.8rem' }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center' }}>
            <h1 style={{ color: '#ffffff', fontSize: '2.2rem', margin: 0, fontWeight: '700', letterSpacing: '0.5px' }}>Molded FRP Gratings</h1>
          </div>
        </div>

        {/* Main Products Grid */}
        <div className="container" style={{ padding: '4rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '5rem' }}>
          {GRATING_SUB_PRODUCTS.map((prod, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={prod.id} 
                className="grating-product-row"
                style={{ 
                  display: 'flex', 
                  flexDirection: isEven ? 'row' : 'row-reverse', 
                  alignItems: 'center', 
                  gap: '4rem',
                  flexWrap: 'wrap'
                }}
              >
                {/* Description Column */}
                <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                    {prod.title}
                  </h2>
                  <p style={{ fontSize: '0.94rem', lineHeight: '1.6', color: 'var(--text-muted)', margin: 0 }}>
                    {prod.desc}
                  </p>
                  <div>
                    <Link 
                      to={`/product/${prod.id}`}
                      className="btn btn-primary"
                      style={{ 
                        background: 'var(--accent-orange)', 
                        color: '#fff', 
                        border: 'none', 
                        padding: '0.75rem 1.8rem', 
                        borderRadius: '6px', 
                        fontWeight: '700',
                        fontSize: '0.88rem',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s',
                        boxShadow: '0 2px 4px rgba(217, 101, 59, 0.2)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        textDecoration: 'none'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-orange-deep)'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-orange)'}
                    >
                      Click for More Details
                    </Link>
                  </div>
                </div>

                {/* Image Showcase Column */}
                <div style={{ 
                  flex: '1 1 300px', 
                  display: 'flex', 
                  justifyContent: 'center',
                  background: '#f8fafc', 
                  border: '1px solid var(--border)', 
                  borderRadius: '16px', 
                  padding: '2.5rem',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                }}>
                  <img 
                    src={prod.image} 
                    alt={prod.title} 
                    loading="lazy"
                    decoding="async"
                    style={{ maxWidth: '100%', maxHeight: '300px', objectFit: 'contain' }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Overlay */}
        {selectedProduct && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.55)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '1rem'
          }}>
            <div style={{
              background: '#ffffff',
              borderRadius: '12px',
              width: '100%',
              maxWidth: '600px',
              boxShadow: '0 20px 25px -5px rgba(0,0,0,0.15)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              maxHeight: '90dvh'
            }}>
              {/* Modal Header */}
              <div style={{
                padding: '1.2rem 1.5rem',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#f8fafc'
              }}>
                <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  {selectedProduct.title}
                </h3>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5rem',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '0.2rem'
                  }}
                >
                  &times;
                </button>
              </div>

              {/* Modal Body */}
              <div style={{ padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: 'var(--accent-orange)', fontWeight: '800', textTransform: 'uppercase' }}>Product Specifications</h4>
                  <div style={{ border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}>
                    {Object.entries(selectedProduct.specs).map(([label, val], idx) => (
                      <div 
                        key={label} 
                        style={{ 
                          display: 'grid', 
                          gridTemplateColumns: '150px 1fr', 
                          padding: '0.75rem 1rem',
                          background: idx % 2 === 0 ? '#f8fafc' : '#ffffff',
                          borderBottom: idx < Object.entries(selectedProduct.specs).length - 1 ? '1px solid var(--border)' : 'none',
                          fontSize: '0.85rem'
                        }}
                      >
                        <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{label}</span>
                        <span style={{ color: 'var(--text-muted)' }}>{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: 'rgba(217, 101, 59, 0.05)', border: '1px solid rgba(217, 101, 59, 0.15)', padding: '1rem', borderRadius: '8px' }}>
                  <h4 style={{ margin: '0 0 0.3rem 0', fontSize: '0.9rem', color: 'var(--accent-orange-deep)', fontWeight: '800' }}>B2B Specification Inquiry</h4>
                  <p style={{ margin: '0 0 1rem 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Need a custom quote, technical datasheet, or drawing configuration for this product?
                  </p>
                  <button 
                    onClick={() => {
                      setSelectedProduct(null);
                      requestQuote(rfqProductForPath(`/product/${productKey}`));
                    }}
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '0.6rem', fontSize: '0.85rem', fontWeight: '700' }}
                  >
                    Request Technical Specification
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  if (productKey === 'electric-motors') {
    return (
      <>
        <SEO 
          title="Industrial Electric Motors - Innomotics, CG Power, ABB, Crompton & Hindustan" 
          description="Three-phase induction motors (IE2, IE3, IE4) and energy-efficient motors from Innomotics, CG Power, ABB, Crompton and Hindustan Electric Motors, supplied from Vadodara." 
          keywords="Electric Motors, Innomotics motors, Siemens motors, CG Power motors, ABB motors, Crompton motors, Hindustan Electric Motors, IE3 motors, B2B motors Vadodara"
        />

        {/* Top Dark Header */}
        <div style={{ background: '#2c2d30', padding: '3.5rem 1.5rem', marginTop: '4.8rem' }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center' }}>
            <h1 style={{ color: '#ffffff', fontSize: '2.2rem', margin: 0, fontWeight: '700', letterSpacing: '0.5px' }}>Electric Motors</h1>
          </div>
        </div>

        {/* Main Products Grid */}
        <div className="container" style={{ padding: '4rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '5rem' }}>
          {MOTOR_SUB_PRODUCTS.map((prod, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={prod.id} 
                className="motor-product-row"
                style={{ 
                  display: 'flex', 
                  flexDirection: isEven ? 'row' : 'row-reverse', 
                  alignItems: 'center', 
                  gap: '4rem',
                  flexWrap: 'wrap'
                }}
              >
                {/* Description Column */}
                <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                    {prod.title}
                  </h2>
                  <p style={{ fontSize: '0.94rem', lineHeight: '1.6', color: 'var(--text-muted)', margin: 0 }}>
                    {prod.desc}
                  </p>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {prod.downloadUrl && (
                      <a 
                        href={prod.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="btn btn-primary"
                        style={{ 
                          background: 'transparent', 
                          color: 'var(--accent-orange)', 
                          border: '2px solid var(--accent-orange)', 
                          padding: '0.75rem 1.5rem', 
                          borderRadius: '6px', 
                          fontWeight: '700',
                          fontSize: '0.88rem',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          textDecoration: 'none'
                        }}
                      >
                        <Download size={17} aria-hidden="true" />
                        Download Brochure
                      </a>
                    )}
                    <Link 
                      to={`/product/${prod.id}`}
                      className="btn btn-primary"
                      style={{ 
                        background: 'var(--accent-orange)', 
                        color: '#fff', 
                        border: 'none', 
                        padding: '0.75rem 1.8rem', 
                        borderRadius: '6px', 
                        fontWeight: '700',
                        fontSize: '0.88rem',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s',
                        boxShadow: '0 2px 4px rgba(217, 101, 59, 0.2)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        textDecoration: 'none'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-orange-deep)'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-orange)'}
                    >
                      Click for More Details
                    </Link>
                  </div>
                </div>

                {/* Image Showcase Column */}
                <div style={{ 
                  flex: '1 1 300px', 
                  display: 'flex', 
                  justifyContent: 'center',
                  background: '#f8fafc', 
                  border: '1px solid var(--border)', 
                  borderRadius: '16px', 
                  padding: '2.5rem',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                }}>
                  <img 
                    src={prod.image} 
                    alt={prod.title} 
                    loading="lazy"
                    decoding="async"
                    style={{ maxWidth: '100%', maxHeight: '300px', objectFit: 'contain' }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Overlay */}
        {selectedProduct && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.55)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '1rem'
          }}>
            <div style={{
              background: '#ffffff',
              borderRadius: '12px',
              width: '100%',
              maxWidth: '600px',
              boxShadow: '0 20px 25px -5px rgba(0,0,0,0.15)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              maxHeight: '90dvh'
            }}>
              {/* Modal Header */}
              <div style={{
                padding: '1.2rem 1.5rem',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#f8fafc'
              }}>
                <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  {selectedProduct.title}
                </h3>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5rem',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '0.2rem'
                  }}
                >
                  &times;
                </button>
              </div>

              {/* Modal Body */}
              <div style={{ padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: 'var(--accent-orange)', fontWeight: '800', textTransform: 'uppercase' }}>Product Specifications</h4>
                  <div style={{ border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}>
                    {Object.entries(selectedProduct.specs).map(([label, val], idx) => (
                      <div 
                        key={label} 
                        style={{ 
                          display: 'grid', 
                          gridTemplateColumns: '150px 1fr', 
                          padding: '0.75rem 1rem',
                          background: idx % 2 === 0 ? '#f8fafc' : '#ffffff',
                          borderBottom: idx < Object.entries(selectedProduct.specs).length - 1 ? '1px solid var(--border)' : 'none',
                          fontSize: '0.85rem'
                        }}
                      >
                        <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{label}</span>
                        <span style={{ color: 'var(--text-muted)' }}>{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: 'rgba(217, 101, 59, 0.05)', border: '1px solid rgba(217, 101, 59, 0.15)', padding: '1rem', borderRadius: '8px' }}>
                  <h4 style={{ margin: '0 0 0.3rem 0', fontSize: '0.9rem', color: 'var(--accent-orange-deep)', fontWeight: '800' }}>B2B Specification Inquiry</h4>
                  <p style={{ margin: '0 0 1rem 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Need a custom quote, technical datasheet, or drawing configuration for this product?
                  </p>
                  <button 
                    onClick={() => {
                      setSelectedProduct(null);
                      requestQuote(rfqProductForPath(`/product/${productKey}`));
                    }}
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '0.6rem', fontSize: '0.85rem', fontWeight: '700' }}
                  >
                    Request Technical Specification
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  if (productKey === 'switchgears') {
    return (
      <>
        <SEO 
          title="Siemens Switchgear - LV Control, Power Distribution, Sinoplus & Electrical Installation" 
          description="High-performance low voltage distribution switchgears, circuit breakers, contactors, MCBs and Sinoplus B2B electrical protection solutions." 
          keywords="Switchgears, low voltage power distribution, contactors, MCB, Sinoplus, circuit breakers, B2B electric panels"
        />

        {/* Top Dark Header */}
        <div style={{ background: '#2c2d30', padding: '3.5rem 1.5rem', marginTop: '4.8rem' }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center' }}>
            <h1 style={{ color: '#ffffff', fontSize: '2.2rem', margin: 0, fontWeight: '700', letterSpacing: '0.5px' }}>Switchgear</h1>
          </div>
        </div>

        {/* Main Products Grid */}
        <div className="container" style={{ padding: '4rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '5rem' }}>
          {SWITCHGEAR_SUB_PRODUCTS.map((prod, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={prod.id} 
                className="switchgear-product-row"
                style={{ 
                  display: 'flex', 
                  flexDirection: isEven ? 'row' : 'row-reverse', 
                  alignItems: 'center', 
                  gap: '4rem',
                  flexWrap: 'wrap'
                }}
              >
                {/* Description Column */}
                <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                    {prod.title}
                  </h2>
                  <p style={{ fontSize: '0.94rem', lineHeight: '1.6', color: 'var(--text-muted)', margin: 0 }}>
                    {prod.desc}
                  </p>
                  <div>
                    <Link 
                      to={`/product/${prod.id}`}
                      className="btn btn-primary"
                      style={{ 
                        background: 'var(--accent-orange)', 
                        color: '#fff', 
                        border: 'none', 
                        padding: '0.75rem 1.8rem', 
                        borderRadius: '6px', 
                        fontWeight: '700',
                        fontSize: '0.88rem',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s',
                        boxShadow: '0 2px 4px rgba(217, 101, 59, 0.2)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        textDecoration: 'none'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-orange-deep)'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-orange)'}
                    >
                      Click for More Details
                    </Link>
                  </div>
                </div>

                {/* Image Showcase Column */}
                <div style={{ 
                  flex: '1 1 300px', 
                  display: 'flex', 
                  justifyContent: 'center',
                  background: '#f8fafc', 
                  border: '1px solid var(--border)', 
                  borderRadius: '16px', 
                  padding: '2.5rem',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                }}>
                  <img 
                    src={prod.image} 
                    alt={prod.title} 
                    loading="lazy"
                    decoding="async"
                    style={{ maxWidth: '100%', maxHeight: '300px', objectFit: 'contain' }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Overlay */}
        {selectedProduct && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.55)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '1rem'
          }}>
            <div style={{
              background: '#ffffff',
              borderRadius: '12px',
              width: '100%',
              maxWidth: '600px',
              boxShadow: '0 20px 25px -5px rgba(0,0,0,0.15)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              maxHeight: '90dvh'
            }}>
              {/* Modal Header */}
              <div style={{
                padding: '1.2rem 1.5rem',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#f8fafc'
              }}>
                <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  {selectedProduct.title}
                </h3>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5rem',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '0.2rem'
                  }}
                >
                  &times;
                </button>
              </div>

              {/* Modal Body */}
              <div style={{ padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: 'var(--accent-orange)', fontWeight: '800', textTransform: 'uppercase' }}>Product Specifications</h4>
                  <div style={{ border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}>
                    {Object.entries(selectedProduct.specs).map(([label, val], idx) => (
                      <div 
                        key={label} 
                        style={{ 
                          display: 'grid', 
                          gridTemplateColumns: '150px 1fr', 
                          padding: '0.75rem 1rem',
                          background: idx % 2 === 0 ? '#f8fafc' : '#ffffff',
                          borderBottom: idx < Object.entries(selectedProduct.specs).length - 1 ? '1px solid var(--border)' : 'none',
                          fontSize: '0.85rem'
                        }}
                      >
                        <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{label}</span>
                        <span style={{ color: 'var(--text-muted)' }}>{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: 'rgba(217, 101, 59, 0.05)', border: '1px solid rgba(217, 101, 59, 0.15)', padding: '1rem', borderRadius: '8px' }}>
                  <h4 style={{ margin: '0 0 0.3rem 0', fontSize: '0.9rem', color: 'var(--accent-orange-deep)', fontWeight: '800' }}>B2B Specification Inquiry</h4>
                  <p style={{ margin: '0 0 1rem 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Need a custom quote, technical datasheet, or drawing configuration for this product?
                  </p>
                  <button 
                    onClick={() => {
                      setSelectedProduct(null);
                      requestQuote(rfqProductForPath(`/product/${productKey}`));
                    }}
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '0.6rem', fontSize: '0.85rem', fontWeight: '700' }}
                  >
                    Request Technical Specification
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <SEO 
        title={`${data.title} - Transpower Catalog`} 
        description={data.detailsText} 
        keywords={`${data.title}, transpower product, industrial composites`}
      />

      <div className="product-page-container container" style={{ padding: '6rem 1.5rem 4rem', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3rem', marginTop: '2.5rem' }}>
        
        {/* Left Side: Product Showcase & Badges.
            The pp-* class names are hooks for the phone layout in
            styles/enhancements.css (section 1) — the inline grid above is two
            fixed columns at every width, which put this page's whole right-hand
            column off-screen on a phone. */}
        <div className="pp-media" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="pp-stage" style={{ display: 'grid', gridTemplateColumns: '112px 1fr', gap: '1.5rem', alignItems: 'start' }}>
            {/* Key features: the same orange line icon beside each, in place of
                the emoji (🧪 ⚡ ⚖️ 🔥) that every device drew differently and
                that did not match the features they sat beside. */}
            <ul className="pp-features">
              {['feature1', 'feature2', 'feature3', 'feature4'].map((key) => (
                <li key={key}>
                  <span className="pp-feature-icon" aria-hidden="true">
                    <BadgeCheck size={20} strokeWidth={1.8} />
                  </span>
                  <span data-edit-page={pageKey} data-edit-key={key} className="pp-feature-label">{data[key]}</span>
                </li>
              ))}
            </ul>

            {/* Central Product Showcase Image */}
            <div className="pp-picture" style={{ background: '#f8fafc', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '380px' }}>
              <img 
                data-edit-page={pageKey}
                data-edit-key="productImage"
                src={getFullImageUrl(data.productImage)} 
                alt="Product" 
                fetchpriority="high"
                decoding="async"
                style={{ maxWidth: '100%', maxHeight: '320px', objectFit: 'contain' }} 
              />
            </div>
          </div>

          {/* Thumbnail Gallery Row */}
          <div className="pp-thumbs" style={{ display: 'flex', gap: '1rem', marginLeft: '136px' }}>
            <div style={{ width: '70px', height: '70px', border: '2px solid var(--accent-orange)', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer', padding: '4px', background: '#fff' }}>
              <img src={getFullImageUrl(data.productImage)} alt="Thumb 1" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ width: '70px', height: '70px', border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer', padding: '4px', background: '#fff' }}>
              <img src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=150&q=80" alt="Thumb 2" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ width: '70px', height: '70px', border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer', padding: '4px', background: '#fff' }}>
              <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=150&q=80" alt="Thumb 3" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          {/* The four benefit badges (benefit1–4) were removed at the client's
              request. Their values are still in PRODUCT_DEFAULTS and the CMS. */}

        </div>

        {/* Right Side: Product Details & Options */}
        <div className="pp-info" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Breadcrumb / categories */}
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span data-edit-page={pageKey} data-edit-key="category" style={{ fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--accent-orange)' }}>{data.category}</span>
            <span style={{ color: 'var(--border-strong)' }}>/</span>
            <span data-edit-page={pageKey} data-edit-key="badge" style={{ fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)' }}>{stripEmoji(data.badge)}</span>
          </div>

          <h1 data-edit-page={pageKey} data-edit-key="title" style={{ fontSize: '2.2rem', fontWeight: '900', color: 'var(--text-main)', lineHeight: 1.1 }}>
            {data.title}
          </h1>

          {/* No price box: the business quotes on request, and the "Request a
              Quotation" button below covers it. */}

          {/* The Details / Benefits / How to Use tabs were removed at the
              client's request. detailsText, benefitsText and useText are still
              in PRODUCT_DEFAULTS and the CMS if they are wanted back. */}

          {/* B2B Quote Action Area */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Request a custom quotation tailored to your span, load, and service duty specifications. Our technical sales team will provide a formal commercial proposal.
            </p>
            <button 
              type="button" 
              onClick={() => {
                requestQuote(rfqProductForPath(`/product/${productKey}`));
              }}
              className="btn btn-primary" 
              style={{ width: '100%', padding: '1rem', fontSize: '1rem', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              Request a Quotation
            </button>
          </div>

        </div>

      </div>

      {LV_RANGES[productKey] && (
        <section className="lvc-range container" aria-labelledby="lvc-range-title">
          <div className="lvc-range__head">
            <p className="lvc-range__eyebrow">{LV_RANGES[productKey].eyebrow}</p>
            <h2 id="lvc-range-title" className="lvc-range__title">Product Range</h2>
          </div>
          <ul className="lvc-range__grid">
            {LV_RANGES[productKey].items.map((item, i) => (
              <li key={item.name} className="lvc-card">
                <span className="lvc-card__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="lvc-card__name">{item.name}</h3>
                <p className="lvc-card__desc">{item.desc}</p>
                <button
                  type="button"
                  className="lvc-card__quote"
                  onClick={() => requestQuote(rfqProductForPath(`/product/${productKey}`))}
                >
                  Request a quote →
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <SEOKeywordsBlock placement="products" />
    </>
  );
}
