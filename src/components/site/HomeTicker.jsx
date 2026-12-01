import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { PRODUCT_CARDS } from '../../data/products';
import { BRANDS } from '../../data/company';

/* ==========================================================================
   The moving band under the hero: the product range on the top row, the
   authorised brands on the row below, running in opposite directions.

   Both rows are read from the same data the rest of the site uses, so the
   range appears in catalogue order (motors first) and a brand added to
   data/company.js turns up here without anyone touching this file.

   Styles and the reasoning behind the loop are in styles/home-motion.css
   (section 2). Each row is rendered twice; the copy is what slides into view
   as the original slides out. It is hidden from assistive technology and
   taken out of the tab order — a screen reader hears each row once.
   ========================================================================== */

/* A track has to be at least as wide as the screen for the loop to be
   seamless. Five product names are not, on a wide monitor, so each track
   carries the list more than once. */
const REPEAT = 3;

const repeat = (items) => Array.from({ length: REPEAT }, () => items).flat();

function Track({ items, hidden = false }) {
  return (
    <ul className="ticker-track" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li className="ticker-item" key={`${item.label}-${i}`}>
          <Zap size={18} strokeWidth={2.4} aria-hidden="true" />
          {item.to ? (
            <Link to={item.to} tabIndex={hidden ? -1 : undefined}>{item.label}</Link>
          ) : (
            <span>{item.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function HomeTicker() {
  const range = repeat(PRODUCT_CARDS.map((p) => ({ label: p.title, to: `/product/${p.id}` })));
  const brands = repeat(BRANDS.map((b) => ({ label: b.name })));

  if (!range.length) return null;

  return (
    /* The id keeps this out of the `content-visibility: auto` rule for
       id-less sections in global.css, whose 600px placeholder is five times
       the height of this band. */
    <section id="range-ticker" className="ticker" aria-label="Product range and authorised brands">
      <div className="ticker-row">
        <Track items={range} />
        <Track items={range} hidden />
      </div>

      {brands.length > 0 && (
        <div className="ticker-row ticker-row-reverse">
          <Track items={brands} />
          <Track items={brands} hidden />
        </div>
      )}
    </section>
  );
}
