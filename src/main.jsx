import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import Root from './Root';
import { preloadRoute } from './App';
import { initAnalytics } from './lib/analytics';
import { normalisePath } from './lib/head';
import { readInitialData } from './lib/initialData';
import { beginTakeover } from './lib/takeover';
import './styles/global.css';
/* After global.css on purpose: it overrides a handful of its rules. */
import './styles/enhancements.css';
/* Looping and pointer-driven motion; builds on keyframes from the file above. */
import './styles/home-motion.css';

/* Before the first render, so the tracker's opening page view has somewhere to
   go. A no-op unless VITE_GA_MEASUREMENT_ID is set — see lib/analytics.js. */
initAnalytics();

const container = document.getElementById('root');

const app = (data) => (
  <React.StrictMode>
    <BrowserRouter>
      <Root data={data} />
    </BrowserRouter>
  </React.StrictMode>
);

/* The build writes each public page's content into its HTML and names the page
   in data-ssr-path. When that is the page being opened, React takes over the
   markup already on screen. Anything else — the admin panel, the 404 file, a
   blog list filtered by ?tag= — is drawn from scratch as before. */
const { pathname, search } = window.location;
const prebuilt = container.dataset.ssrPath === normalisePath(pathname)
  && !(normalisePath(pathname) === '/blog' && search.includes('tag='));

const start = () => {
  container.replaceChildren();
  ReactDOM.createRoot(container).render(app(null));
};

if (prebuilt) {
  /* The page's own code first, so taking over changes nothing visible. */
  preloadRoute(pathname)
    .then(() => {
      beginTakeover(normalisePath(pathname) === '/' ? ['page', 'home-lower'] : ['page']);
      ReactDOM.hydrateRoot(container, app(readInitialData()));
    })
    .catch(start);
} else {
  start();
}
