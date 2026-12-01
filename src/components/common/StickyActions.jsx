import { useEffect, useState } from 'react';
import { publicApi } from '../../api/client';
import { scrollToTop as scrollWindowToTop } from '../../utils/scroll';
import '../../styles/contact-actions.css';

export default function StickyActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', company: '' });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [emailStatus, setEmailStatus] = useState('pending');   // pending | sent | failed
  const [error, setError] = useState('');

  /* A bare scroll handler fires dozens of times per frame and each call used to
     setState, re-rendering this whole tree mid-scroll. Coalesce into one
     animation frame and only commit when the boolean actually flips. */
  useEffect(() => {
    let frame = null;

    const measure = () => {
      frame = null;
      // Show scroll-to-top button only after scrolling past 1.5 viewport heights
      const next = window.scrollY > window.innerHeight * 1.5;
      setShowScrollTop((prev) => (prev === next ? prev : next));
    };

    const handleScroll = () => {
      if (frame === null) frame = requestAnimationFrame(measure);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    measure();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToTop = () => scrollWindowToTop({ smooth: true });

  const handleInputChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = '/assets/transpower_corporate_brochure.pdf';
    link.download = 'Transpower_Corporate_Brochure.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    setEmailStatus('pending');

    triggerDownload();
    setSuccess(true);

    try {
      const res = await publicApi.sendInquiry({
        name: `${formData.name} (${formData.company || 'No Company'})`,
        email: formData.email,
        phone: formData.phone,
        product: 'Brochure Request',
        message: `Requested product brochure. Company: ${formData.company || 'Not Specified'}`
      });
      setEmailStatus(res?.emailed ? 'sent' : 'failed');
    } catch (err) {
      setEmailStatus('failed');
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSending(false);

      // Clear Form and close modal after short delay
      setTimeout(() => {
        setModalOpen(false);
        setSuccess(false);
        setEmailStatus('pending');
        setFormData({ name: '', phone: '', email: '', company: '' });
      }, 4000);
    }
  };

  return (
    <>
      {/* ── Vertical Sticky Brochure Tab on right scroll bar ── */}
      <button
        onClick={() => setModalOpen(true)}
        className="vertical-brochure-tab"
        title="Download Brochure"
        aria-label="Download Brochure"
      >
        {/* The icon offset lives in CSS, not a style prop: the tab reads
            bottom-to-top on desktop and left-to-right as a pill on mobile, so
            which side needs the gap flips with the writing mode. */}
        <svg className="brochure-tab-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        <span className="brochure-tab-label">Download Brochure</span>
      </button>

      {/* ── Right Bottom actions: Scroll Top ── */}
      <div className="sticky-actions-container">
        {/* Scroll To Top Button */}
        <button
          onClick={scrollToTop}
          className={`sticky-action-btn scroll-top-btn ${showScrollTop ? 'visible' : ''}`}
          title="Scroll to Top"
          aria-label="Scroll to Top"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      </div>



      {/* ── Lead Form Dialog / Modal ── */}
      {modalOpen && (
        <div className="brochure-modal-overlay">
          <div className="brochure-modal-card">
            <button
              className="modal-close-btn"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
            >
              &times;
            </button>
            
            <div className="modal-header">
              <h3>Download Brochure</h3>
              <p>Please provide your business details to receive the high-resolution catalog PDF instantly.</p>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label htmlFor="modal-name">Full Name</label>
                <input
                  type="text"
                  id="modal-name"
                  className="form-control"
                  required
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={handleInputChange('name')}
                  autoComplete="name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="modal-phone">Phone / WhatsApp</label>
                <input
                  type="tel"
                  id="modal-phone"
                  className="form-control"
                  required
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleInputChange('phone')}
                  inputMode="tel"
                  autoComplete="tel"
                />
              </div>

              <div className="form-group">
                <label htmlFor="modal-email">Business Email</label>
                <input
                  type="email"
                  id="modal-email"
                  className="form-control"
                  required
                  placeholder="john@company.com"
                  value={formData.email}
                  onChange={handleInputChange('email')}
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="none"
                />
              </div>

              <div className="form-group">
                <label htmlFor="modal-company">Company Name</label>
                <input
                  type="text"
                  id="modal-company"
                  className="form-control"
                  required
                  placeholder="e.g. Apex Composites"
                  value={formData.company}
                  onChange={handleInputChange('company')}
                  autoComplete="organization"
                />
              </div>

              {error && <div className="modal-error">{error}</div>}
              {success && (
                <div className="modal-success" aria-live="polite">
                  {emailStatus === 'sent'
                    ? '✓ Downloading brochure now — a copy is on its way to your inbox.'
                    : emailStatus === 'failed'
                      ? '✓ Downloading brochure now. We could not email a copy — our team has your details and will follow up.'
                      : '✓ Downloading brochure now...'}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary modal-submit-btn"
                disabled={sending || success}
              >
                {sending ? 'Sending...' : 'Download Catalog PDF'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
