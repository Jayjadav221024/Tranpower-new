import { TESTIMONIALS } from '../../data/company';
import { QuoteOrbit } from '../ui/quote-orbit';
import '../../styles/home-sections.css';

/* "Our Happy Customers" — home page and About page.

   Each customer is an avatar orbiting a slowly turning globe; the one in focus
   opens into the card with their quote. Moves on by itself, pauses under the
   pointer, and the globe can be dragged. Quotes, names and companies come from
   TESTIMONIALS in data/company.js — add one there and it joins the orbit.

   The dot colours are the site's own palette, repeated if there are more
   customers than colours. The globe is drawn on a canvas, which cannot read
   CSS variables, so its colours are written out here. */
const DOT_COLORS = ['#d9653b', '#14607a', '#0e1a2b', '#e28a64', '#0f4d63', '#b24a21'];

const VOICES = TESTIMONIALS.map((t, i) => ({
  name: t.author,
  role: t.company,
  quote: t.quote,
  color: DOT_COLORS[i % DOT_COLORS.length],
}));

export default function Testimonials() {
  if (!VOICES.length) return null;

  return (
    <section className="testimonials-orbit-section" id="testimonials" aria-label="Customer testimonials">
      {/* Same width as the navbar (.container). */}
      <div className="container">
      <QuoteOrbit
        voices={VOICES}
        eyebrow="TESTIMONIALS"
        title="Our Happy Customers"
        subtitle="What plant engineers and procurement teams say about working with Transpower."
        interval={8000}
        background="#f4f6f9"
        color="#0e1a2b"
        mutedColor="#56677e"
        accent="#d9653b"
        globeColor="#0e1a2b"
        lineColor="#dce3ec"
        cardColor="rgba(255, 255, 255, 0.97)"
        titleFont="var(--font-display)"
        titleUppercase
        font="var(--font-sans)"
        uiFont="var(--font-sans)"
        frame={false}
        autoHeight
        className="testimonials-orbit"
      />
      </div>
    </section>
  );
}
