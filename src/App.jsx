import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation, matchPath } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PublicLayout from './layouts/PublicLayout';
import ScrollToTop from './components/common/ScrollToTop';

/* HomePage is the landing route for almost every visitor, so it stays in the
   main bundle — lazy-loading it would only add a round trip before the LCP.
   (Only its hero and catalogue: the sections below them are a chunk of their
   own, see HomePage.jsx.) Everything else is split out and fetched on demand. */
import HomePage from './pages/HomePage';
import { lazyPage } from './lib/lazyPage';
import { whenTakenOver } from './lib/takeover';

const AboutPage     = lazyPage(() => import('./pages/AboutPage'));
const ProductsPage  = lazyPage(() => import('./pages/ProductsPage'));
const ProductPage   = lazyPage(() => import('./pages/ProductPage'));
const BlogPage      = lazyPage(() => import('./pages/BlogPage'));
const PostPage      = lazyPage(() => import('./pages/PostPage'));
const GalleryPage   = lazyPage(() => import('./pages/GalleryPage'));
const LocationsPage = lazyPage(() => import('./pages/LocationsPage'));
const CityPage      = lazyPage(() => import('./pages/CityPage'));
const NotFoundPage  = lazyPage(() => import('./pages/NotFoundPage'));
const ContactPage   = lazyPage(() => import('./pages/ContactPage'));
const PrivacyPolicyPage = lazyPage(() => import('./pages/PrivacyPolicyPage'));
const TermsPage     = lazyPage(() => import('./pages/TermsPage'));
const OurTeamsPage   = lazyPage(() => import('./pages/OurTeamsPage'));

/* The admin panel is never touched by public traffic — keep all of it out of
   the visitor's download. */
const AdminLayout    = lazy(() => import('./layouts/AdminLayout'));
const RequireAuth    = lazy(() => import('./components/admin/RequireAuth'));
const LoginPage      = lazy(() => import('./pages/admin/LoginPage'));
const PostsPage      = lazy(() => import('./pages/admin/PostsPage'));
const AnalyticsPage  = lazy(() => import('./pages/admin/AnalyticsPage'));
const PostEditorPage = lazy(() => import('./pages/admin/PostEditorPage'));
const MediaPage      = lazy(() => import('./pages/admin/MediaPage'));
const InquiriesPage  = lazy(() => import('./pages/admin/InquiriesPage'));
const SettingsPage   = lazy(() => import('./pages/admin/SettingsPage'));
const PagesPage      = lazy(() => import('./pages/admin/PagesPage'));

import { API_BASE } from './api/client';

/* Which page an address opens, and the file its code starts from. main.jsx waits
   for that code before taking over a pre-built page; scripts/prerender.mjs links
   its stylesheets in the page's <head>, so the page is never seen unstyled.
   (The home page itself is in the main bundle; its lower half is not.) */
const ROUTE_PAGES = [
  ['/', HomePage, 'src/components/site/HomeBelowFold.jsx'],
  ['/about', AboutPage, 'src/pages/AboutPage.jsx'],
  ['/products', ProductsPage, 'src/pages/ProductsPage.jsx'],
  ['/product/:id', ProductPage, 'src/pages/ProductPage.jsx'],
  ['/gallery', GalleryPage, 'src/pages/GalleryPage.jsx'],
  ['/blog', BlogPage, 'src/pages/BlogPage.jsx'],
  ['/blog/:slug', PostPage, 'src/pages/PostPage.jsx'],
  ['/locations', LocationsPage, 'src/pages/LocationsPage.jsx'],
  ['/locations/:citySlug', CityPage, 'src/pages/CityPage.jsx'],
  ['/contact', ContactPage, 'src/pages/ContactPage.jsx'],
  ['/our-teams', OurTeamsPage, 'src/pages/OurTeamsPage.jsx'],
  ['/privacy-policy', PrivacyPolicyPage, 'src/pages/PrivacyPolicyPage.jsx'],
  ['/terms', TermsPage, 'src/pages/TermsPage.jsx'],
];

const routeFor = (pathname) => ROUTE_PAGES.find(([pattern]) => matchPath(pattern, pathname));

export const routeSource = (pathname) => routeFor(pathname)?.[2] ?? null;

export async function preloadRoute(pathname) {
  await routeFor(pathname)?.[1].preload?.();
}

const getPageKey = (path) => {
  if (path === '/') return 'homepage';
  if (path.startsWith('/product/')) {
    const productId = path.replace('/product/', '');
    return `productpage_${productId}`;
  }
  const clean = path.replace(/[^a-zA-Z0-9]/g, '');
  return clean ? `${clean}page` : 'homepage';
};

/* Page overrides rarely change within a session, so the response is memoised.
   Without this, every back/forward navigation re-hits the API and the visual
   customiser's edits flash in a second time. */
const pageContentCache = new Map();

function fetchPageContent(pageKey) {
  if (pageContentCache.has(pageKey)) return pageContentCache.get(pageKey);

  const promise = fetch(`${API_BASE}/api/pages/${pageKey}`)
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);

  pageContentCache.set(pageKey, promise);
  return promise;
}

const applyPageOverrides = (overrides) => {
  if (!overrides) return;
  Object.entries(overrides).forEach(([selector, value]) => {
    try {
      document.querySelectorAll(selector).forEach((el) => {
        if (!el) return;
        if (el.tagName === 'IMG') {
          const fullUrl = (value.startsWith('http') || value.startsWith('data:')) ? value : `${API_BASE}${value}`;
          if (el.src !== fullUrl) el.src = fullUrl;
        } else if (el.innerText !== value) {
          el.innerText = value;
        }
      });
    } catch (e) { /* a malformed selector from the CMS must not break the page */ }
  });
};

/* Warm the chunks a visitor is most likely to click next, but only once the
   browser is idle and the current page has finished its own work — so the
   prefetch never competes with the initial render. */
function usePrefetchLikelyRoutes() {
  useEffect(() => {
    const prefetch = () => {
      import('./pages/ProductsPage');
      import('./pages/ProductPage');
      import('./pages/AboutPage');
    };

    if ('requestIdleCallback' in window) {
      const handle = window.requestIdleCallback(prefetch, { timeout: 4000 });
      return () => window.cancelIdleCallback(handle);
    }
    const timer = setTimeout(prefetch, 2500);
    return () => clearTimeout(timer);
  }, []);
}

export default function App() {
  const { pathname } = useLocation();

  usePrefetchLikelyRoutes();

  /* The intro curtain is plain HTML and CSS in index.html, so it is on screen
     while this bundle is still downloading — which is the wait it exists to
     cover. All React has to do is report that the app is up; the script beside
     the markup holds the curtain for its minimum run, lifts it, and records in
     sessionStorage that this tab has seen it. Safe to call more than once
     (StrictMode runs effects twice in development). */
  useEffect(() => {
    window.__tpAppMounted?.();
  }, []);

  useEffect(() => {
    const pageKey = getPageKey(pathname);
    let overrides = null;
    let cancelled = false;
    let frame = null;
    let observer = null;

    /* Re-applying overrides itself mutates the DOM, which re-fires the
       observer. Disconnecting around the write and coalescing bursts into a
       single animation frame keeps that from turning into a feedback loop that
       runs querySelectorAll on every keystroke and carousel tick. */
    const reapply = () => {
      frame = null;
      if (!overrides || cancelled) return;
      observer?.disconnect();
      applyPageOverrides(overrides);
      observer?.observe(document.body, { childList: true, subtree: true });
    };

    const schedule = () => {
      if (frame !== null || cancelled) return;
      frame = requestAnimationFrame(reapply);
    };

    fetchPageContent(pageKey).then((res) => {
      if (cancelled || !res?.content) return;

      if (res.content.accentColor) {
        document.documentElement.style.setProperty('--accent-orange', res.content.accentColor);
      }

      overrides = res.content.overrides;
      if (!overrides || Object.keys(overrides).length === 0) return;

      whenTakenOver(() => {
        if (cancelled) return;
        applyPageOverrides(overrides);

        /* Only start watching once there is actually something to re-apply. */
        observer = new MutationObserver(schedule);
        observer.observe(document.body, { childList: true, subtree: true });
      });
    });

    return () => {
      cancelled = true;
      if (frame !== null) cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <AuthProvider>
      <ScrollToTop />
      <Suspense fallback={<div className="route-fallback" aria-busy="true" />}>
        <Routes>
          {/* ── Public site ─────────────────────────────────────────────── */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<PostPage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/locations/:citySlug" element={<CityPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/our-teams" element={<OurTeamsPage />} />
            <Route path="/our-team" element={<Navigate to="/our-teams" replace />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* ── Admin ───────────────────────────────────────────────────── */}
          <Route path="/admin/login" element={<LoginPage />} />
          <Route
            path="/admin"
            element={
              <RequireAuth>
                <AdminLayout />
              </RequireAuth>
            }
          >
            <Route index element={<Navigate to="analytics" replace />} />
            <Route path="posts" element={<PostsPage />} />
            <Route path="posts/new" element={<PostEditorPage />} />
            <Route path="posts/:id" element={<PostEditorPage />} />
            <Route path="media" element={<MediaPage />} />
            <Route path="inquiries" element={<InquiriesPage />} />
            <Route path="pages" element={<PagesPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}
