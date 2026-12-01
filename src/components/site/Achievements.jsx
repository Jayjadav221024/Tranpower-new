import { Link } from 'react-router-dom';
import { Trophy, Award, Handshake, Star, ArrowRight } from 'lucide-react';
import { ACHIEVEMENTS, BRANDS, GROUP_OFFICES } from '../../data/company';
import { CITIES } from '../../data/cities';
import AwardPhotos from './AwardPhotos';
import '../../styles/home-sections.css';

const ICONS = { trophy: Trophy, award: Award, handshake: Handshake, star: Star };

/* "CROMPTON GREAVES" → "Crompton Greaves". The brand list is stored in capitals
   for the logo alt text; in a sentence that reads as shouting. */
const titleCase = (name) =>
  name.replace(/[A-Z]+/g, (w) => (w.length <= 3 ? w : w[0] + w.slice(1).toLowerCase())); // ABB, CG stay capitals

/* Every figure is counted from the site's own data rather than typed in, so
   the section cannot drift from the pages it summarises: add a brand, an
   office or a city and the number here moves with it. The Siemens figure is
   the one exception — it restates the "50 Years of Partnership" award above.

   None of these repeat the four statistics already in the hero. */
const salesOffices = GROUP_OFFICES.filter((o) => o.isSalesOffice).length;

const FIGURES = [
  { value: '50+', label: 'Years of Siemens partnership' },
  { value: String(BRANDS.length), label: 'Authorised brand partnerships' },
  { value: String(salesOffices), label: 'Sales offices in Gujarat' },
  { value: String(CITIES.length), label: 'Cities served across Gujarat' },
];

export default function Achievements() {
  if (!ACHIEVEMENTS.length) return null;

  return (
    <section id="achievements" className="achv-section" aria-labelledby="achievements-title">
      <div className="container">
        <div className="section-header">
          <div className="badge-tag">Recognition</div>
          <h2 id="achievements-title">Our <span className="text-orange">Achievements</span></h2>
          <p>Recognition earned over six decades in the electro-mechanical industry.</p>
        </div>

        <div className="achv-layout">
          {/* The gallery page's "Transpower House Team" photograph, with the
              same caption. It replaced the indoor award hand-over shot, which
              was dim and soft at this size.

              team_transpower_house.jpg is gallery_team_office.jpg with the top
              64px taken off. That strip holds the building's name sign, and
              this frame — cropped to fill, then enlarged again for the scroll
              parallax — cut the lettering in half at every width. */}
          <figure className="achv-photo" data-reveal="left">
            <img
              src="/assets/images/team_transpower_house.jpg"
              alt="Transpower team standing in front of Transpower House"
              width="600"
              height="436"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <strong>Transpower House Team</strong>
              <span>Group photograph at our corporate headquarters</span>
            </figcaption>
          </figure>

          <ul className="achv-list">
            {ACHIEVEMENTS.map((item, i) => {
              const Icon = ICONS[item.icon] || Award;
              return (
                <li
                  className="achv-card"
                  key={item.title}
                  data-reveal="right"
                  style={{ '--reveal-delay': `${i * 110}ms` }}
                >
                  <span className="achv-icon" aria-hidden="true">
                    <Icon size={26} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3>
                      {item.title}
                      {item.year && <span className="achv-year">{item.year}</span>}
                    </h3>
                    <p>{item.desc}</p>
                    {item.list && (
                      <ul className="achv-bullets">
                        {item.list.map((name) => <li key={name}>{name}</li>)}
                      </ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <AwardPhotos />

        <ul className="achv-stats" data-reveal>
          {FIGURES.map((fig) => (
            <li className="achv-stat" key={fig.label}>
              <strong data-countup>{fig.value}</strong>
              <span>{fig.label}</span>
            </li>
          ))}
        </ul>

        <div className="achv-foot" data-reveal>
          <p className="achv-partners">
            <strong>Authorised channel partner for </strong>
            {BRANDS.map((b) => titleCase(b.name)).join(' · ')}
          </p>
          <Link to="/about" className="achv-more">
            More about Transpower
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
