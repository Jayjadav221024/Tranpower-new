import { Link } from 'react-router-dom';
import { imageSize } from '../../utils/imageSize';
import { BRANDS } from '../../data/company';
import '../../styles/home-sections.css';

export default function AuthorizedBrands() {
  if (!BRANDS.length) return null;

  return (
    <section className="section brands-strip-section" id="brands">
      <div className="container">
        <div className="section-header">
          <h2>Authorized Brands</h2>
          <p>
            Transpower is an authorised channel partner for the motor, drive and switchgear
            manufacturers below, supplied with full warranty and technical backing. Pick a
            motor brand to see its range and download its brochure.
          </p>
        </div>

        <div className="brands-strip">
          {/* A motor brand's chip opens that brand's own page. */}
          {BRANDS.map((brand) => (brand.to ? (
            <Link className="brand-chip" key={brand.name} to={brand.to} title={`${brand.name} motors`}>
              <img src={brand.logo} alt={brand.name} {...imageSize(brand.logo)} loading="lazy" />
            </Link>
          ) : (
            <div className="brand-chip" key={brand.name}>
              <img src={brand.logo} alt={brand.name} {...imageSize(brand.logo)} loading="lazy" />
            </div>
          )))}
        </div>
      </div>
    </section>
  );
}
