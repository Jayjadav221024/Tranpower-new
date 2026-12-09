import { Link } from 'react-router-dom';
import {
  ArrowRight, FileText, MessageCircle, ShieldCheck, PackageCheck,
  Wrench, Truck, Factory, Building2, Zap, Cog
} from 'lucide-react';
import SEO from '../components/common/SEO';
import { SWITCHGEAR_RANGES } from '../data/switchgearRanges';
import { WHATSAPP_DIVISIONS, whatsappLink } from '../data/company';
import { requestQuote } from '../utils/quote';
import '../styles/siemens-switchgear.css';

/* /product/siemens-switchgear — the Siemens switchgear landing page, opened
   from the "Siemens Switchgear" heading in the Products menu. It introduces
   the partnership, then links to each of the four range pages
   (data/switchgearRanges.js). The quote form below it is added by
   ProductPage and starts on "Switchgear". Every claim here is one the site
   already makes elsewhere (company.js awards, locations.ts FAQs). */

const SWITCHGEAR_WHATSAPP = WHATSAPP_DIVISIONS.find((d) => d.key === 'switchgear');

/* The three spec rows shown on each range card; the rest are on its page. */
const CARD_SPECS = {
  control: ['Device Type', 'Operating Voltage', 'Mechanical Life'],
  distribution: ['Current Rating', 'Breaking Capacity', 'Standard'],
  sinova: ['MCCB Rating', 'ACB Rating', 'Trip Units'],
  mcb: ['Rated Current', 'Trip Curves', 'Breaking Capacity']
};

const FACTS = [
  { value: '50+', label: 'Years as a Siemens partner' },
  { value: "FY'22", label: 'Highest volume in LV switchgear, Siemens award' },
  { value: '2019', label: 'Siemens Champions Club' },
  { value: '4', label: 'Siemens LV ranges in one place' }
];

const REASONS = [
  { icon: ShieldCheck, title: 'Genuine Siemens products', text: 'Supplied as an authorised Siemens channel partner, with full manufacturer warranty support.' },
  { icon: Wrench, title: 'Right device, first time', text: 'Our team helps you select breakers, contactors and protection to suit your load, fault level and panel.' },
  { icon: PackageCheck, title: 'Ready stock', text: 'Siemens switchgear held at our Vadodara and Ahmedabad stock points, so common items ship without waiting on the factory.' },
  { icon: Truck, title: 'Quick dispatch across Gujarat', text: 'Orders leave from Vadodara or Ahmedabad for plants and project sites across Gujarat.' }
];

const APPLICATIONS = [
  { icon: Factory, title: 'Process & chemical plants', text: 'MCCs, motor starters and feeder protection for continuous operation.' },
  { icon: Zap, title: 'Substations & main intake', text: 'ACBs and MCCBs for incomers, bus couplers and outgoing feeders.' },
  { icon: Cog, title: 'OEMs & panel builders', text: 'Contactors, MPCBs and relays for machine and control panels.' },
  { icon: Building2, title: 'Commercial buildings', text: 'MCBs, RCCBs and distribution boards for final circuits.' }
];

const AWARDS = [
  { src: '/assets/images/achievements/siemens-50-years-medal.png', title: '50 Years of Partnership', alt: 'Gold medal from Siemens marking 50 years of partnership with Transpower Technologies Pvt. Ltd.' },
  { src: '/assets/images/achievements/siemens-highest-volume-fy22.png', title: "Highest Volume, LV Switchgear · FY'22", alt: "Siemens trophy for highest volume in LV switchgear, FY'22" },
  { src: '/assets/images/achievements/siemens-best-performance-switchgear.png', title: 'Best Performance, Switchgear Sales', alt: 'Siemens trophy for best performance in switchgear sales, Gujarat' },
  { src: '/assets/images/achievements/siemens-champions-club-2019.png', title: 'Champions Club · 2019', alt: 'Siemens Champions Club 2019 certificate' }
];

const askQuote = (e) => { e.preventDefault(); requestQuote('switchgears'); };

export default function SiemensSwitchgearPage() {
  return (
    <>
      <SEO
        title="Siemens Switchgear – Authorised Channel Partner in Gujarat"
        description="Genuine Siemens low voltage switchgear from Transpower Technologies, Vadodara: contactors, MPCBs, ACBs, MCCBs, Sinoplus and MCBs. 50+ years as a Siemens partner, stock in Vadodara and Ahmedabad."
        keywords="Siemens switchgear dealer Vadodara, Siemens channel partner Gujarat, Siemens ACB MCCB, Siemens contactor, Siemens MCB, Sinoplus, low voltage switchgear"
      />

      <header className="ss-hero">
        <div className="container ss-hero-grid">
          <div className="ss-hero-copy">
            <nav className="ss-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/product/switchgears">Switchgear</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Siemens Switchgear</span>
            </nav>
            <h1>Siemens Switchgear</h1>
            <p className="ss-lede">
              Genuine Siemens low voltage switchgear for control, protection and power
              distribution, supplied by an authorised channel partner with more than
              50 years of Siemens partnership.
            </p>
            <div className="ss-actions">
              <a className="btn btn-primary ss-btn" href="#quote" onClick={askQuote}>
                <FileText size={18} aria-hidden="true" />
                Request a Quote
              </a>
              {SWITCHGEAR_WHATSAPP && (
                <a className="btn ss-btn ss-btn-wa" href={whatsappLink(SWITCHGEAR_WHATSAPP)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={18} aria-hidden="true" />
                  WhatsApp Switchgear Desk
                </a>
              )}
            </div>
          </div>
          <div className="ss-hero-picture">
            <img
              src="/assets/images/switchgear_siemens_hero.webp"
              alt="Siemens air circuit breakers"
              width="600" height="600"
              decoding="async" fetchpriority="high"
            />
          </div>
        </div>
      </header>

      <section className="ss-facts" aria-label="Siemens partnership at a glance">
        <div className="container">
          <ul className="ss-fact-row">
            {FACTS.map((f) => (
              <li key={f.label}>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ss-section">
        <div className="container">
          <div className="ss-head">
            <h2>Siemens product ranges</h2>
            <p>From the main incomer to the last final circuit: four ranges that cover a complete low voltage installation.</p>
          </div>
          <div className="ss-range-grid">
            {SWITCHGEAR_RANGES.map((r) => (
              <article className="ss-range" key={r.id}>
                <Link to={`/product/${r.id}`} className="ss-range-picture" tabIndex={-1} aria-hidden="true">
                  <img src={r.image} alt="" loading="lazy" decoding="async" />
                </Link>
                <div className="ss-range-body">
                  <h3><Link to={`/product/${r.id}`}>{r.title}</Link></h3>
                  <dl className="ss-range-specs">
                    {(CARD_SPECS[r.id] || []).filter((k) => r.specs[k]).map((k) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{r.specs[k]}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link to={`/product/${r.id}`} className="ss-range-link">
                    View range <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ss-section ss-section-alt">
        <div className="container">
          <div className="ss-head">
            <h2>Why buy Siemens switchgear from Transpower</h2>
          </div>
          <ul className="ss-card-grid">
            {REASONS.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="ss-icon"><Icon size={22} aria-hidden="true" /></span>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ss-section">
        <div className="container">
          <div className="ss-head">
            <h2>Where it is used</h2>
          </div>
          <ul className="ss-card-grid ss-card-grid-plain">
            {APPLICATIONS.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="ss-icon"><Icon size={22} aria-hidden="true" /></span>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ss-section ss-section-alt">
        <div className="container">
          <div className="ss-head">
            <h2>Recognised by Siemens</h2>
            <p>Awards from Siemens for our switchgear business and partnership.</p>
          </div>
          <ul className="ss-awards">
            {AWARDS.map((a) => (
              <li key={a.src}>
                <div className="ss-award-picture">
                  <img src={a.src} alt={a.alt} loading="lazy" decoding="async" />
                </div>
                <span>{a.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ss-cta">
        <div className="container ss-cta-row">
          <div>
            <h2>Need Siemens switchgear for your project?</h2>
            <p>Send us your requirement or a BOQ and our team will reply with the best price and availability.</p>
          </div>
          <a className="btn btn-primary ss-btn" href="#quote" onClick={askQuote}>
            Get a Quote <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
