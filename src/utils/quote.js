import { scrollToHash } from './scroll';

/* "Request a quote" for a particular product, from any button on the site.

   Opens the quote form (#quote) with `product` (an RFQ_PRODUCTS value)
   already selected. The home page's form is in a lazily-loaded chunk, so it
   may not exist yet when the button is clicked: the choice is kept here as
   well as broadcast, and RfqForm reads it when it mounts. It only applies on
   the page it was made on, so it cannot leak into a later visit to another
   page's form. */
let pending = null;

export function requestQuote(product, { message } = {}) {
  pending = product ? { product, message, path: window.location.pathname } : null;
  if (product) {
    window.dispatchEvent(new CustomEvent('prefillRFQ', { detail: { product, message } }));
  }
  scrollToHash('quote', { smooth: true });
}

/** The product a quote button asked for on this page, if any. */
export function pendingQuoteFor(pathname) {
  return pending && pending.path === pathname ? pending : null;
}

/** Forget it once the visitor has moved to another page. */
export function clearPendingQuote(pathname) {
  if (pending && pending.path !== pathname) pending = null;
}
