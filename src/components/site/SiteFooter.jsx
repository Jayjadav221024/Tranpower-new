import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { publicApi } from '../../api/client';
import { UNIVERSAL_EMAIL, WHATSAPP_DIVISIONS, whatsappLink } from '../../data/company';
import { scrollToHash } from '../../utils/scroll';
import '../../styles/contact-actions.css';

/* Array order is the display order.

   The artwork in /assets/images/group/ is cropped tight to the logo, with no
   white margin baked in — the margin is what made the old 300x140 files read
   as a speck inside their chip.

   A company with no `logo` (or whose file fails to load) is shown as its name
   on the same chip, so the grid never has a blank tile. To add a logo later,
   drop the file in that folder and set `logo` here. */
const GROUP_COMPANIES = [
  { name: 'Apidel Technologies', logo: '/assets/images/group/apidel.png' },
  { name: 'Transpower Technologies', logo: '/assets/images/group/transpower.png' },
  { name: 'Shree Raj Traders', logo: '/assets/images/group/shree-raj.png' },
  { name: 'Techno Sales Agency', logo: '/assets/images/group/techno.png' },
  { name: 'Vasad Multi Speciality Hospital', logo: '/assets/images/group/vasad-hospital.png' },
  { name: 'Nuva 360' },
  { name: 'Kaival Poultry Farm', logo: '/assets/images/group/kaival-poultry-farm.png' },
  { name: 'Nuva Nutrition', logo: '/assets/images/group/nuva-nutrition.png' },
];

function GroupLogo({ company }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(company.logo) && !failed;

  return (
    <div className="footer-group-logo" title={company.name}>
      {showImage ? (
        <img
          src={company.logo}
          alt={company.name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="footer-group-wordmark">{company.name}</span>
      )}
    </div>
  );
}

export default function SiteFooter() {
  const [seoKeywords, setSeoKeywords] = useState(null);

  useEffect(() => {
    publicApi.getPageContent('keyword_stuffing')
      .then((res) => {
        if (res?.content?.generatedText) {
          const isEnabled = res.content.placement 
            ? res.content.placement.footer 
            : res.content.enabled !== false;
          if (isEnabled) {
            setSeoKeywords(res.content.generatedText);
          }
        }
      })
      .catch(() => {});
  }, []);

  /* The quote form lives on the page itself now (top of the home page, foot
     of every product page), not in the footer. Jump to it if this page has
     one; otherwise go to the home page's. */
  const goToQuote = (e) => {
    if (document.getElementById('quote')) {
      e.preventDefault();
      scrollToHash('quote');
    }
  };

  return (
    <footer className="site-footer-new">
      <div className="container">
        {/* Top Footer Section */}
        <div className="footer-top-grid">
          {/* Col 1: About Us Text */}
          <div className="footer-brand-col">
            <h4>About Us</h4>
            <p className="footer-description">
              "Transpower" is a Globally Leading Group and is amongst the few leading names in the Electro-Mechanical Industry. With a presence of over six decades, Transpower has achieved consistent growth and built a reputed clientele.
            </p>
            <p className="footer-description">
              The constant zest to learn, lead and innovate has earned the company a strong position across the engineering sector. We supply certified switchgears, induction motors, and composite materials from our Vadodara facility, servicing industrial plants across chemical, marine, and power distribution projects with an ISO 9001:2015 commitment to excellence.
            </p>
          </div>

          {/* Col 2: Contact Info & Socials */}
          <div className="footer-contact-col">
            <h4>Contact Us</h4>
            <div className="footer-contact-details-list">
              <div className="footer-contact-group">
                <strong>Phone</strong>
                <a href="tel:+919825507527">+91 98255 07527</a>
                <a href="tel:+919825507517">+91 98255 07517</a>
                <a href="tel:+919909957390">+91 99099 57390</a>
              </div>
              <div className="footer-contact-group">
                <strong>Email</strong>
                <a href={`mailto:${UNIVERSAL_EMAIL}`}>{UNIVERSAL_EMAIL}</a>
              </div>
              <div className="footer-contact-group">
                <strong>Address</strong>
                <a 
                  href="https://maps.google.com/?q=Transpower+Technologies+346+GIDC+Makarpura+Vadodara+Gujarat+390010" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="footer-address-link"
                >
                  346 GIDC, Makarpura, Vadodara - 390010, Gujarat (India)
                </a>
              </div>
            </div>

            <div className="footer-social-icons">
              <a href="https://www.facebook.com/TranspowerTech" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8.02 9.71v-6.87H7.54V12h2.48V9.8c0-2.45 1.45-3.81 3.7-3.81 1.08 0 2.22.19 2.22.19v2.44h-1.25c-1.21 0-1.59.75-1.59 1.52V12h2.75l-.44 2.83h-2.31v6.87C18.56 20.87 22 16.84 22 12z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/transpower.technologies/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/transpowertech/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764.785.79.785 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="https://x.com/Transpower_Tech" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter/X">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://www.youtube.com/@TranspowerTechnologies" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="YouTube">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.507 9.388.507 9.388.507s7.518 0 9.388-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 3: Our Group of Companies */}
          <div className="footer-frameworks-col">
            <h4>Our Group of Companies</h4>
            <div className="footer-group-grid">
              {GROUP_COMPANIES.map((company) => (
                <GroupLogo company={company} key={company.name} />
              ))}
            </div>
          </div>

          {/* Col 4: WhatsApp by division + a link to the quote form. */}
          <div className="footer-form-col">
            <h4>WhatsApp Us</h4>
            {/* One row per division: icon, name, who you reach, arrow. */}
            <ul className="footer-wa-list">
              {WHATSAPP_DIVISIONS.map((d) => (
                <li key={d.key}>
                  <a className="footer-wa-item" href={whatsappLink(d)} target="_blank" rel="noopener noreferrer">
                    <span className="footer-wa-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                      </svg>
                    </span>
                    <span className="footer-wa-text">
                      <strong>{d.label}</strong>
                      <small>Chat with our {d.key === 'frp' ? 'FRP' : d.label.toLowerCase()} team</small>
                    </span>
                    <span className="footer-wa-arrow" aria-hidden="true">&rarr;</span>
                  </a>
                </li>
              ))}
            </ul>
            <Link to="/#quote" onClick={goToQuote} className="btn btn-primary footer-quote-btn">
              Request a Quote
            </Link>
          </div>
        </div>


        {/* Footer Bottom Rights */}
        <div className="footer-bottom-new">
          <div>© {new Date().getFullYear()} Transpower Technologies Pvt. Ltd. All Rights Reserved.</div>
          <div className="footer-bottom-links">
            <Link to="/blog">Blog</Link>
            <Link to="/products">Products</Link>
            <Link to="/our-teams">Our Teams</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms of Use</Link>
          </div>
        </div>
        {seoKeywords && (
          <div className="footer-seo-keywords" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.2rem', marginTop: '1.5rem', fontSize: '0.72rem', color: '#64748b', lineHeight: '1.6', textAlign: 'justify' }}>
            <strong>Regional Product Distribution &amp; Coverage:</strong> {seoKeywords}
          </div>
        )}
      </div>
    </footer>
  );
}
