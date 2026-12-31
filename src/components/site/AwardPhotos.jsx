import { AWARD_PHOTOS, AWARD_EVENT_PHOTOS } from '../../data/company';

/* ==========================================================================
   The row of award photographs — medals, trophies and certificates.

   Used in two places: the home page's Achievements section (dark background)
   and the About page's (light). Each picture sits on its own white tile, so
   the same markup reads on both. Styles: section 4a of enhancements.css.

   The pictures are 300×300 and several have transparent corners, which is why
   the tile is white rather than letting the section colour show through.
   ========================================================================== */
export default function AwardPhotos({ heading = 'Awards & Certificates' }) {
  if (!AWARD_PHOTOS.length) return null;

  return (
    <div className="award-photos-block" data-reveal>
      {heading && <h3 className="award-photos-title">{heading}</h3>}

      <ul className="award-photos">
        {AWARD_PHOTOS.map((photo) => (
          <li className="award-photo" key={photo.src}>
            <figure>
              <img
                src={photo.src}
                alt={photo.alt}
                width="300"
                height="300"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <strong>{photo.title}</strong>
                {photo.note && <span>{photo.note}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {/* The occasion itself: wider photographs, captioned over the picture. */}
      <ul className="award-events">
        {AWARD_EVENT_PHOTOS.map((photo) => (
          <li key={photo.src}>
            <figure className="award-event">
              <img src={photo.src} alt={photo.alt} width="1200" height="900" loading="lazy" decoding="async" />
              <figcaption>
                <strong>{photo.title}</strong>
                <span>{photo.note}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
