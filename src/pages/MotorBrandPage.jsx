import { Link } from 'react-router-dom';
import { Download, FileText, MessageCircle, ArrowRight } from 'lucide-react';
import SEO from '../components/common/SEO';
import { MOTOR_BRANDS, MOTOR_TYPES } from '../data/motorBrands';
import { WHATSAPP_DIVISIONS, whatsappLink } from '../data/company';
import { requestQuote } from '../utils/quote';
import '../styles/motor-brands.css';

/* One motor brand's landing page (/product/innomotics-motor, …).

   It shows that brand only: what it is, the motor types we supply in it, the
   key ratings, and its brochure. No price list — every motor is quoted. The
   strip at the top switches to another brand's page. The quote form below
   (added by ProductPage) starts on "Electric Motors". */
const MOTORS_WHATSAPP = WHATSAPP_DIVISIONS.find((d) => d.key === 'motors');

export default function MotorBrandPage({ brand }) {
  const types = MOTOR_TYPES.filter((t) => brand.types.includes(t.code));

  return (
    <>
      <SEO
        title={`${brand.title} – Authorised Dealer in Gujarat`}
        description={`${brand.title}: three-phase induction motors in ${brand.types.filter((t) => t !== 'EE').join(', ')} efficiency classes and energy-efficient motors, supplied by Transpower Technologies, Vadodara. Download the ${brand.name} brochure.`}
        keywords={`${brand.name} motors, ${brand.name} motor dealer Vadodara, ${brand.name} IE3 motor Gujarat, three phase induction motor, energy efficient motor`}
      />

      <header className="mb-hero">
        <div className="container">
          <nav className="mb-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/product/electric-motors">Motors</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{brand.name}</span>
          </nav>
          <h1>{brand.title}</h1>
          {brand.formerly && <p className="mb-formerly">{brand.formerly}</p>}
        </div>
      </header>

      {/* Brand switcher: every brand has its own page. */}
      <nav className="mb-switcher" aria-label="Motor brands">
        <div className="container mb-switcher-row">
          {MOTOR_BRANDS.map((b) => (
            <Link
              key={b.id}
              to={`/product/${b.id}`}
              className={`mb-switch${b.id === brand.id ? ' is-active' : ''}`}
              aria-current={b.id === brand.id ? 'page' : undefined}
            >
              {b.name}
            </Link>
          ))}
        </div>
      </nav>

      <section className="container mb-intro">
        <div className="mb-copy">
          <img className="mb-logo" src={brand.logo} alt={`${brand.name} logo`} width="200" height="70" />
          <p>{brand.desc}</p>

          <div className="mb-actions">
            {brand.brochure ? (
              <a className="btn btn-primary mb-btn" href={brand.brochure} download target="_blank" rel="noopener noreferrer">
                <Download size={18} aria-hidden="true" />
                Download {brand.name} Brochure
              </a>
            ) : (
              <a
                className="btn btn-primary mb-btn"
                href="#quote"
                onClick={(e) => { e.preventDefault(); requestQuote('electric-motors'); }}
              >
                <FileText size={18} aria-hidden="true" />
                Request {brand.name} Brochure
              </a>
            )}
            {MOTORS_WHATSAPP && (
              <a className="btn mb-btn mb-btn-wa" href={whatsappLink(MOTORS_WHATSAPP)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp Motors Desk
              </a>
            )}
          </div>
          {!brand.brochure && (
            <p className="mb-note">The latest {brand.name} brochure is on its way — ask and we will send it to you.</p>
          )}
        </div>

        <div className="mb-picture">
          <img src={brand.image} alt={`${brand.title}`} decoding="async" fetchpriority="high" />
        </div>
      </section>

      <section className="mb-types">
        <div className="container">
          {brand.ranges ? (
            <>
              <h2>{brand.name} range we supply</h2>
              <div className="mb-range-grid">
                {brand.ranges.map((g, i) => (
                  <div className="mb-range-group" key={g.group || i}>
                    {g.group && <h3>{g.group}</h3>}
                    <ul>
                      {g.items.map((item) => {
                        const { name, brochure, catalogue } = typeof item === 'string' ? { name: item } : item;
                        const docs = [
                          brochure && { label: 'Brochure', href: brochure },
                          catalogue && { label: 'Catalogue', href: catalogue },
                        ].filter(Boolean);
                        return (
                          <li key={name} className={docs.length ? 'has-brochure' : undefined}>
                            <span>{name}</span>
                            {docs.length > 0 && (
                              <span className="mb-range-docs">
                                {docs.map((d) => (
                                  <a
                                    key={d.href}
                                    className="mb-range-pdf"
                                    href={d.href}
                                    download
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Download ${name} ${d.label.toLowerCase()} (PDF)`}
                                  >
                                    <Download size={14} aria-hidden="true" />
                                    {d.label}
                                  </a>
                                ))}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <h2>{brand.name} motor types we supply</h2>
              <ul className="mb-type-grid">
                {types.map((t) => (
                  <li key={t.code}>
                    <span className="mb-type-code">{t.code}</span>
                    <strong>{t.title}</strong>
                    <span>{t.desc}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2 className="mb-specs-title">Key ratings</h2>
          <dl className="mb-specs">
            {Object.entries(brand.specs).map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <a
            className="mb-quote-link"
            href="#quote"
            onClick={(e) => { e.preventDefault(); requestQuote('electric-motors'); }}
          >
            Get a quote for {brand.name} motors <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
