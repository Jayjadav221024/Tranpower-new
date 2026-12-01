import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';

import SEO from '../components/common/SEO';
import RfqForm from '../components/site/RfqForm';
import '../styles/locations.css';
import { PRODUCT_CARDS } from '../data/products';
import { CITIES, getCityBySlug, orderedProductIds, isFocusProduct, nearbyCities, cityFaqs } from '../data/cities';
import PopularCitiesStrip, { CITY_ICONS } from '../components/site/PopularCitiesStrip';
import { SITE_ORIGIN, SITE_NAME, HEAD_OFFICE, absoluteUrl } from '../config/site';

const productById = (id) => PRODUCT_CARDS.find((p) => p.id === id);

export default function CityPage() {
  const { citySlug } = useParams();
  const city = getCityBySlug(citySlug);
  const [openFaq, setOpenFaq] = useState(0);

  /* Unknown slug falls through to the 404 route rather than rendering an empty
     shell that Google could index. */
  if (!city) return <Navigate to="/404" replace />;

  const products = orderedProductIds().map(productById).filter(Boolean);
  const productTitles = products.map((p) => p.title);
  const faqs = cityFaqs(city, productTitles);
  const nearby = nearbyCities(city);
  const path = `/locations/${city.slug}`;

  const title = `Switchgear, Motors, FRP Products & Gear Boxes in ${city.name}`;
  const description = `Transpower supplies Siemens switchgear, IE2/IE3/IE4 motors (Innomotics, CG Power, ABB, Crompton, Hindustan), FRP gratings and cable trays, and industrial gear boxes to plants in ${city.name}, ${city.district} district, Gujarat.`;
  const keywords = [
    `Siemens switchgear ${city.name}`,
    `electric motor dealer ${city.name}`,
    `IE3 motors ${city.name}`,
    `FRP gratings ${city.name}`,
    `FRP cable trays ${city.name}`,
    `industrial gear boxes ${city.name}`,
    `switchgear supplier ${city.district} Gujarat`,
    ...city.areas.slice(0, 3).map((a) => `industrial supplier ${a}`),
  ].join(', ');

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': `${absoluteUrl(path)}#business`,
      name: `${SITE_NAME} — ${city.name}`,
      url: absoluteUrl(path),
      description,
      telephone: HEAD_OFFICE.phone,
      email: HEAD_OFFICE.email,
      image: `${SITE_ORIGIN}/assets/images/hero_frp_grating.webp`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: HEAD_OFFICE.street,
        addressLocality: HEAD_OFFICE.city,
        addressRegion: HEAD_OFFICE.region,
        postalCode: HEAD_OFFICE.postalCode,
        addressCountry: HEAD_OFFICE.country,
      },
      areaServed: {
        '@type': 'City',
        name: city.name,
        containedInPlace: { '@type': 'AdministrativeArea', name: `${city.district}, Gujarat, India` },
      },
      makesOffer: products.map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Product', name: p.title, description: p.desc },
        areaServed: city.name,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Locations', item: absoluteUrl('/locations') },
        { '@type': 'ListItem', position: 3, name: city.name, item: absoluteUrl(path) },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <>
      <SEO
        title={title}
        description={description}
        keywords={keywords}
        canonical={path}
        jsonLd={jsonLd}
      />

      <section className="city-hero">
        <div className="container">
          <nav className="city-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/locations">Locations</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{city.name}</span>
          </nav>

          <span className="badge-tag">
            {city.isHeadOffice ? 'Manufacturing Facility' : `Serving ${city.district} District`}
          </span>

          <h1>
            Switchgear, Motors, FRP &amp; Gear Boxes in{' '}
            <span className="city-hero-accent">{city.name}</span>
          </h1>

          <p className="city-hero-lead">{city.lead}</p>

          <div className="city-hero-meta">
            <div className="city-meta-item">
              <strong>{products.length}</strong>
              <span>Product lines supplied</span>
            </div>
            <div className="city-meta-item">
              <strong>{city.isHeadOffice ? 'On site' : `~${city.distanceKm} km`}</strong>
              <span>{city.isHeadOffice ? 'Plant located here' : 'From Vadodara plant'}</span>
            </div>
            <div className="city-meta-item">
              <strong>{city.areas.length}</strong>
              <span>Industrial zones covered</span>
            </div>
          </div>

          <div className="city-hero-actions">
            <a href="#city-quote" className="btn btn-primary">Get a {city.name} Quote</a>
            <a href={`tel:${HEAD_OFFICE.phone.replace(/[^+\d]/g, '')}`} className="btn btn-secondary">
              Call +91 98255 07517
            </a>
          </div>
        </div>
      </section>

      <section className="section city-products">
        <div className="container">
          <div className="section-header">
            <h2>Products Available in {city.name}</h2>
            <p>
              The full Transpower range is supplied to {city.name}: Siemens switchgear, branded
              motors, FRP products and gear boxes. Lines marked &ldquo;Most specified here&rdquo; are the
              ones {city.name}&apos;s industries order most often.
            </p>
          </div>

          <div className="city-product-grid">
            {products.map((product) => (
              <article className="city-product-card" key={product.id}>
                <div className="city-product-media">
                  <img 
                    src={product.image} 
                    alt={`${product.title} supplied in ${city.name}`} 
                    width="300" 
                    height="200" 
                    loading="lazy" 
                    decoding="async" 
                  />
                  {isFocusProduct(city, product.id) && <span className="city-product-flag">Most specified here</span>}
                </div>
                <div className="city-product-body">
                  <span className="city-product-cat">{product.badge}</span>
                  <h3>{product.title} in {city.name}</h3>
                  <p>{product.desc}</p>
                  <ul className="city-product-specs">
                    {product.specs.map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>
                  <Link to={`/product/${product.id}`} className="city-product-link">
                    View specifications <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section city-industries-section">
        <div className="container">
          <div className="city-two-col">
            <div>
              <h2>Industries We Supply in {city.name}</h2>
              <p className="city-col-lead">
                {city.name} sits in the {city.district} industrial belt. These are the sectors that
                buy our switchgear, motors, FRP products and gear boxes.
              </p>
              <ul className="city-industry-list">
                {city.industries.map((industry) => (
                  <li key={industry}>{industry}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2>Areas Covered Around {city.name}</h2>
              <p className="city-col-lead">
                Supply and site support extends across {city.name} city and the surrounding estates
                and GIDC zones listed below.
              </p>
              <ul className="city-area-list">
                {city.areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section city-faq-section">
        <div className="container city-faq-container">
          <div className="section-header">
            <h2>{city.name} — Frequently Asked Questions</h2>
          </div>

          <div className="city-faq-list">
            {faqs.map((faq, i) => (
              <div className={`city-faq-item${openFaq === i ? ' open' : ''}`} key={faq.q}>
                <button
                  type="button"
                  className="city-faq-q"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  <span>{faq.q}</span>
                  <span className="city-faq-icon" aria-hidden="true">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <div className="city-faq-a"><p>{faq.a}</p></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section city-nearby-section" style={{ background: '#fff', borderTop: '1px solid var(--border)', padding: '4rem 1.5rem' }}>
        <div className="container">
          <PopularCitiesStrip cities={CITIES} activeSlug={city.slug} />

          <div className="section-header" style={{ marginTop: '3.5rem', marginBottom: '2.5rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Our Supply Network Across Gujarat</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', maxWidth: '600px', margin: '0.5rem auto 0' }}>
              We supply and support our entire industrial product line across major industrial estates and cities in Gujarat. Click on any city to view local specifications, industries served, and nearby areas.
            </p>
          </div>

          <div className="locations-cities-grid">
            {CITIES.map((c) => {
              const isCurrent = c.slug === city.slug;
              const icon = CITY_ICONS[c.slug] || CITY_ICONS.vadodara;

              return (
                <Link
                  to={`/locations/${c.slug}`}
                  key={c.slug}
                  className={`city-card-rich ${isCurrent ? 'active-city-card' : ''}`}
                >
                  <div className="city-card-rich-top">
                    <div className="city-card-info">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <strong className="city-card-title">{c.name}</strong>
                        {isCurrent && (
                          <span style={{ fontSize: '0.68rem', fontWeight: 800, background: 'var(--accent-orange)', color: '#fff', padding: '2px 6px', borderRadius: '4px' }}>
                            Current
                          </span>
                        )}
                      </div>
                      <span className="city-card-district">{c.district} District</span>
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
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/locations" className="city-all-link">
              View all office locations &amp; supply details <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <div id="city-quote">
        <RfqForm />
      </div>
    </>
  );
}
