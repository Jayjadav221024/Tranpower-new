import { CLIENTS } from '../../data/company';
import { imageSize } from '../../utils/imageSize';
import '../../styles/home-sections.css';

/* Renders nothing until real client logos are added to data/company.js — an
   empty "Our Reputed Clients" heading looks worse than no section at all. */
export default function ReputedClients() {
  if (!CLIENTS.length) return null;

  return (
    <section className="section clients-section" id="clients">
      <div className="container">
        <div className="section-header">
          <h2>Our Reputed Clients</h2>
          <p>
            Plants and contractors across the chemical, power, textile and engineering sectors
            specify Transpower equipment.
          </p>
        </div>

        <div className="clients-marquee-container">
          <div className="clients-marquee-track">
            {CLIENTS.map((client, idx) => (
              <div className="client-chip" key={`${client.name}-1-${idx}`}>
                <img src={client.logo} alt={client.name} {...imageSize(client.logo)} loading="lazy" />
              </div>
            ))}
          </div>
          <div className="clients-marquee-track" aria-hidden="true">
            {CLIENTS.map((client, idx) => (
              <div className="client-chip" key={`${client.name}-2-${idx}`}>
                <img src={client.logo} alt="" {...imageSize(client.logo)} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
