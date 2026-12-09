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

import { lazy, Suspense, useState, useEffect } from 'react';
import { publicApi } from '../api/client';

/* The hero and the catalogue are what a visitor sees first, so they stay in
   the main bundle. Everything further down the page is fetched as its own
   chunk once this component renders. */
const HomeBelowFold = lazy(() => import('../components/site/HomeBelowFold'));

export default function HomePage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    publicApi.getPageContent('homepage')
      .then(res => {
        if (res && res.content) {
          setData(res.content);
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
        title="Industrial FRP Gratings, Cable Trays & Power Systems" 
        description="Transpower Technologies Pvt. Ltd. manufactures high-efficiency composite FRP gratings, structural profiles, cable trays, industrial gearboxes, and switchgear panels." 
        keywords="FRP gratings, fiberglass cable trays, industrial gear boxes, switchgear panels, pultruded profiles, Transpower"
      />
      <HeroCarousel pageData={data} />
      <ProductCatalog showBadge={false} />
      <Suspense fallback={<div className="home-below-fold-fallback" aria-busy="true" />}>
        <HomeBelowFold />
      </Suspense>
    </>
  );
}
