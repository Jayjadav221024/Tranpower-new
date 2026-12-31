import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

import SEO from '../components/common/SEO';
import NotFoundPage from './NotFoundPage';
import RfqForm from '../components/site/RfqForm';
import '../styles/locations.css';
import { PRODUCT_CARDS } from '../data/products';
import { CITIES, getCityBySlug, orderedProductIds, isFocusProduct, nearbyCities, cityFaqs } from '../data/cities';
import PopularCitiesStrip, { CITY_ICONS } from '../components/site/PopularCitiesStrip';
import { HEAD_OFFICE, absoluteUrl } from '../config/site';
import { businessSchema } from '../config/schema';

const productById = (id) => PRODUCT_CARDS.find((p) => p.id === id);

export default function CityPage() {
  const { citySlug } = useParams();
  const city = getCityBySlug(citySlug);
  const [openFaq, setOpenFaq] = useState(0);

  /* Unknown slug shows the 404 page (noindex) rather than an empty shell that
     Google could index. */
  if (!city) return <NotFoundPage />;

  const products = orderedProductIds().map(productById).filter(Boolean);
  const productTitles = products.map((p) => p.title);
  const faqs = cityFaqs(city, productTitles);
  const nearby = nearbyCities(city);
  const path = `/locations/${city.slug}`;

  const title = `Switchgear, Motors, FRP & Gear Boxes in ${city.name}`;
  const description = `Siemens switchgear, electric motors, FRP gratings, cable trays and gear boxes supplied to plants in ${city.name}, ${city.district} district, Gujarat. Request a quote.`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      /* The company has one address, in Vadodara. A LocalBusiness per city
         would claim an office in each; this says who supplies there instead. */
      '@type': 'Service',
      '@id': `${absoluteUrl(path)}#service`,
      name: title,
      serviceType: 'Industrial equipment supply',
      url: absoluteUrl(path),
      description,
      provider: businessSchema(),
      areaServed: {
        '@type': 'City',
        name: city.name,
        containedInPlace: { '@type': 'AdministrativeArea', name: `${city.district}, Gujarat, India` },
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `Products supplied in ${city.name}`,
        itemListElement: products.map((p) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Product', name: p.title, description: p.desc },
        })),
      },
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
              Call +91 98255 07527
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
                {/* Always in the HTML, only hidden: an answer that exists solely
                    after a click is one a search engine never reads. */}
                <div className="city-faq-a" hidden={openFaq !== i}><p>{faq.a}</p></div>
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
