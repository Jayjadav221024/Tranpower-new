import { SITE_ORIGIN, SITE_NAME, absoluteUrl } from '../config/site';

/* The <head> tags one page needs, as plain data.

   Used twice, which is the point: the build writes them into each page's HTML
   (entry-server.jsx), and the browser applies the same ones when a visitor
   moves between pages (SEO.jsx). One list, so the two cannot disagree. */

const SUFFIX = ' | Transpower';

/** "/about/" and "/about" are one page; the canonical form has no slash. */
export const normalisePath = (path = '/') => path.replace(/\/+$/, '') || '/';

const clip = (text, max = 165) => {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[\s,;:.–—-]+$/, '')}…`;
};

export function buildHead({
  title, description, path = '/', image = '/assets/images/hero_frp_grating.webp',
  type = 'website', noindex = false, jsonLd,
}) {
  /* An article's own SEO title may already end with the company's name. */
  const named = !title || /transpower/i.test(title);
  /* A long article title keeps its own words: search results cut at about 60
     characters, and the company name would be the part that shows. */
  const fits = title && title.length + SUFFIX.length <= 70;
  const fullTitle = !title ? SITE_NAME : named || !fits ? title : `${title}${SUFFIX}`;
  const desc = clip(description);
  const url = absoluteUrl(normalisePath(path));
  const imageUrl = /^https?:/.test(image) ? image : `${SITE_ORIGIN}${image}`;

  return {
    title: fullTitle,
    /* A page that must not be indexed names no canonical address. */
    canonical: noindex ? null : url,
    metas: [
      ['name', 'description', desc],
      ['name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow'],
      ['property', 'og:type', type],
      ['property', 'og:site_name', SITE_NAME],
      ['property', 'og:title', fullTitle],
      ['property', 'og:description', desc],
      ['property', 'og:image', imageUrl],
      ['property', 'og:url', noindex ? null : url],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', fullTitle],
      ['name', 'twitter:description', desc],
      ['name', 'twitter:image', imageUrl],
    ],
    jsonLd: (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).filter(Boolean),
  };
}

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** JSON that is safe inside a <script>: no "</script>" can end it early. */
export const safeJson = (value) => JSON.stringify(value)
  .replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

export function headToHtml(head) {
  return [
    `<title>${esc(head.title)}</title>`,
    ...head.metas.filter(([, , v]) => v).map(([a, k, v]) => `<meta ${a}="${k}" content="${esc(v)}">`),
    head.canonical && `<link rel="canonical" href="${esc(head.canonical)}">`,
    ...head.jsonLd.map((b) => `<script type="application/ld+json" data-seo="jsonld">${safeJson(b)}</script>`),
  ].filter(Boolean).join('\n  ');
}

export function applyHead(head) {
  document.title = head.title;

  for (const [attr, key, value] of head.metas) {
    let el = document.head.querySelector(`meta[${attr}="${key}"]:not([data-host-guard])`);
    if (!value) { el?.remove(); continue; }
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  }

  let link = document.head.querySelector('link[rel="canonical"]');
  if (!head.canonical) {
    link?.remove();
  } else {
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', head.canonical);
  }

  /* Replaced outright: schema left over from the last page would describe the
     wrong one. */
  document.head.querySelectorAll('script[data-seo="jsonld"]').forEach((s) => s.remove());
  for (const block of head.jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo', 'jsonld');
    script.textContent = JSON.stringify(block);
    document.head.appendChild(script);
  }
}
