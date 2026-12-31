import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { StepDone } from '../lib/takeover';
import SiteHeader from '../components/site/SiteHeader';
import SiteFooter from '../components/site/SiteFooter';
import StickyActions from '../components/common/StickyActions';
import CookieConsent from '../components/common/CookieConsent';
import QuotePopup from '../components/common/QuotePopup';
import SiteEffects from '../components/common/SiteEffects';
import SmoothScroll from '../components/common/SmoothScroll';
import { SearchOverlay } from '../components/site/GlobalSearch';

export default function PublicLayout() {
  return (
    <>
      {/* Scroll reveal, count-ups and the progress bar for every public page. */}
      <SiteEffects />
      {/* Eases mouse-wheel scrolling on the public pages; the admin panel,
          which does not use this layout, keeps the browser's own. */}
      <SmoothScroll />
      <SiteHeader />
      <main>
        {/* The boundary sits inside the chrome, so a lazily-loaded page swaps
            the content area only — the header and footer never blank out. */}
        <Suspense fallback={<div className="route-fallback" aria-busy="true" />}>
          <Outlet />
          <StepDone name="page" />
        </Suspense>
      </main>
      <StickyActions />
      <SiteFooter />
      <CookieConsent />
      <QuotePopup />
      {/* Outside <main>, which is briefly transformed on each page change — a
          transformed ancestor would stop this dialog covering the viewport. */}
      <SearchOverlay />
    </>
  );
}
