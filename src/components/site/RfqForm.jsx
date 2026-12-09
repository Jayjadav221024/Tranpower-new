import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { publicApi } from '../../api/client';
import { RFQ_PRODUCTS, rfqProductForPath } from '../../data/products';
import { UNIVERSAL_EMAIL, WHATSAPP_DIVISIONS, whatsappLink } from '../../data/company';
import { pendingQuoteFor, clearPendingQuote } from '../../utils/quote';
import SelectMenu from '../common/SelectMenu';
import '../../styles/contact-actions.css';

const EMPTY = {
  name: '', email: '', phone: '',
  product: RFQ_PRODUCTS[0].value, quantity: '', message: '',
};

/* The quote form. It sits high on the home page and at the foot of every
   product page (it is no longer in the site footer), and opens on the product
   category of the page it is on: a switchgear page starts on "Power
   Switchgears", any motor brand page on "Electric Motors". A quote button
   that names a product (the home hero's, for one — see utils/quote.js)
   overrides that. */
export default function RfqForm() {
  const { pathname } = useLocation();
  const pageProduct = rfqProductForPath(pathname);
  const [values, setValues]   = useState(() => {
    const asked = pendingQuoteFor(pathname);
    return { ...EMPTY, product: asked?.product || pageProduct, message: asked?.message || '' };
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent]       = useState(false);
  const [error, setError]     = useState('');

  /* Moving between product pages keeps this component mounted. */
  useEffect(() => {
    clearPendingQuote(pathname);
    const asked = pendingQuoteFor(pathname);
    setValues((v) => ({ ...v, product: asked?.product || pageProduct }));
  }, [pathname, pageProduct]);

  useEffect(() => {
    const handlePrefill = (e) => {
      const { product, message } = e.detail;
      setValues((v) => ({
        ...v,
        product: product || v.product,
        message: message || v.message,
      }));
    };
    window.addEventListener('prefillRFQ', handlePrefill);
    return () => window.removeEventListener('prefillRFQ', handlePrefill);
  }, []);

  const update = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setError('');

    try {
      await publicApi.sendInquiry(values);
      setValues({ ...EMPTY, product: pageProduct });
      setSent(true);
      setTimeout(() => setSent(false), 8000);
    } catch (ex) {
      setError(ex.message);
      // Scroll the first invalid field/error into view if needed
      const formEl = e.target;
      const invalidField = formEl.querySelector(':invalid') || formEl.querySelector('.form-control');
      if (invalidField) {
        invalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="quote" className="rfq-section-new">
      <div className="container rfq-grid-new">
        {/* Left Column: Heading + Direct Contact Details */}
        <div className="rfq-info-col">
          <h2>Request a <span className="text-orange">B2B Quote</span></h2>
          <p>Get technical consultation, CAD drawings, and factory direct price quotes tailored to your spec.</p>
          
          <ul className="contact-list">
            <li className="contact-item">
              <span className="contact-icon contact-icon-wa"><MessageCircle size={20} aria-hidden="true" /></span>
              <div className="contact-text">
                <span className="contact-label">WhatsApp a division</span>
                <span className="rfq-wa-buttons">
                  {WHATSAPP_DIVISIONS.map((d) => (
                    <a key={d.key} className="rfq-wa-btn" href={whatsappLink(d)} target="_blank" rel="noopener noreferrer">
                      {d.label}
                    </a>
                  ))}
                </span>
              </div>
            </li>
            <li className="contact-item">
              <span className="contact-icon"><Phone size={20} aria-hidden="true" /></span>
              <div className="contact-text">
                <span className="contact-label">Call us</span>
                <a className="contact-value" href="tel:+919825507517">+91 98255 07517</a>
              </div>
            </li>
            <li className="contact-item">
              <span className="contact-icon"><Mail size={20} aria-hidden="true" /></span>
              <div className="contact-text">
                <span className="contact-label">Email us</span>
                <a className="contact-value" href={`mailto:${UNIVERSAL_EMAIL}`}>{UNIVERSAL_EMAIL}</a>
              </div>
            </li>
          </ul>
        </div>

        {/* Right Column: Request Form Card */}
        <div className="rfq-form-col">
          <form onSubmit={handleSubmit}>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label htmlFor="rfq-name">Full Name / Company Name</label>
              <input
                type="text" 
                id="rfq-name" 
                className="form-control" 
                required
                placeholder="e.g. John Doe - Apex Engineering"
                value={values.name} 
                onChange={update('name')}
                autoComplete="name"
              />
            </div>

            <div className="rfq-form-row-2">
              <div className="form-group">
                <label htmlFor="rfq-email">Business Email</label>
                <input
                  type="email" 
                  id="rfq-email" 
                  className="form-control" 
                  required
                  placeholder="john@company.com"
                  value={values.email} 
                  onChange={update('email')}
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="none"
                />
              </div>
              <div className="form-group">
                <label htmlFor="rfq-phone">Phone / WhatsApp</label>
                <input
                  type="tel" 
                  id="rfq-phone" 
                  className="form-control" 
                  required
                  placeholder="+91 98765 43210"
                  value={values.phone} 
                  onChange={update('phone')}
                  inputMode="tel"
                  autoComplete="tel"
                />
              </div>
            </div>

            <div className="rfq-form-row-2">
              <div className="form-group">
                <SelectMenu label="Product Interest" options={RFQ_PRODUCTS} value={values.product} onChange={(product) => setValues((v) => ({ ...v, product }))} />
              </div>

              <div className="form-group">
                <label htmlFor="rfq-qty">Estimated Quantity</label>
                <input
                  type="text" 
                  id="rfq-qty" 
                  className="form-control"
                  placeholder="e.g. 10 units / 50 panels"
                  value={values.quantity} 
                  onChange={update('quantity')}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label htmlFor="rfq-msg">Project Requirements &amp; Specifications</label>
              <textarea
                id="rfq-msg" 
                className="form-control" 
                rows="3"
                placeholder="Detail your resin requirements, gear ratio, power rating, or target timeline..."
                value={values.message} 
                onChange={update('message')}
                style={{ minHeight: '100px', resize: 'vertical' }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '1.2rem' }}>
              <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.78rem', color: 'var(--text-muted)', cursor: 'pointer', userSelect: 'none' }}>
                <input type="checkbox" required style={{ accentColor: 'var(--accent-orange)' }} />
                <span>I agree to the <a href="/privacy-policy" target="_blank" style={{ color: 'var(--accent-orange)', textDecoration: 'underline' }}>Privacy Policy</a> and authorize processing of my business contact data for this quote.</span>
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.85rem' }}
              disabled={sending}
            >
              {sending ? 'Processing Inquiry…' : 'Submit Inquiry For Quote'}
            </button>

            <div aria-live="polite" style={{ marginTop: '0.5rem' }}>
              {sent && (
                <div className="rfq-feedback rfq-feedback-success">
                  ✓ Thank you! Your RFQ has been received. Our technical team will reach out shortly.
                </div>
              )}
              {error && <div className="rfq-feedback rfq-feedback-error">{error}</div>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
