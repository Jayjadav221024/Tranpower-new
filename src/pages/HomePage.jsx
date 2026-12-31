import HeroCarousel from '../components/site/HeroCarousel';
import ProductCatalog from '../components/site/ProductCatalog';
import SEO from '../components/common/SEO';
/* The below-the-fold sections import these two themselves, but they now load
   late, and a stylesheet that arrives with a lazy chunk is appended after the
   main one — which would reorder the cascade against global.css. Imported
   here as well, they stay in the main stylesheet, in the order they always
   had. Keep this order: home-sections before blog. */
import '../styles/home-sections.css';
import '../styles/blog.css';

import { Suspense, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { publicApi } from '../api/client';
import { lazyPage } from '../lib/lazyPage';
import { whenTakenOver } from '../lib/takeover';
import { localBusinessLd, websiteLd } from '../config/schema';

const HOME_LD = [localBusinessLd(), websiteLd()];

/* The hero and the catalogue are what a visitor sees first, so they stay in
   the main bundle. Everything further down the page is fetched as its own
   chunk once this component renders. */
const HomeBelowFold = lazyPage(() => import('../components/site/HomeBelowFold'));

export default function HomePage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    publicApi.getPageContent('homepage')
      .then(res => {
        if (res && res.content) {
          whenTakenOver(() => setData(res.content));
          if (res.content.accentColor) {
            document.documentElement.style.setProperty('--accent-orange', res.content.accentColor);
          }
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <SEO 
        title="FRP Gratings, Cable Trays & Switchgear, Vadodara"
        description="Transpower Technologies, Vadodara: FRP gratings, cable trays, gear boxes, electric motors and switchgear for industry in Gujarat. Request a quote."
        jsonLd={HOME_LD}
      />
      <HeroCarousel pageData={data} />
      <section className="home-summary" aria-label="About Transpower Technologies">
        <div className="container">
          <p>
            Transpower Technologies Pvt. Ltd. is an industrial supplier in Vadodara, Gujarat, offering{' '}
            <Link to="/product/molded-gratings">FRP gratings</Link>,{' '}
            <Link to="/product/cable-trays">FRP cable trays</Link>,{' '}
            <Link to="/product/gear-boxes">gear boxes</Link>,{' '}
            <Link to="/product/electric-motors">electric motors</Link> and{' '}
            <Link to="/product/switchgears">switchgear</Link> for chemical, power, water treatment and
            manufacturing sites.
          </p>
        </div>
      </section>
      <ProductCatalog showBadge={false} />
      <Suspense fallback={<div className="home-below-fold-fallback" aria-busy="true" />}>
        <HomeBelowFold />
      </Suspense>
    </>
  );
}

/* A pre-built home page already shows these sections; see lib/lazyPage. */
HomePage.preload = HomeBelowFold.preload;
