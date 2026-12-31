import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../utils/scroll';
import '../../styles/timeline.css';
import { imageSize } from '../../utils/imageSize';

/* ==========================================================================
   Company Development Timeline (About page).

   From 1024px up it is a horizontal year axis: every milestone is a dot on the
   line with its logo on a chip, alternating above and below so two milestones
   a year apart (2012/2013, 2017/2018) never sit on top of each other. Picking
   one moves the orange progress line to it and shows its story in the card
   underneath. Below 1024px the same list is a vertical rail of cards.

   Where a milestone sits is worked out from `year`, so adding one to
   MILESTONES is all it takes — keep them in date order.
   ========================================================================== */

/* A milestone may carry `cert`: the photograph of the certificate or award
   from that year (the same files AwardPhotos shows), drawn in the detail card
   and, on phones, under the milestone text. */
const MILESTONES = [
  /* Start year per the client. TODO(client): confirm the 1996 wording. */
  { year: 1996, name: 'The Beginning', desc: 'The Transpower journey begins in Vadodara.', logo: '/assets/images/group/transpower.png' },
  { year: 1998, name: 'Desai Brothers', desc: 'Acquired Desai Brothers and Company.', logo: '/assets/images/group/transpower.png' },
  { year: 2005, name: 'Transpower Tech', desc: 'Renamed to Transpower Technologies Pvt Ltd, and awarded Siemens Best Performance in LV Motors sales, Gujarat (2004-05).', logo: '/assets/images/group/transpower.png', cert: '/assets/images/achievements/siemens-best-performance-motors-2004-05.png', certLabel: 'Siemens · Best Performance, LV Motors 2004-05' },
  { year: 2010, name: 'Kaival Poultry', desc: 'Launched Livebird and ventured into farming.', logo: '/assets/images/group/kaival-poultry-farm.png' },
  { year: 2012, name: 'Apidel Tech', desc: 'Established Apidel Technologies.', logo: '/assets/images/group/apidel.png' },
  { year: 2013, name: 'ShreeRaj Traders', desc: 'Acquired ShreeRaj Traders.', logo: '/assets/images/group/shree-raj.png' },
  { year: 2017, name: 'Techno Sales', desc: 'Acquired Techno Sales.', logo: '/assets/images/group/techno.png' },
  { year: 2018, name: 'Transpower Composites', desc: 'Expanded into the FRP composites industry, and took part in the CG Power Regional Dealer Conference.', logo: '/assets/images/group/transpower-composites.png', cert: '/assets/images/achievements/cg-dealer-conference-2018.png', certLabel: 'CG Power · Regional Dealer Conference 2018' },
  { year: 2019, name: 'Siemens Champions Club', desc: 'Named to the Siemens Champions Club for technical innovation and sales leadership.', logo: '/assets/images/group/transpower.png', cert: '/assets/images/achievements/siemens-champions-club-2019.png', certLabel: 'Siemens · Champions Club 2019' },
  { year: 2022, name: 'Highest Volume, LV Switchgear', desc: "Siemens award for the highest volume in LV switchgear, FY'22 — marking 50 years of partnership with Siemens.", logo: '/assets/images/group/transpower.png', cert: '/assets/images/achievements/siemens-highest-volume-fy22.png', certLabel: "Siemens · Highest Volume FY'22" },
  { year: 2025, name: 'Nuva Nutrition', desc: 'Launched Nuva Nutrition, extending the group into food and nutrition.', logo: '/assets/images/group/nuva-nutrition.png' },
];

const LAST = MILESTONES.length - 1;

/* Where each logo chip sits on the horizontal axis. Strict up/down
   alternation put 2017 and 2019 on the same side two years apart, and their
   chips overlapped. Instead each milestone takes the side with more room since
   the last chip there; if both sides are crowded it goes on that side's
   second, higher row ("far"), whose longer stem clears the nearer chip. A chip
   is about three years wide at desktop widths. */
const CHIP_YEARS = 3;
const LAYOUT = (() => {
  const lastNear = { up: -Infinity, down: -Infinity };
  const lastFar = { up: -Infinity, down: -Infinity };
  let prev = 'down';
  return MILESTONES.map(({ year }) => {
    const gapUp = year - lastNear.up;
    const gapDown = year - lastNear.down;
    let side;
    if (gapUp === gapDown) side = prev === 'up' ? 'down' : 'up';
    else side = gapUp > gapDown ? 'up' : 'down';
    let far = false;
    if (year - lastNear[side] < CHIP_YEARS && year - lastFar[side] >= CHIP_YEARS) {
      far = true;
      lastFar[side] = year;
    } else {
      lastNear[side] = year;
    }
    prev = side;
    return { side, far };
  });
})();
const HAS_FAR = {
  up: LAYOUT.some((l) => l.side === 'up' && l.far),
  down: LAYOUT.some((l) => l.side === 'down' && l.far),
};
const FAR_OFFSET = 'calc(var(--tl-chip-h) + 0.6rem)';

/* The axis runs from the first milestone to the current year. */
const START_YEAR = MILESTONES[0].year;
const END_YEAR = Math.max(new Date().getFullYear(), MILESTONES[LAST].year);
const SPAN = Math.max(1, END_YEAR - START_YEAR);
const YEARS = Array.from({ length: SPAN + 1 }, (_, i) => START_YEAR + i);
const MILESTONE_YEARS = new Set(MILESTONES.map((m) => m.year));

/** 0 at the first year on the axis, 1 at the last. */
const fractionOf = (year) => (year - START_YEAR) / SPAN;

const PANEL_ID = 'company-timeline-panel';
const HORIZONTAL_QUERY = '(min-width: 1024px)';

/* How long each milestone stays lit while the intro plays through. */
const STEP_MS = 2400;

/* After a visitor picks a milestone, auto mode picks up again after this. */
const RESUME_MS = 8000;

const pad2 = (n) => String(n).padStart(2, '0');

const RATIOS = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1];

/* True from the first time enough of the element is on screen.

   "Enough" is `share` of its own height, capped at a quarter of the viewport:
   the mobile list is taller than the screen, so a plain ratio threshold could
   never be met there. */
function useInView(share) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const needed = Math.min(entry.boundingClientRect.height * share, window.innerHeight * 0.25);
      if (entry.intersectionRect.height >= needed) {
        setInView(true);
        observer.disconnect();
      }
    }, { threshold: RATIOS });

    observer.observe(el);
    return () => observer.disconnect();
  }, [share]);

  return [ref, inView];
}

function Milestone({ item, index, isActive, isReached, onPick, onPreview }) {
  /* Only the vertical (mobile) layout uses this; the horizontal one reveals
     every milestone together, timed to the line drawing past it. */
  const [ref, inView] = useInView(0.4);

  const className = [
    'tl-item',
    LAYOUT[index].side === 'up' ? 'is-up' : 'is-down',
    LAYOUT[index].far && 'is-far',
    isActive && 'is-active',
    isReached && 'is-reached',
    inView && 'is-in',
  ].filter(Boolean).join(' ');

  return (
    <li ref={ref} className={className} style={{ '--f': fractionOf(item.year) }}>
      <button
        type="button"
        className="tl-marker"
        aria-label={`${item.year}: ${item.name}. ${item.desc}`}
        aria-current={isActive ? 'true' : undefined}
        aria-controls={PANEL_ID}
        onClick={onPick}
        onFocus={onPick}
        onMouseEnter={onPreview}
      >
        <span className="tl-chip">
          <img src={item.logo} alt="" width="120" height="56" loading="lazy" decoding="async" />
        </span>
        <span className="tl-stem" />
        <span className="tl-dot" />
      </button>

      {/* Shown in the vertical layout, where there is no detail card. */}
      <div className="tl-body">
        <span className="tl-body-year">{item.year}</span>
        <div className="tl-body-text">
          <h3>{item.name}</h3>
          <p>{item.desc}</p>
          {item.cert && (
            <img className="tl-cert-thumb" src={item.cert} alt={item.certLabel} {...imageSize(item.cert)} loading="lazy" decoding="async" />
          )}
        </div>
      </div>
    </li>
  );
}

export default function CompanyTimeline() {
  const [axisRef, visible] = useInView(0.6);
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hovering, setHovering] = useState(false);

  /* No intro for visitors who asked for less motion: start on the latest
     milestone so every logo is already in full colour. */
  useEffect(() => {
    if (prefersReducedMotion()) {
      setAutoplay(false);
      setActive(LAST);
    }
  }, []);

  /* Auto mode: once the axis has drawn itself, the progress line walks
     through the milestones one by one and keeps going — after the latest it
     pauses a little longer, then starts again from the first. It holds while
     the pointer is over the timeline. When a visitor picks a milestone it
     stops there, and carries on by itself after RESUME_MS without input. */
  useEffect(() => {
    if (!visible || !autoplay || hovering) return undefined;
    if (!window.matchMedia?.(HORIZONTAL_QUERY).matches) return undefined;

    const timer = window.setTimeout(() => {
      setActive((a) => (a >= LAST ? 0 : a + 1));
    }, active >= LAST ? STEP_MS * 2 : STEP_MS);
    return () => window.clearTimeout(timer);
  }, [visible, autoplay, hovering, active]);

  const resumeTimer = useRef(null);
  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);

  const pick = (index) => {
    setAutoplay(false);
    setActive(index);
    window.clearTimeout(resumeTimer.current);
    if (!prefersReducedMotion()) {
      resumeTimer.current = window.setTimeout(() => setAutoplay(true), RESUME_MS);
    }
  };
  const step = (delta) => pick((active + delta + MILESTONES.length) % MILESTONES.length);

  const current = MILESTONES[active];

  return (
    <div
      className={`tl${visible ? ' is-visible' : ''}`}
      style={{
        '--tl-far-up': HAS_FAR.up ? FAR_OFFSET : '0rem',
        '--tl-far-down': HAS_FAR.down ? FAR_OFFSET : '0rem',
      }}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="tl-track">
        <div className="tl-axis" ref={axisRef} style={{ '--tl-progress': fractionOf(current.year) }}>
          <div className="tl-line" aria-hidden="true">
            <span className="tl-line-fill" />
          </div>

          <ol className="tl-years" aria-hidden="true">
            {YEARS.map((year) => {
              const className = [
                'tl-year',
                MILESTONE_YEARS.has(year) && 'is-milestone',
                year === current.year && 'is-active',
                year === END_YEAR && 'is-now',
              ].filter(Boolean).join(' ');
              return (
                <li key={year} className={className} style={{ '--f': fractionOf(year) }}>{year}</li>
              );
            })}
          </ol>

          <ol className="tl-items">
            {MILESTONES.map((item, index) => (
              <Milestone
                key={item.year}
                item={item}
                index={index}
                isActive={index === active}
                isReached={index <= active}
                onPick={() => pick(index)}
                onPreview={() => setActive(index)}
              />
            ))}
          </ol>

          <div className="tl-end" aria-hidden="true">
            <span className="tl-end-label">Today</span>
            <span className="tl-end-dot" />
          </div>
        </div>
      </div>

      <div className="tl-panel">
        <button type="button" className="tl-nav" onClick={() => step(-1)} aria-label="Previous milestone">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        {/* Not announced while the intro is running, or a screen reader would
            read out all eight milestones unprompted. */}
        <div className="tl-card" id={PANEL_ID} aria-live={autoplay ? 'off' : 'polite'}>
          <div className="tl-card-inner" key={active}>
            <span className="tl-card-year">{current.year}</span>
            <span className="tl-card-logo">
              <img src={current.logo} alt="" width="168" height="80" loading="lazy" decoding="async" />
            </span>
            <div className="tl-card-text">
              <h3>{current.name}</h3>
              <p>{current.desc}</p>
            </div>
            {current.cert && (
              <figure className="tl-card-cert">
                <img src={current.cert} alt={current.certLabel} {...imageSize(current.cert)} loading="lazy" decoding="async" />
                <figcaption>{current.certLabel}</figcaption>
              </figure>
            )}
          </div>
        </div>

        <button type="button" className="tl-nav" onClick={() => step(1)} aria-label="Next milestone">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      <p className="tl-count" aria-hidden="true">{pad2(active + 1)} / {pad2(MILESTONES.length)}</p>
    </div>
  );
}
