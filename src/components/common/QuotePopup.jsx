import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/* Decides when the "Get a Quick Quote" popup opens; the dialog itself is a
   separate chunk, fetched only when it is about to be shown.

   It opens once each time the website is opened or reloaded, shortly after the
   intro curtain has lifted — not again while moving between pages — and never
   again on this browser once an enquiry has been sent. */
const loadDialog = () => import('./QuotePopupDialog');
const QuotePopupDialog = lazy(loadDialog);

let shown = false;                     // lasts until the next page load
const SENT_KEY = 'quote_popup_sent';   // localStorage
const DELAY_MS = 1500;                 // lets the hero entrance play first
const RETRY_MS = 3000;

/* /contact already is the form; the legal pages are read from the forms. */
const SKIP = ['/contact', '/privacy-policy', '/terms'];

const read = (store, key) => {
  try { return window[store].getItem(key); } catch { return null; }
};
const write = (store, key) => {
  try { window[store].setItem(key, '1'); } catch { /* storage blocked */ }
};

/* Search, the phone menu or the gallery viewer is open, or the visitor is
   already typing somewhere: do not interrupt, try again later. */
function isBusy() {
  const locked = [document.documentElement, document.body]
    .some((el) => ['hidden', 'clip'].includes(getComputedStyle(el).overflowY));
  return locked || document.hidden || Boolean(document.activeElement?.matches?.('input, textarea, select'));
}

export default function QuotePopup() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const skipped = SKIP.includes(pathname);

  useEffect(() => {
    if (skipped || shown || read('localStorage', SENT_KEY)) return undefined;

    let timer;
    let cancelled = false;
    const attempt = async () => {
      if (isBusy()) { timer = setTimeout(attempt, RETRY_MS); return; }
      try { await loadDialog(); } catch { return; }
      if (cancelled) return;
      if (isBusy()) { timer = setTimeout(attempt, RETRY_MS); return; }
      shown = true;
      setOpen(true);
    };
    const start = () => { timer = setTimeout(attempt, DELAY_MS); };

    if (document.documentElement.classList.contains('app-loading')) {
      window.addEventListener('tp:app-ready', start, { once: true });
    } else {
      start();
    }
    return () => {
      cancelled = true;
      clearTimeout(timer);
      window.removeEventListener('tp:app-ready', start);
    };
  }, [skipped]);

  /* Browser Back while it is open. */
  useEffect(() => () => setOpen(false), [pathname]);

  const handleClose = useCallback(() => setOpen(false), []);
  const handleSent = useCallback(() => write('localStorage', SENT_KEY), []);

  if (!open) return null;
  return (
    <Suspense fallback={null}>
      <QuotePopupDialog onClosed={handleClose} onSent={handleSent} />
    </Suspense>
  );
}
