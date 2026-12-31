import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { CITIES } from '../../data/cities';

/* Where the company supplies, in a sentence a person (or a search engine) can
   read. The names come from data/cities.js, so a city added there gets its
   page, its sitemap entry and its mention here together. */
export default function ServiceArea() {
  const last = CITIES.length - 1;
  return (
    <section id="service-area" className="section home-area">
      <div className="container">
        <div className="section-header">
          <h2>Industrial Supply <span className="text-orange">Across Gujarat</span></h2>
        </div>
        <div className="home-area-card">
          <span className="home-area-icon" aria-hidden="true"><MapPin size={26} /></span>
          <p>
            From our base at 346, GIDC Makarpura, Vadodara, we serve industrial buyers in{' '}
            {CITIES.map((c, i) => (
              <Fragment key={c.slug}>
                {i > 0 && (i === last ? ' and ' : ', ')}
                <Link to={`/locations/${c.slug}`}>{c.name}</Link>
              </Fragment>
            ))}
            .
          </p>
        </div>
      </div>
    </section>
  );
}
