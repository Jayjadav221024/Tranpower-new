import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { prefersReducedMotion } from '../../utils/scroll';
import { isTakingOver, whenTakenOver } from '../../lib/takeover';

/* ==========================================================================
   Page motion for the public site, in one place. Mounted once by PublicLayout.

     - scroll reveal    sections and cards fade and slide in as they scroll
                        into view; headings arrive a line at a time
     - count-up         statistics run up from zero the first time they show
     - page change      <main> eases in on each navigation
     - scroll state     progress bar, and a header that settles once you move
     - pointer          cards lean toward the cursor, and the hero follows it

   All of it is driven from here by class name, so no page component has to
   opt in. The entrance styles are in styles/enhancements.css (section 3); the
   looping and pointer-driven ones are in styles/home-motion.css.

   Nothing is hidden unless this file is running: the CSS that hides
   un-revealed elements is scoped to `html.fx-on`, which is set below and
   nowhere else. Visitors who ask for reduced motion get none of it.
   ========================================================================== */

/* What fades in. Listed by the classes the pages already use. */
const REVEAL_TARGETS = [
  /* shared */
  '.section-header',
  '.section-header-row',
  /* home */
  '.product-tabs',
  '.f108-tabs-list',
  '.products-grid > *',
  '.applications-grid > *',
  '.brands-strip > *',
  '.comparison-table-desktop',
  '.comparison-cards-mobile > *',
  '.f108-header',
  '.f108-content-card',
  '.clients-marquee-container',
  '.testimonials-carousel-container',
  '.brochure-grid > *',
  '.rfq-grid-new > *',
  '.blog-grid > .blog-card',
  /* about — the company timeline (.tl-*) is deliberately absent: it runs its
     own entrance, and a second opacity/transform on it would fight that. */
  '.leadership-card',
  '.achievement-card',
  '.brand-card',
  /* gallery, locations, city pages */
  '.gallery-tile',
  '.location-card',
  '.city-card-rich',
  '.city-product-card',
  '.city-nearby-card',
].join(',');

/* These hold still while their children arrive in turn — badge, then title,
   then the line under it. Markup can ask for the same with
   data-reveal="cascade". */
const CASCADE_TARGETS = '.section-header, .section-header-row, .f108-header, .product-tabs';

const COUNT_TARGETS = '[data-countup], .hero-inline-stats strong';

/* Cards in the same row arrive one after another rather than all at once. */
const STAGGER_MS = 85;
const STAGGER_CAP = 5;

/* How long an entrance takes when the stylesheet does not say (see
   --reveal-settle in enhancements.css). */
const SETTLE_MS = 1150;

/* Marks an element as waiting to be revealed, unless the markup already chose
   how it should arrive (data-reveal="left" and friends). */
function tagForReveal(el) {
  if (el.hasAttribute('data-reveal')) return;
  el.setAttribute('data-reveal', el.matches(CASCADE_TARGETS) ? 'cascade' : '');
}

/* The intro curtain (index.html) covers the first visit of a session. Anything
   that should be *seen* happening waits for it to lift. */
function whenAppReady(fn) {
  if (!document.documentElement.classList.contains('app-loading')) {
    fn();
    return () => {};
  }
  window.addEventListener('tp:app-ready', fn, { once: true });
  return () => window.removeEventListener('tp:app-ready', fn);
}

/* "8000+" → 0+, 37+, … 8000+. Whatever surrounds the digits is kept, and the
   exact original text is restored on the last frame. */
function runCountUp(el) {
  const original = el.textContent;
  const match = original.match(/^(\D*)(\d[\d,]*)(.*)$/);
  if (!match) return;

  const [, prefix, digits, suffix] = match;
  const target = parseInt(digits.replace(/,/g, ''), 10);
  if (!Number.isFinite(target) || target <= 0) return;

  /* Held at its final width, or the neighbours shuffle sideways as the number
     gains digits. */
  el.style.minWidth = `${Math.ceil(el.getBoundingClientRect().width)}px`;
  el.setAttribute('data-counting', '');
  el.setAttribute('data-counted', '');   // once per element, however often this file re-runs

  const duration = Math.min(2200, 1000 + String(target).length * 240);
  const startedAt = performance.now();

  const tick = (now) => {
    if (!el.isConnected) return;
    /* A frame's timestamp is taken when the frame begins, which can be a few
       milliseconds before startedAt was read — unclamped, that first frame
       drew a negative number ("-60+"). */
    const t = Math.min(1, Math.max(0, (now - startedAt) / duration));
    const eased = 1 - (1 - t) ** 3;

    if (t < 1) {
      el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
      requestAnimationFrame(tick);
    } else {
      el.textContent = original;
      el.style.minWidth = '';
      el.removeAttribute('data-counting');
    }
  };
  requestAnimationFrame(tick);
}

export default function SiteEffects() {
  const { pathname } = useLocation();
  const progressRef = useRef(null);

  /* ── Scroll reveal + count-up ──────────────────────────────────────────
     A layout effect, so the first batch is tagged before the browser paints:
     tagging after a paint would show each element, hide it, then fade it in. */
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return undefined;

    const root = document.documentElement;
    const main = document.querySelector('main');
    if (!main) return undefined;

    const timers = new Set();

    /* Hands `transition` back to the element's own rules once it has arrived.
       data-inview stays, so a later sibling can still tell it was revealed. */
    const settle = (el) => {
      el.removeAttribute('data-reveal');
      el.style.removeProperty('--reveal-delay');
    };

    const revealer = new IntersectionObserver((entries) => {
      const arriving = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
      if (!arriving.length) return;

      /* How long an entrance runs is the stylesheet's business — a table that
         cascades its rows needs longer than a single card — so it is read from
         --reveal-settle. Every read happens before the first write: taking
         them in turn would recalculate style once per element. */
      const settleAfter = arriving.map((el) => {
        const own = parseFloat(getComputedStyle(el).getPropertyValue('--reveal-settle')) || SETTLE_MS;
        const delay = parseFloat(el.style.getPropertyValue('--reveal-delay')) || 0;
        return own + delay;
      });

      arriving.forEach((el, i) => {
        revealer.unobserve(el);
        el.setAttribute('data-inview', '');

        const timer = setTimeout(() => { timers.delete(timer); settle(el); }, settleAfter[i]);
        timers.add(timer);
      });
    }, { rootMargin: '0px 0px -9% 0px', threshold: 0.01 });

    const counter = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        counter.unobserve(entry.target);
        runCountUp(entry.target);
      });
    }, { threshold: 0.6 });

    /* Two different kinds of "already handled", kept apart on purpose:

         observed / counting  this run of the effect is watching the element.
                              In memory, so it is forgotten with the observers
                              when the effect is torn down — React runs effects
                              twice in development, and a mark left on the DOM
                              by the first run made the second skip everything,
                              leaving the whole page waiting on observers that
                              had already been disconnected.
         data-inview /        the element has finished. On the DOM, so a later
         data-counted         run never hides or re-counts something the
                              visitor has already watched arrive. */
    const observed = new WeakSet();
    const counting = new WeakSet();

    const scan = () => {
      main.querySelectorAll(`${REVEAL_TARGETS}, [data-reveal]`).forEach((el) => {
        if (observed.has(el) || el.hasAttribute('data-inview')) return;
        observed.add(el);
        tagForReveal(el);

        /* Stagger by position among its siblings, unless the markup already
           asked for a specific delay. */
        if (!el.style.getPropertyValue('--reveal-delay') && el.parentElement) {
          const index = Array.prototype.indexOf.call(el.parentElement.children, el);
          const step = Math.min(index % 6, STAGGER_CAP);
          if (step > 0) el.style.setProperty('--reveal-delay', `${step * STAGGER_MS}ms`);
        }
        revealer.observe(el);
      });

      main.querySelectorAll(COUNT_TARGETS).forEach((el) => {
        if (counting.has(el) || el.hasAttribute('data-counted')) return;
        counting.add(el);
        counter.observe(el);
      });
    };

    /* Pages arrive late (lazy routes, the blog fetch, a filter tab swapping
       the product cards). Observer callbacks run before the next paint, so
       scanning straight away here is what keeps new content from flashing. */
    const watcher = new MutationObserver((records) => {
      /* A count-up rewrites its own text sixty times a second. */
      if (records.every((r) => r.target.nodeType === 1 && r.target.hasAttribute('data-counting'))) return;
      scan();
    });

    let stopWaiting = () => {};
    const start = () => {
      root.classList.add('fx-on');
      scan();
      watcher.observe(main, { childList: true, subtree: true });
    };

    /* Tag now so nothing paints un-hidden, but only start *revealing* once the
       curtain is up — observers fire immediately for what is already on
       screen, and that would play the entrance where nobody can see it. */
    if (root.classList.contains('app-loading')) {
      main.querySelectorAll(`${REVEAL_TARGETS}, [data-reveal]`).forEach(tagForReveal);
      root.classList.add('fx-on');
      stopWaiting = whenAppReady(() => { stopWaiting = whenTakenOver(start); });
    } else if (isTakingOver()) {
      /* A pre-built page with no curtain: the visitor can already see the top of
         it. That part stays as it is; only what is further down arrives. */
      stopWaiting = whenTakenOver(() => {
        const fold = window.innerHeight;
        main.querySelectorAll(`${REVEAL_TARGETS}, [data-reveal]`).forEach((el) => {
          if (el.getBoundingClientRect().top < fold) el.setAttribute('data-inview', '');
        });
        start();
      });
    } else {
      start();
    }

    return () => {
      stopWaiting();
      watcher.disconnect();
      revealer.disconnect();
      counter.disconnect();
      timers.forEach(clearTimeout);
      root.classList.remove('fx-on');
    };
  }, []);

  /* ── Page change ───────────────────────────────────────────────────────── */
  useLayoutEffect(() => {
    /* Nothing is entering when the page was already on screen. */
    if (prefersReducedMotion() || isTakingOver()) return;
    const main = document.querySelector('main');
    if (!main) return;
    main.classList.remove('page-enter');
    /* Reading layout between the two writes is what makes the browser treat
       the class as newly added and restart the animation. */
    void main.offsetWidth;
    main.classList.add('page-enter');
  }, [pathname]);

  /* ── Scroll progress + header state ────────────────────────────────────
     Written straight to the DOM from one animation frame per scroll burst;
     putting scroll position in React state would re-render on every pixel. */
  useEffect(() => {
    const header = document.querySelector('.site-header-new');
    const bar = progressRef.current;
    let frame = null;

    const update = () => {
      frame = null;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      header?.classList.toggle('is-scrolled', y > 12);
      bar?.style.setProperty('--scroll-progress', max > 0 ? Math.min(1, y / max).toFixed(4) : '0');
    };
    const onScroll = () => { if (frame === null) frame = requestAnimationFrame(update); };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
      header?.classList.remove('is-scrolled');
    };
  }, [pathname]);

  /* ── Pointer: cards lean toward the cursor, the hero follows it ────────
     One listener on <main> for every card on every page, rather than a pair
     on each card: cards come and go (filter tabs, lazy routes) and nothing
     has to be re-attached when they do. The handler only records the event;
     the work happens once per animation frame, and all of it is custom
     properties — the looks are in styles/home-motion.css.

       on the card under the pointer   --mx --my   pointer position inside it (px)
                                       --rx --ry   lean toward the pointer (deg)
       on the hero section             --px --py   pointer position across it, -1…1

     Mouse only: a finger has no hover, and a touch-drag is a scroll. */
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    const main = document.querySelector('main');
    if (!main) return undefined;

    const TILT_TARGETS = '.product-card, .achv-card, .app-card';
    const MAX_LEAN_X = 5;   // degrees, top-to-bottom
    const MAX_LEAN_Y = 6;   // degrees, side-to-side
    const CARD_PROPS = ['--mx', '--my', '--rx', '--ry'];

    let frame = null;
    let lastEvent = null;
    let activeCard = null;
    let hero = null;

    const release = (card) => CARD_PROPS.forEach((prop) => card.style.removeProperty(prop));

    const centreHero = () => {
      if (!hero) return;
      hero.style.setProperty('--px', '0');
      hero.style.setProperty('--py', '0');
    };

    const apply = () => {
      frame = null;
      const e = lastEvent;
      if (!e) return;

      const card = e.target instanceof Element ? e.target.closest(TILT_TARGETS) : null;
      if (card !== activeCard) {
        if (activeCard) release(activeCard);
        activeCard = card;
      }
      if (card) {
        const box = card.getBoundingClientRect();
        const x = e.clientX - box.left;
        const y = e.clientY - box.top;
        card.style.setProperty('--mx', `${x.toFixed(1)}px`);
        card.style.setProperty('--my', `${y.toFixed(1)}px`);
        card.style.setProperty('--ry', `${((x / box.width - 0.5) * 2 * MAX_LEAN_Y).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${((0.5 - y / box.height) * 2 * MAX_LEAN_X).toFixed(2)}deg`);
      }

      /* Looked up lazily and re-checked: the home page, and its hero with it,
         is unmounted on every navigation away. */
      if (!hero?.isConnected) hero = document.getElementById('hero');
      if (hero) {
        const box = hero.getBoundingClientRect();
        if (e.clientY >= box.top && e.clientY <= box.bottom) {
          hero.style.setProperty('--px', (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
          hero.style.setProperty('--py', (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
        } else {
          centreHero();
        }
      }
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      lastEvent = e;
      if (frame === null) frame = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      lastEvent = null;
      if (activeCard) {
        release(activeCard);
        activeCard = null;
      }
      centreHero();
    };

    main.addEventListener('pointermove', onMove, { passive: true });
    main.addEventListener('pointerleave', onLeave);
    return () => {
      main.removeEventListener('pointermove', onMove);
      main.removeEventListener('pointerleave', onLeave);
      if (frame !== null) cancelAnimationFrame(frame);
      onLeave();
    };
  }, []);

  return <div className="scroll-progress" ref={progressRef} aria-hidden="true" />;
}
