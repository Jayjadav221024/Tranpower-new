import { Download } from 'lucide-react';
import '../../styles/brochure-links.css';

/* Download buttons for a page's PDF brochures (data/brochures.js).
   `stacked` lays them out full width, for the product detail column;
   otherwise they sit in a row under the page header. */
export default function BrochureLinks({ docs, stacked = false }) {
  if (!docs?.length) return null;
  return (
    <div className={`brochure-links${stacked ? ' brochure-links--stacked' : ' container'}`}>
      {docs.map((d) => (
        <a
          key={d.href}
          className="brochure-link"
          href={d.href}
          download
          target="_blank"
          rel="noopener noreferrer"
        >
          <Download size={18} aria-hidden="true" />
          <span className="brochure-link__label">Download {d.label}</span>
          {d.size && <span className="brochure-link__meta">PDF · {d.size}</span>}
        </a>
      ))}
    </div>
  );
}
