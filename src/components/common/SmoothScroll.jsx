import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { prefersReducedMotion } from '../../utils/scroll';

/* ==========================================================================
   Smooth wheel scrolling for the public site. Mounted once by PublicLayout.

   A turn of the mouse wheel normally moves the page in steps. With this the
   page glides to where the wheel sent it and eases to a stop; Lenis does the
   easing. It is the real page scroll that moves — not a transformed wrapper —
   so the sticky header, scroll reveal, the progress bar and the scroll-driven
   animations in home-motion.css all carry on exactly as before.

   Only the wheel is taken over. Everything else stays the browser's own:

     - touchscreens     a finger already scrolls smoothly, so nothing runs
     - reduced motion   visitors who ask for less motion get the plain scroll
     - open overlays    search, the gallery viewer, the phone menu and the
                        intro curtain lock the page by setting `overflow` on
                        <html> or <body>; while one is up the wheel is left to
                        the browser, which is what keeps the page still
     - inner scrollers  a results list, a text box or a map scrolls itself
     - keyboard, the scrollbar, #anchor jumps and page changes

   Those last ones are why the glide is cut short on a click, a scroll key or
   a route change (see `settle`): Lenis writes its own position every frame,
   and would otherwise drag the page back from wherever the browser had just
   been asked to take it.
   ========================================================================== */

/* How quickly the page catches up with the wheel, per frame at 60fps.
   Lower is a longer, floatier glide; 1 is no smoothing at all. */
const GLIDE = 0.09;

const SCROLL_KEYS = new Set([' ', 'PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown']);
const LOCKING = new Set(['hidden', 'clip']);

/* True while something has locked the page. Read from computed style, so it
   needs no cooperation from the overlays themselves. */
function pageIsLocked() {
  return LOCKING.has(getComputedStyle(document.documentElement).overflowY)
    || LOCKING.has(getComputedStyle(document.body).overflowY);
}

export default function SmoothScroll() {
  const location = useLocation();
  const settleRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return undefined;

    const lenis = new Lenis({
      lerp: GLIDE,
      autoRaf: true,
      /* Anything that can scroll in the wheel's direction scrolls first. */
      allowNestedScroll: true,
      /* The page's height is not fixed: off-screen sections are placeholders
         until they come near (`content-visibility` in global.css), and the
         lower half of the home page arrives as a later chunk. Lenis's cached
         height lags a quarter-second behind such changes and would stop the
         wheel short of the real bottom; this reads the live height instead. */
      naiveDimensions: true,
      virtualScroll: () => !pageIsLocked(),
    });

    /* Drop the glide where it is and take the page's actual position. stop()
       and start() are the public way to do exactly that, and nothing paints
       between the two. */
    const settle = () => {
      if (lenis.isScrolling !== 'smooth') return;
      lenis.stop();
      lenis.start();
    };
    settleRef.current = settle;

    const onKeyDown = (event) => {
      if (SCROLL_KEYS.has(event.key)) settle();
    };

    /* A section above the screen can change height the first time it is
       drawn (those placeholders again). The browser answers by moving the
       scroll position by the same amount, so that what is on screen stays
       put. Lenis does not know that happened and writes its own position back
       on the next frame — measured here as a 155px jump when scrolling up the
       home page from the bottom. So: whenever the page is not where Lenis
       last put it, the glide is carried over by that difference, start and
       destination both, and continues without a seam.

       Under 2px is rounding — Lenis asks for fractions of a pixel and the
       browser snaps them. */
    const followPage = () => {
      if (lenis.isScrolling !== 'smooth') return;
      const moved = window.scrollY - lenis.animatedScroll;
      if (Math.abs(moved) < 2) return;
      const destination = lenis.targetScroll + moved;
      lenis.animatedScroll += moved;
      lenis.scrollTo(destination, { programmatic: false, lerp: GLIDE });
    };

    window.addEventListener('pointerdown', settle, { capture: true, passive: true });
    window.addEventListener('keydown', onKeyDown, { capture: true, passive: true });
    window.addEventListener('scroll', followPage, { passive: true });

    return () => {
      settleRef.current = null;
      window.removeEventListener('pointerdown', settle, { capture: true });
      window.removeEventListener('keydown', onKeyDown, { capture: true });
      window.removeEventListener('scroll', followPage);
      lenis.destroy();
    };
  }, []);

  /* A new page, or a #section on this one: ScrollToTop is about to move the
     page itself. */
  useLayoutEffect(() => {
    settleRef.current?.();
  }, [location.key]);

  return null;
}
