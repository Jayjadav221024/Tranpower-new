import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { publicApi } from '../../api/client';
import { RFQ_PRODUCTS } from '../../data/products';
import { CITIES } from '../../data/cities';
import { prefersReducedMotion } from '../../utils/scroll';
import SelectMenu from './SelectMenu';
import '../../styles/quote-popup.css';

const EMPTY = {
  name: '', company: '', phone: '', email: '', city: '', product: '',
  quantity: '', message: '', contactBy: 'Phone',
};
const CITY_OPTIONS = [...CITIES.map((c) => ({ value: c.name, label: c.name })), { value: 'Other', label: 'Other' }];
const CONTACT_BY = ['Phone', 'WhatsApp', 'Email'];
const LEAVE_MS = 260;   // matches the closing transition in quote-popup.css

/* A native <dialog>, so focus stays inside it, Escape closes it and it sits
   above the cookie banner without a z-index. */
export default function QuotePopupDialog({ onClosed, onSent }) {
  const dialogRef = useRef(null);
  const headingRef = useRef(null);
  const closing = useRef(false);
  const [leaving, setLeaving] = useState(false);
  const [values, setValues] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const root = document.documentElement;
    root.style.setProperty('--qp-scrollbar', `${window.innerWidth - root.clientWidth}px`);
    root.classList.add('qp-lock');
    if (!dialog.open) dialog.showModal();
    /* On the heading, not a field: a field would raise the phone keyboard. */
    headingRef.current?.focus({ preventScroll: true });
    return () => {
      root.classList.remove('qp-lock');
      root.style.removeProperty('--qp-scrollbar');
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    if (sent) headingRef.current?.focus({ preventScroll: true });
  }, [sent]);

  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setLeaving(true);
    timer.current = setTimeout(onClosed, prefersReducedMotion() ? 0 : LEAVE_MS);
  }, [onClosed]);

  const update = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));
  const untouched = Object.keys(EMPTY).every((k) => values[k] === EMPTY[k]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setError('');
    /* The enquiry record has no company, city or contact-preference fields, so
       they lead the message, where the sales team sees them. */
    const facts = `Company: ${values.company} | City: ${values.city} | Contact by: ${values.contactBy}`;
    try {
      await publicApi.sendInquiry({
        name: values.name,
        email: values.email,
        phone: values.phone,
        product: values.product,
        quantity: values.quantity,
        message: values.message ? `${facts}\n\n${values.message}` : facts,
      });
      onSent();
      setSent(true);
    } catch (ex) {
      setError(ex.message || 'Could not send your enquiry. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={`qp${leaving ? ' is-leaving' : ''}`}
      aria-labelledby="qp-title"
      onCancel={(e) => { e.preventDefault(); close(); }}
      /* The close event arrives late. In development StrictMode closes and
         reopens the dialog on mount, and the event from that first close must
         not shut the one now open. */
      onClose={(e) => { if (!e.currentTarget.open) onClosed(); }}
      /* A click beside the panel closes it, unless that would lose typing. */
      onMouseDown={(e) => { if (e.target === e.currentTarget && (untouched || sent)) close(); }}
    >
      <div className="qp-panel">
        <header className="qp-head">
          <h2 id="qp-title" ref={headingRef} tabIndex={-1}>{sent ? 'Thank you' : 'Get a Quick Quote'}</h2>
          <button type="button" className="qp-close" onClick={close} aria-label="Close">
            <X size={22} aria-hidden="true" />
          </button>
        </header>

        {sent ? (
          <div className="qp-body qp-done">
            <CheckCircle2 size={48} aria-hidden="true" />
            <p>We have received your requirement. Our team will get back to you with the best price.</p>
            <button type="button" className="btn btn-primary" onClick={close}>Continue to website</button>
          </div>
        ) : (
          <form className="qp-form" onSubmit={handleSubmit}>
            <div className="qp-body">
              <p className="qp-lead">
                Authorised Siemens channel partner for switchgear, motors &amp; gearboxes. Share your requirement and our team will get back to you with the best price.
              </p>

              <div className="qp-grid">
                <label>Full name *
                  <input className="form-control" required maxLength={120} autoComplete="name" placeholder="Your name" value={values.name} onChange={update('name')} />
                </label>
                <label>Company *
                  <input className="form-control" required maxLength={160} autoComplete="organization" placeholder="Company / firm name" value={values.company} onChange={update('company')} />
                </label>
                <label>Mobile number *
                  <input className="form-control" type="tel" required maxLength={40} autoComplete="tel" placeholder="+91 98xxx xxxxx" value={values.phone} onChange={update('phone')} />
                </label>
                <label>Email *
                  <input className="form-control" type="email" required maxLength={160} autoComplete="email" placeholder="name@company.com" value={values.email} onChange={update('email')} />
                </label>
                <SelectMenu label="City" required placeholder="Select your city" options={CITY_OPTIONS} value={values.city} onChange={(v) => setValues((cur) => ({ ...cur, city: v }))} />
                <SelectMenu label="Product required" required placeholder="Select a product" options={RFQ_PRODUCTS} value={values.product} onChange={(v) => setValues((cur) => ({ ...cur, product: v }))} />
                <label className="qp-wide">Rating / model / quantity
                  <input className="form-control" maxLength={120} placeholder="e.g. 3VA 250A 4P × 10 nos, or 15 HP IE3 4-pole motor" value={values.quantity} onChange={update('quantity')} />
                </label>
                <label className="qp-wide">Requirement details
                  <textarea className="form-control" rows={3} maxLength={3000} placeholder="Application, delivery location, timeline, or anything else we should know" value={values.message} onChange={update('message')} />
                </label>
                <fieldset className="qp-wide qp-choice">
                  <legend>Contact me by</legend>
                  {CONTACT_BY.map((c) => (
                    <label key={c}>
                      <input type="radio" name="qp-contact" value={c} checked={values.contactBy === c} onChange={update('contactBy')} /> {c}
                    </label>
                  ))}
                </fieldset>
                <label className="qp-wide qp-consent">
                  <input type="checkbox" required />
                  <span>I agree to the <a href="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a> and to being contacted about this enquiry.</span>
                </label>
              </div>
            </div>

            <footer className="qp-foot">
              {error && <p className="qp-error" role="alert">{error}</p>}
              <button type="submit" className="btn btn-primary" disabled={sending}>
                {sending ? 'Sending...' : 'Get my quote'}
              </button>
            </footer>
          </form>
        )}
      </div>
    </dialog>
  );
}
