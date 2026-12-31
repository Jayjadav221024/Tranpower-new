import { Link } from 'react-router-dom';
import { HOME_FAQS } from '../../data/homeFaqs';

/* Every answer is on the page in full, not folded behind a click. */
export default function HomeFaq() {
  return (
    <section id="faq" className="section home-faq">
      <div className="container">
        <div className="section-header">
          <h2>Frequently Asked <span className="text-orange">Questions</span></h2>
        </div>
        <div className="home-faq-grid">
          {HOME_FAQS.map((f) => (
            <div className="home-faq-item" key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
              {f.link && (
                <Link to={f.link.to}>{f.link.label} <span aria-hidden="true">→</span></Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
