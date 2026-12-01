import React from 'react';
import { Link } from 'react-router-dom';

/* Custom hand-crafted clean SVG line-art icons for popular cities / landmarks */
export const CITY_ICONS = {
  morbi: (
    /* Jhulto Pul, Morbi's suspension bridge */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M6 44h52" />
      <path d="M14 56V18M50 56V18M11 18h6M47 18h6" />
      <path d="M14 20c6 16 30 16 36 0" />
      <path d="M6 30c3 6 6 9 8 10M58 30c-3 6-6 9-8 10" />
      <path d="M22 31v13M28 34v10M32 35v9M36 34v10M42 31v13" />
      <path d="M6 56h52" strokeWidth="3" />
    </svg>
  ),
  vadodara: (
    /* Laxmi Vilas Palace / Baroda dome monument */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M8 56h48M12 56V38l20-12 20 12v18" />
      <path d="M26 26V16a6 6 0 0 1 12 0v10" />
      <path d="M32 10V6M30 6h4" />
      <path d="M18 38v18M46 38v18M26 42v14h12V42c0-3.3-2.7-6-6-6s-6 2.7-6 6z" />
      <circle cx="20" cy="32" r="2" fill="currentColor" />
      <circle cx="44" cy="32" r="2" fill="currentColor" />
      <line x1="8" y1="56" x2="56" y2="56" strokeWidth="3" />
    </svg>
  ),
  ahmedabad: (
    /* Sidi Saiyyed / Teen Darwaza minarets & arches */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M6 56h52M12 56V24l3-6 3 6v32M46 56V24l3-6 3 6v32" />
      <path d="M18 56V34c0-7.7 6.3-14 14-14s14 6.3 14 14v22" />
      <path d="M24 56V42c0-4.4 3.6-8 8-8s8 3.6 8 8v14" />
      <path d="M15 18V12M49 18V12" />
      <path d="M28 20a6 6 0 0 1 8 0" />
    </svg>
  ),
  surat: (
    /* Diamond / Coastal Maritime Trade Gateway */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M6 56h52" />
      <path d="M14 26l18-16 18 16-18 30z" />
      <path d="M14 26h36M22 26l10 30 10-30M32 10v46" />
      <circle cx="32" cy="10" r="2" fill="currentColor" />
    </svg>
  ),
  rajkot: (
    /* Engineering Machinery & Traditional Step Gate */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M6 56h52M12 56V28h40v28" />
      <path d="M16 28V18h32v10M22 18V10h20v8" />
      <path d="M26 56V40h12v16M20 34h6M38 34h6" />
      <line x1="8" y1="56" x2="56" y2="56" strokeWidth="3" />
    </svg>
  ),
  ankleshwar: (
    /* Chemical & Industrial Plant Towers */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M6 56h52M12 56V32l8-14h8l4 8v30" />
      <path d="M32 56V22l8-10h8l4 6v38" />
      <path d="M18 18v-8h4v8M38 12V6h4v6" />
      <circle cx="20" cy="40" r="2" fill="currentColor" />
      <circle cx="44" cy="34" r="2" fill="currentColor" />
    </svg>
  ),
  bharuch: (
    /* Golden Bridge / Narmada Gateway */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M6 50h52M6 56h52" />
      <path d="M10 50V26l11 12 11-26 11 26 11-12v24" />
      <path d="M10 26h44M21 38v12M32 12v38M43 38v12" />
    </svg>
  ),
  vapi: (
    /* Industrial Manufacturing Plant Hub */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M6 56h52M10 56V28l14 10V22l14 10V16l16 12v28" />
      <path d="M16 46h4v10h-4zM30 46h4v10h-4zM44 46h4v10h-4z" />
    </svg>
  ),
  anand: (
    /* Dairy Processing / Agro Monument */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M6 56h52M16 56V34c0-6 4-10 10-10h12c6 0 10 4 10 10v22" />
      <path d="M26 24V14a6 6 0 0 1 12 0v10" />
      <circle cx="32" cy="40" r="5" />
      <path d="M32 8V4" />
    </svg>
  ),
  bhuj: (
    /* Aina Mahal / Kutch Fortress & Chhatris */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M6 56h52M12 56V34l20-16 20 16v22" />
      <path d="M24 18V8l8-4 8 4v10" />
      <path d="M24 56V42c0-4.4 3.6-8 8-8s8 3.6 8 8v14" />
      <circle cx="18" cy="42" r="2" fill="currentColor" />
      <circle cx="46" cy="42" r="2" fill="currentColor" />
    </svg>
  ),
  navsari: (
    /* Twin Palms & Coastal Heritage Heritage */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M6 56h52M14 56c4-12 8-22 4-36M50 56c-4-12-8-22-4-36" />
      <path d="M18 20c-8-4-12 2-12 2s4-10 14-8c8-6 12 0 12 0s-6-4-14 6z" />
      <path d="M46 20c8-4 12 2 12 2s-4-10-14-8c-8-6-12 0-12 0s6-4 14 6z" />
      <path d="M20 56V42l12-10 12 10v14" />
    </svg>
  ),
  godhra: (
    /* Heritage Step-fort Monument */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M6 56h52M14 56V30h36v26" />
      <path d="M10 30l22-18 22 18" />
      <path d="M26 56V42h12v14" />
      <circle cx="32" cy="24" r="3" />
    </svg>
  ),
  amreli: (
    /* Heritage Gateway & Wind / Agro Hub */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M6 56h52M14 56V26l18-12 18 12v30" />
      <path d="M22 56V38c0-5.5 4.5-10 10-10s10 4.5 10 10v18" />
      <circle cx="32" cy="18" r="2" fill="currentColor" />
    </svg>
  ),
  dahod: (
    /* Railway Workshop & Eastern Gateway */
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="city-svg-icon">
      <path d="M6 56h52M10 56V26h44v30" />
      <path d="M10 26l6-12h32l6 12" />
      <path d="M24 56V42h16v14M20 34h6M38 34h6" />
      <circle cx="32" cy="20" r="3" />
    </svg>
  )
};

export default function PopularCitiesStrip({ activeSlug, cities }) {
  if (!cities || !cities.length) return null;

  return (
    <div className="popular-cities-strip-wrapper">
      <div className="popular-cities-header">
        <span className="popular-cities-tag">Explore Network</span>
        <h3 className="popular-cities-title">Popular Supply Locations</h3>
      </div>
      <div className="popular-cities-scroll-container">
        <div className="popular-cities-track">
          {cities.map((city) => {
            const isActive = activeSlug === city.slug;
            const icon = CITY_ICONS[city.slug] || CITY_ICONS.vadodara;

            return (
              <Link
                key={city.slug}
                to={`/locations/${city.slug}`}
                className={`popular-city-item ${isActive ? 'active' : ''}`}
                title={`Industrial supplies in ${city.name}`}
              >
                <div className="popular-city-icon-box">
                  {icon}
                </div>
                <span className="popular-city-name">{city.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
