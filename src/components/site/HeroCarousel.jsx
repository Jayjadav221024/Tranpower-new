import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HERO_PRODUCTS } from '../../data/products';
import { requestQuote } from '../../utils/quote';
import { assetUrl } from '../../api/client';

/* React warns about useLayoutEffect while the page is pre-built on the server,
   where neither kind of effect runs anyway. */
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/* 3s was not long enough to read a product name, let alone the description
   under it — the slide changed while a visitor was still reaching for the chip
   row. Six gave the copy time to be read; the owner then asked for it a little
   quicker, and after trying 4.5 and 3.5 seconds set it to 2.7 themselves.
   That is the owner's chosen value: leave it unless they ask. */
const AUTO_MS = 2700;
const TEXT_SWAP_MS = 240;   // midpoint of the 0.5s image crossfade
const FADE_MS = 500;        // the whole crossfade; no other change starts before it ends

/* What one slide says. The first slide carries the site's headline from the
   CMS, whichever product happens to be first. That headline is written to
   follow a fixed "FRP " (see DEFAULTS in the backend's page.controller.js). A
   product's own title only takes a prefix when it asks for one — printing it
   ahead of every slide gave "FRP FRP CABLE TRAYS" and "FRP INDUSTRIAL GEAR
   BOXES". */
function copyFor(i, pageData) {
  const product = HERO_PRODUCTS[i];
  /* The CMS headline belongs to the FRP slide (slot 0), wherever it sits in
     the order — it used to be the first slide, and now Switchgear is. */
  const isCmsSlide = product.slot === 0;
  const cmsTitle = isCmsSlide ? pageData?.heroTitle : null;
  return {
    product,
    title: cmsTitle || `${product.accent} ${product.rest}`.trim(),
    prefix: cmsTitle ? 'FRP ' : (product.prefix ? `${product.prefix} ` : ''),
    desc: (isCmsSlide && pageData?.heroSubtitle) ? pageData.heroSubtitle : product.desc,
  };
}

/* The three lines of a slide: headline, description, feature pills.
   Rendered once for the slide on screen (`editable`, so the admin inline
   editor can find the headline and description) and once per slide, briefly,
   when the carousel measures how tall its tallest slide is. */
function CopyLines({ copy, editable = false }) {
  /* Only the FRP slide's headline is stored in the CMS, so only it is editable. */
  const edit = (key) => (editable && copy.product.slot === 0 ? { 'data-edit-page': 'homepage', 'data-edit-key': key } : {});
  return (
    <>
      {/* `display: inline` overrides the shimmer's own inline-block.
          An inline-block is sized shrink-to-fit against the *containing
          block*, not the space left on the current line — so as soon as
          the title was long enough to exceed the column, the shimmer
          claimed the full width and shoved the "FRP" prefix onto a line
          of its own. Inline lets the two flow as one sentence.
          The prefix has to stay outside this element: the admin inline
          editor writes back whatever is inside it, keyed on
          data-edit-key, and would save the "FRP " along with the title. */}
      {/* Not a heading: it changes every few seconds. The page's one <h1> is
          the fixed line above it, in HeroCarousel. */}
      <div className="hero-slide-title">
        {copy.prefix}<span className="text-orange" style={{ display: 'inline' }} {...edit('heroTitle')}>{copy.title}</span>
      </div>
      <p {...edit('heroSubtitle')}>{copy.desc}</p>

      <div className="hero-feature-pills">
        {copy.product.pills.map(({ icon: Icon, text }) => (
          <div className="spec-pill" key={text}>
            <div className="spec-pill-icon">
              <Icon size={17} strokeWidth={2} aria-hidden="true" />
            </div>
            <div>{text}</div>
          </div>
        ))}
      </div>
    </>
  );
}

export default function HeroCarousel({ pageData }) {
  const [index, setIndex]     = useState(0);   // product whose text is shown
  const [imgIndex, setImgIndex] = useState(0); // product whose image is on the active layer
  const [activeLayer, setActiveLayer] = useState('a');
  const [layers, setLayers]   = useState({ a: HERO_PRODUCTS[0], b: null });
  const [fading, setFading]   = useState(false);   // a crossfade is in flight
  const [copyOut, setCopyOut] = useState(false);   // the outgoing text is hidden, about to be swapped
  const [chipHover, setChipHover] = useState(false);   // a mouse is over the chip row
  const [chipFocus, setChipFocus] = useState(false);   // keyboard focus is on a chip
  const [tabHidden, setTabHidden] = useState(false);
  const [sizing, setSizing]   = useState(false);   // the slides are mounted off-screen to be measured
  const [copyMinH, setCopyMinH] = useState(0);     // height of the tallest slide's text, in px

  const flight = useRef(null);        // { next, incoming } while a crossfade is in flight
  const leftRef = useRef(null);
  const measureRef = useRef(null);
  const dotsContainerRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  /* The slides change by themselves, and keep doing so.

     They used to stop for as long as a mouse was anywhere over the text or the
     picture. That is most of the first screen, so to anyone who had not moved
     the mouse off it the hero looked as if it never changed at all (measured:
     15 seconds on the picture, no change). And on a phone a single tap stopped
     it for good, because a touchscreen reports the "mouse" arriving and never
     reports it leaving.

     What still holds a slide is a visitor in the act of choosing one: a mouse
     over the chip row, or keyboard focus on a chip. A finger never does. */
  const paused = chipHover || chipFocus;

  /* Crossfade: paint the incoming image on the hidden layer, flip which layer
     is visible, and swap the text at the midpoint of the fade.

     This only records where the carousel is going and raises the two flags;
     the effect below owns the timers. The guard reads a ref, not `fading`: a
     timer or handler left over from an earlier render sees that render's
     `fading`, and could otherwise start a second change on top of the first. */
  function goTo(next) {
    if (flight.current || next === imgIndex) return;
    const incoming = activeLayer === 'a' ? 'b' : 'a';
    flight.current = { next, incoming };
    setLayers((prev) => ({ ...prev, [incoming]: HERO_PRODUCTS[next] }));
    setImgIndex(next);
    setCopyOut(true);
    setFading(true);
  }

  /* The two halves of a crossfade. They used to be two bare setTimeouts
     started from goTo and tracked in refs — and anything that cleared them
     while one was pending (a hot reload in development, for one) left `fading`
     true for good: the headline stayed invisible and the carousel refused
     every click. As an effect of `fading` the timers cannot be orphaned; if
     they are cleared they are started again, and both ends of it put the text
     back on screen. */
  useEffect(() => {
    if (!fading) {
      flight.current = null;
      return undefined;
    }
    const change = flight.current;
    if (!change) {            // nothing to finish — never leave the text hidden
      setCopyOut(false);
      setFading(false);
      return undefined;
    }
    const land = () => {
      setIndex(change.next);
      setActiveLayer(change.incoming);
      setCopyOut(false);
    };
    const swap = setTimeout(land, TEXT_SWAP_MS);
    const done = setTimeout(() => { land(); setFading(false); }, FADE_MS);
    return () => {
      clearTimeout(swap);
      clearTimeout(done);
    };
  }, [fading]);

  /* A page in a background tab keeps its timers but stops drawing, so a slide
     change that started there froze half way: whoever came back to the tab
     found the headline missing and watched it fade in. Nothing changes while
     nobody is looking. */
  useEffect(() => {
    const sync = () => setTabHidden(document.hidden);
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);

  // Auto-advance loop
  useEffect(() => {
    if (paused || fading || tabHidden) return undefined;
    const id = setTimeout(() => goTo((imgIndex + 1) % HERO_PRODUCTS.length), AUTO_MS);
    return () => clearTimeout(id);
  }, [imgIndex, paused, fading, tabHidden]);

  /* The slides do not say the same amount: at tablet width their text runs
     from 221px to 298px tall. Unreserved, that difference moved the dots, the
     statistics, the picture and the whole page under the hero up or down on
     every change. So the text block is held at the height of its tallest
     slide.

     That height depends on the column width and on the web fonts, so it is
     measured, not written down: every slide's text is mounted for one layout
     pass in an invisible box of the same width (`sizing`), the tallest is
     recorded, and the box is gone again before the browser paints. */
  useIsoLayoutEffect(() => {
    if (!sizing) return;
    const box = measureRef.current;
    if (box) {
      /* Rounded up from the exact height. offsetHeight rounds to the nearest
         pixel, which reserved 330px for a slide that is 330.6px tall — the
         shorter slides then sat half a pixel lower than the tallest one. */
      let tallest = 0;
      for (const el of box.children) tallest = Math.max(tallest, el.getBoundingClientRect().height);
      setCopyMinH(Math.ceil(tallest));
    }
    setSizing(false);
  }, [sizing]);

  // Measure again whenever the answer could have changed.
  useEffect(() => {
    const column = leftRef.current;
    if (!column) return undefined;
    const remeasure = () => setSizing(true);

    // Width only: the column's height changes as a result of the measurement.
    let width = column.clientWidth;
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => {
      if (column.clientWidth === width) return;
      width = column.clientWidth;
      remeasure();
    });
    observer?.observe(column);

    // The headline face arrives after first paint and is narrower than its fallback.
    const fonts = document.fonts;
    fonts?.addEventListener?.('loadingdone', remeasure);

    return () => {
      observer?.disconnect();
      fonts?.removeEventListener?.('loadingdone', remeasure);
    };
  }, []);

  /* First measurement, and again when the CMS headline and description arrive.
     A layout effect, so it still happens before the first paint; `sizing` itself
     starts false so that the hidden copies are never written into the page's
     pre-built HTML, where a search engine would read every slide twice. */
  useIsoLayoutEffect(() => {
    setSizing(true);
  }, [pageData?.heroTitle, pageData?.heroSubtitle]);

  // Keep the active chip centred inside its own strip on mobile.
  // Scroll the strip directly instead of scrollIntoView(): scrollIntoView also
  // walks up and scrolls the window, so every 3s auto-advance would yank the
  // page back up to the hero while the visitor is reading further down.
  useEffect(() => {
    const strip = dotsContainerRef.current;
    if (!strip) return;
    if (strip.scrollWidth <= strip.clientWidth) return;   // nothing to scroll
    const activeChip = strip.querySelector('.dot.active');
    if (!activeChip) return;
    const stripRect = strip.getBoundingClientRect();
    const chipRect = activeChip.getBoundingClientRect();
    const left = strip.scrollLeft + (chipRect.left - stripRect.left)
               - (strip.clientWidth - chipRect.width) / 2;
    const max = strip.scrollWidth - strip.clientWidth;
    strip.scrollTo({ left: Math.min(Math.max(0, left), max), behavior: 'smooth' });
  }, [imgIndex]);

  // Touch handlers for swipes
  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
    /* A tap never fires touchmove, so without this the end position was left
       over from the previous swipe and a tap on a dot could be read as a
       swipe in the wrong direction. */
    touchEndX.current = touchStartX.current;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // swipe left -> next slide
        goTo((imgIndex + 1) % HERO_PRODUCTS.length);
      } else {
        // swipe right -> previous slide
        goTo((imgIndex - 1 + HERO_PRODUCTS.length) % HERO_PRODUCTS.length);
      }
    }
  };

  const product = HERO_PRODUCTS[index];

  /* See `paused` above. `pointerType` is what tells a mouse from a finger;
     `:focus-visible` is what tells focus that arrived by keyboard from the
     focus a button keeps after it has been clicked — holding on that would
     leave the slide stuck after every click on a chip. */
  const holdForMouse = (e) => { if (e.pointerType === 'mouse') setChipHover(true); };
  const holdForKeyboard = (e) => { if (e.target.matches?.(':focus-visible')) setChipFocus(true); };

  return (
    <section id="hero" className="hero-section">
      <div 
        className="container hero-grid"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* ── Left: animated product copy ─────────────────────────────── */}
        <div className="hero-left-content" ref={leftRef}>
          {/* What the company does and where, in words that never change. */}
          <h1 className="hero-headline">
            FRP Gratings, Cable Trays and Industrial Electrical Equipment in Vadodara, Gujarat
          </h1>

          {/* Only the per-slide copy crossfades. The chip row and the stats sit
              outside it: they do not change between slides, and fading them
              meant the control a visitor was about to tap went invisible.
              The class is on only until the text is swapped (copyOut), not
              for the whole crossfade — the new lines start arriving at the
              midpoint instead of after a quarter-second of nothing. */}
          <div
            className={`hero-copy${copyOut ? ' is-fading' : ''}`}
            style={copyMinH ? { minHeight: `${copyMinH}px` } : undefined}
          >
            <CopyLines copy={copyFor(index, pageData)} editable />
          </div>

          {/* Chip Row slide selector */}
          {/* The active dot fills as a progress bar, so it has to know both how
              long a slide lasts and when the auto-advance is paused. The fill
              starts the moment the class lands, which is a crossfade ahead of
              the timer actually restarting — hence the TEXT_SWAP offset. */}
          <div
            className="carousel-dots"
            ref={dotsContainerRef}
            role="tablist"
            data-paused={paused || tabHidden}
            style={{ '--hero-dot-ms': `${AUTO_MS + FADE_MS}ms` }}
            onPointerEnter={holdForMouse}
            onPointerLeave={() => setChipHover(false)}
            onFocus={holdForKeyboard}
            onBlur={() => setChipFocus(false)}
          >
            {HERO_PRODUCTS.map((p, i) => (
              <button
                key={p.accent + p.rest}
                className={`dot${i === imgIndex ? ' active' : ''}`}
                role="tab"
                aria-selected={i === imgIndex}
                aria-label={`Show ${p.accent} ${p.rest}`.trim()}
                onClick={() => goTo(i)}
              >
                <span className="dot-text">{p.accent} {p.rest}</span>
              </button>
            ))}
          </div>

          <div className="hero-inline-stats">
            <div>
              <strong>60+</strong>
              <span>Years Experience</span>
            </div>
            <div>
              <strong>3000+</strong>
              <span>Happy Customers</span>
            </div>
            <div>
              <strong>99%</strong>
              <span>Retention</span>
            </div>
          </div>

          {/* Every slide's text, for the one layout pass in which the tallest
              is measured (see `sizing` above). Invisible, out of the flow, and
              last in the column so nothing ahead of it changes position. */}
          {sizing && (
            <div className="hero-copy-measure" ref={measureRef} aria-hidden="true">
              {HERO_PRODUCTS.map((p, i) => (
                <div className="hero-copy" key={p.slot}>
                  <CopyLines copy={copyFor(i, pageData)} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Right: two-layer crossfading showcase ──────────────────── */}
        <div className="hero-center-product">
          <div className="hero-image-stage">
            {['a', 'b'].map((layer) => {
              const item = layers[layer];
              if (!item) return null;
              // Keyed on the product's fixed slot, not its position — see the
              // note on HERO_PRODUCTS.
              const imageKey = `heroImage_${item.slot}`;
              const override = pageData && pageData[imageKey];
              const imgSrc = override || item.image;
              // `framed` describes the bundled file only. A picture uploaded
              // through the CMS keeps the black-removal filter, as every
              // replacement so far has been shot on black.
              const isFramed = item.framed && !override;
              return (
                <img
                  key={layer}
                  src={assetUrl(imgSrc)}
                  data-edit-page="homepage"
                  data-edit-key={imageKey}
                  alt={activeLayer === layer ? item.imgAlt : ''}
                  className={`hero-product-image${activeLayer === layer ? ' is-active' : ''}${isFramed ? ' is-framed' : ''}`}
                  width="490"
                  height="390"
                  decoding="async"
                  fetchpriority={layer === "a" ? "high" : undefined}
                  aria-hidden={activeLayer !== layer}
                />
              );
            })}

            {/* No previous / next arrows on the picture. There were two round
                buttons here; removed at the owner's request — over a product
                photograph they looked heavy. Slides change from the chip row
                on the left, by a swipe, or on their own. */}
          </div>
        </div>
      </div>

      {/* ── Bottom spec + quantity bar ─────────────────────────────────── */}
      <div className="container">
        <div className="hero-bottom-bar">
          <div className="bar-spec-item">
            <span className="bar-spec-label">Selected Model</span>
            <span className="bar-spec-value">{product.model}</span>
          </div>

          <div className="bar-spec-item">
            <span className="bar-spec-label">{product.resinLabel ?? 'Resin Matrix'}</span>
            <span className="bar-spec-value">{product.resin}</span>
          </div>

          {/* Opens the quote form on the product this slide is showing. */}
          <a
            href="#quote"
            className="btn btn-primary"
            onClick={(e) => { e.preventDefault(); requestQuote(product.rfq); }}
          >
            Request a Direct Quote
          </a>
        </div>
      </div>
      <svg style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }} aria-hidden="true">
        <defs>
          <filter id="remove-black" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="
              1 0 0 0 0
              0 1 0 0 0
              0 0 1 0 0
              3 3 3 0 -0.15
            " />
          </filter>
        </defs>
      </svg>
    </section>
  );
}
