import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import '../styles/locations.css';
import { PRODUCT_CARDS } from '../data/products';
import { SITE_NAME, absoluteUrl } from '../config/site';
import { GROUP_OFFICES, officeMapEmbed, officeDirections } from '../data/company';
import { MapPin, Phone, Mail, Navigation, Trophy } from 'lucide-react';
import { CITIES, CITIES_BY_SIZE } from '../data/cities';
import { CITY_ICONS } from '../components/site/PopularCitiesStrip';
import SEOKeywordsBlock from '../components/common/SEOKeywordsBlock';
import { scrollToHash } from '../utils/scroll';

const salesOffices = GROUP_OFFICES.filter((o) => o.isSalesOffice).length;
const LOC_PARTS = [
  { id: 'offices', num: '01', label: 'Our Offices', count: `${salesOffices} offices` },
  { id: 'where-we-supply', num: '02', label: 'Where We Supply', count: `${CITIES.length} cities` },
];

export default function LocationsPage() {
  const title = 'Where We Supply';
  const description = 'Transpower Technologies Pvt. Ltd. supplies high-performance FRP molded gratings, cable trays, industrial gearboxes, and electrical switchgears through our offices and extensive supply network in Vadodara, Ahmedabad, Anand, Ankleshwar, Bharuch, Surat, Rajkot, Godhra, Navsari, Vapi, Bhuj, Amreli, Dahod and Morbi.';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Locations', item: absoluteUrl('/locations') },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${SITE_NAME} Office Network`,
      numberOfItems: GROUP_OFFICES.length,
      itemListElement: GROUP_OFFICES.map((o, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: o.name,
        address: o.address
      })),
    },
  ];

  return (
    <>
      <SEO
        title={title}
        description={description}
        keywords="FRP gratings supplier Gujarat, industrial gear boxes Vadodara, switchgears Ankleshwar, Shreeraj Traders Ahmedabad, Techno Sales Agency Ankleshwar"
        canonical="/locations"
        jsonLd={jsonLd}
      />

      <section className="locations-hero">
        <div className="container" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <nav className="city-breadcrumb" aria-label="Breadcrumb" style={{ justifyContent: 'center' }}>
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Offices &amp; Supply Network</span>
          </nav>

          <span className="badge-tag" style={{ marginBottom: '0.75rem' }}>
            Our Distribution Network
          </span>

          <h1>Our Offices &amp; Supply Network</h1>

          <p className="locations-hero-lead" style={{ margin: '0.8rem auto 0', maxWidth: '680px' }}>
            Find a Transpower office near you, or see the cities across Gujarat we supply motors, switchgear, FRP products and gearboxes to.
          </p>

          {/* The page has two parts; this jumps to either. */}
          <nav className="loc-switch" aria-label="On this page">
            {LOC_PARTS.map((part) => (
              <a
                key={part.id}
                href={`#${part.id}`}
                onClick={(e) => { e.preventDefault(); scrollToHash(part.id); }}
              >
                <span className="loc-switch-num">{part.num}</span>
                {part.label}
                <span className="loc-switch-count">{part.count}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ── 01 Our Offices ─────────────────────────────────────────────── */}
      <section id="offices" className="section loc-part loc-part-offices">
        <div className="container">
          <header className="loc-part-head">
            <div className="loc-part-eyebrow"><span>01</span><i aria-hidden="true" />Our Offices</div>
            <h2>Where to Find Us</h2>
            <p>Our head office in Vadodara and the group offices in Ankleshwar and Ahmedabad. Visit, call, or send an enquiry to any of them.</p>
          </header>
          <div className="office-grid">
            {GROUP_OFFICES.map((office) => {
              /* "Vadodara (Head Office)" -> title "Vadodara", company "Head Office" */
              const m = office.name.match(/^(.*?)\s*\((.*)\)\s*$/);
              const city = m ? m[1] : office.name;
              const company = m ? m[2] : '';
              const isHead = office.isSalesOffice && /head/i.test(office.name);
              const kind = isHead ? 'Head Office' : office.isSalesOffice ? 'Group Office' : 'Support Office';
              return (
                <article key={office.name} className={`office-card${office.award ? ' is-awarded' : ''}${isHead ? ' is-head' : ''}`}>
                  <div className="office-map">
                    <iframe
                      title={`Map of ${office.name}`}
                      src={officeMapEmbed(office)}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>

                  <div className="office-body">
                    <div className="office-tags">
                      <span className={`office-kind${isHead ? ' is-head' : ''}`}>{kind}</span>
                      {office.award && (
                        <Link to="/about#achievements" className="office-award">
                          <Trophy size={14} aria-hidden="true" /> {office.award}
                        </Link>
                      )}
                    </div>

                    <h3 className="office-city">{city}</h3>
                    {company && company !== 'Head Office' && <p className="office-company">{company}</p>}
                    {office.description.toLowerCase() !== kind.toLowerCase() && (
                      <p className="office-desc">{office.description}</p>
                    )}

                    <ul className="office-lines">
                      <li>
                        <MapPin size={18} aria-hidden="true" />
                        <span>{office.address}, {office.pincode}</span>
                      </li>
                      {office.phone.length > 0 && (
                        <li>
                          <Phone size={18} aria-hidden="true" />
                          <span className="office-links">
                            {office.phone.map((ph) => (
                              <a key={ph} href={`tel:${ph.replace(/[^+\d]/g, '')}`}>{ph}</a>
                            ))}
                          </span>
                        </li>
                      )}
                      {office.email.length > 0 && (
                        <li>
                          <Mail size={18} aria-hidden="true" />
                          <span className="office-links">
                            {office.email.map((em) => <a key={em} href={`mailto:${em}`}>{em}</a>)}
                          </span>
                        </li>
                      )}
                    </ul>

                    <div className="office-actions">
                      <a className="btn btn-primary office-btn" href={officeDirections(office)} target="_blank" rel="noopener noreferrer">
                        <Navigation size={16} aria-hidden="true" /> Get directions
                      </a>
                      {office.phone[0] && (
                        <a className="btn office-btn office-btn-ghost" href={`tel:${office.phone[0].replace(/[^+\d]/g, '')}`}>
                          <Phone size={16} aria-hidden="true" /> Call
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 02 Where We Supply ─────────────────────────────────────────── */}
      <section id="where-we-supply" className="section locations-cities loc-part loc-part-supply">
        <div className="container">
          <header className="loc-part-head">
            <div className="loc-part-eyebrow"><span>02</span><i aria-hidden="true" />Where We Supply</div>
            <h2>Our Supply Network Across Gujarat</h2>
            <p>We supply and support our full product line across {CITIES.length} cities and their industrial estates, and everywhere else in Gujarat. Pick a city for local details, industries served and nearby areas.</p>
          </header>


          <div className="locations-cities-grid">
            {/* Largest city first (CITIES_BY_SIZE), then "Across Gujarat". */}
            {CITIES_BY_SIZE.map((city) => {
              const icon = CITY_ICONS[city.slug] || CITY_ICONS.vadodara;
              return (
                <Link
                  to={`/locations/${city.slug}`}
                  key={city.slug}
                  className="city-card-rich"
                >
                  <div className="city-card-rich-top">
                    <div className="city-card-info">
                      <strong className="city-card-title">{city.name}</strong>
                      <span className="city-card-district">{city.district} District</span>
                      {city.isHeadOffice && <span className="location-award">🏆 Award-winning head office</span>}
                    </div>
                    <div className="city-card-icon-container" aria-hidden="true">
                      {icon}
                    </div>
                  </div>
                  <span className="city-card-link-btn">
                    View details <span aria-hidden="true">→</span>
                  </span>
                </Link>
              );
            })}

            {/* Everywhere else: the last card. */}
            <Link to="/contact" className="city-card-rich city-card-across">
              <div className="city-card-rich-top">
                <div className="city-card-info">
                  <strong className="city-card-title">Across Gujarat</strong>
                  <span className="city-card-district">Every other district in the state</span>
                </div>
                <div className="city-card-icon-container" aria-hidden="true">
                  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
                    <path d="M32 58s16-15.5 16-28a16 16 0 0 0-32 0c0 12.5 16 28 16 28z" />
                    <circle cx="32" cy="30" r="6" />
                    <path d="M10 58h44" />
                  </svg>
                </div>
              </div>
              <span className="city-card-link-btn">
                Contact us <span aria-hidden="true">→</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section locations-products" style={{ background: '#f8fafc', padding: '4rem 1.5rem', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="section-header" style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Supplied Across Our Network</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Our complete range of industrial composite products and electric drives is distributed through all locations.</p>
          </div>
          <div className="locations-product-strip" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center' }}>
            {PRODUCT_CARDS.map((p) => (
              <Link
                to={`/product/${p.id}`}
                className="locations-product-chip"
                key={p.id}
                style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '12px', padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', width: '180px', textDecoration: 'none', color: 'var(--text-main)', transition: 'transform 0.2s' }}
              >
                <img src={p.image} alt={p.title} width="140" height="100" loading="lazy" decoding="async" style={{ borderRadius: '6px', objectFit: 'contain' }} />
                <span style={{ fontSize: '0.85rem', fontWeight: 800 }}>{p.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SEOKeywordsBlock placement="locations" />
    </>
  );
}
