import { useState, useEffect } from 'react';
import SEO from '../components/common/SEO';
import { publicApi } from '../api/client';
import { BRANDS, ACHIEVEMENTS } from '../data/company';
import Testimonials from '../components/site/Testimonials';
import SEOKeywordsBlock from '../components/common/SEOKeywordsBlock';
import CompanyTimeline from '../components/site/CompanyTimeline';
import AwardPhotos from '../components/site/AwardPhotos';
import ComparisonTable from '../components/site/ComparisonTable';
import { Link } from 'react-router-dom';
import '../styles/about.css';
import '../styles/home-sections.css';

const DEFAULT_ABOUT = {
  aboutText: 'Transpower is a globally leading group and one of the prominent names in the Electro-Mechanical Industry. With over six decades of presence, Transpower has achieved consistent growth and built a reputable clientele. The company\'s unwavering commitment to learning, leadership, and innovation has secured its strong position in the Electro-Mechanical industry. We supply standard and certified switchgears, induction motors, and composite materials from our Vadodara Head Office, servicing industrial plants across chemical, marine, and power distribution projects.',
  phone: '+91 98255 07527',
  emails: ['baroda@transpower.net.in'],
  address: '346 GIDC, Makarpura, Vadodara - 390010, Gujarat (India)',
  groupCompanies: [
    { name: 'APIDEL', desc: 'Value Delivered', logo: '/assets/images/logo_apidel.jpg' },
    { name: 'SHREE RAJ', desc: 'Transpower Group of Companies', logo: '/assets/images/logo_shree_raj.jpg' },
    { name: 'TECHNO', desc: 'Techno Sales Agency', logo: '/assets/images/logo_techno.jpg' },
    { name: 'YASH', desc: 'Yash High Voltage', logo: '/assets/images/logo_yash.png' },
    { name: 'KAIVAL', desc: 'Kaival Poultry Farm', logo: '/assets/images/logo_kaival_poultry.png' }
  ],
  leaderImg1: '/assets/images/hemant_patel.png',
  leaderName1: 'Mr. Hemant Patel',
  leaderRole1: 'Director',
  leaderQuote1: '"Transpower\'s success is rooted in our unwavering commitment to excellence, innovation and customer satisfaction. With a dedicated workforce and cutting-edge technology, we continue to lead the Electro-Mechanical industry globally. Our goal is to provide an exceptional experience for our customers, ensuring joy and satisfaction in every interaction."',
  leaderImg2: '/assets/images/kiran_parekh.png',
  leaderName2: 'Mr. Kiran Parekh',
  leaderRole2: 'General Manager',
  leaderQuote2: '"As a General Manager, I am honored to lead a professional team that is dedicated to the company\'s vision & mission. Our commitment to excellence drives everything we do, from delivering outstanding products and services to providing exceptional customer support. We believe in fostering a culture of integrity, teamwork, innovation & excellence within our organization. This culture not only empowers our employees but also ensures that we consistently exceed our customers\' expectations. Thank you for your interest in our organization. We look forward to the opportunity to serve you better."',
  /* The photograph is his own, cropped square to head and shoulders to sit
     with the other two. No message has been supplied yet: the text below is
     lorem ipsum filler and must be replaced before this goes live. */
  leaderImg3: '/assets/images/tushar_mehta.jpg',
  leaderName3: 'Mr. Tushar Mehta',
  leaderRole3: 'Director – Sales',
  leaderQuote3: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."'
};

/* leaderImg1…3 / leaderName1…3 / leaderRole1…3 / leaderQuote1…3 above are
   kept because the admin page editor saves against those keys, but the About
   page no longer shows them: the leaders' messages live on /our-teams. */

export default function AboutPage() {
  const [data, setData] = useState(DEFAULT_ABOUT);

  useEffect(() => {
    publicApi.getPageContent('aboutpage')
      .then(res => {
        if (res && res.content) {
          setData(prev => ({ ...prev, ...res.content }));
        }
      })
      .catch(() => {
        // Quietly fail and keep default layout content
      });
  }, []);

  return (
    <>
      <SEO 
        title="About Us" 
        description="Transpower is a globally leading group and one of the prominent names in Electro-Mechanical Industry with a presence of over six decades." 
        keywords="about Transpower, electro-mechanical group, FRP composites, Hemant Patel director, Kiran Parekh GM, Tushar Mehta sales director, Siemens Champions Club"
      />

      {/* ── About Us Hero Section ── */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About Us</h1>
          <p data-edit-page="aboutpage" data-edit-key="aboutText">{data.aboutText}</p>
        </div>
      </section>

      {/* The leaders' messages used to be repeated here; they are on the Our
          Teams page ("Messages from Our Leaders") only. */}

      {/* ── Development Timeline ── */}
      <section className="timeline-section">
        <div className="container">
          <div className="section-header text-center" style={{ marginBottom: '3rem' }}>
            <div className="badge-tag">Milestones</div>
            <h2 className="section-title">Company Development Timeline</h2>
            <p>
              From 1996 to a group spanning electrical distribution, FRP composites,
              technology services, farming and nutrition — with the certificates and awards earned
              along the way. See how Transpower has grown, year by year:
            </p>
          </div>

          <CompanyTimeline />
        </div>
      </section>



      {/* ── Comparison chart (FRP vs steel, from data/products.js) ── */}
      <ComparisonTable />

      {/* ── Achievements Section ── */}
      <section className="achievements-section">
        <div className="container">
          <div className="section-header text-center" style={{ marginBottom: '4rem' }}>
            <div className="badge-tag">Recognition</div>
            <h2 className="section-title">Our Achievements</h2>
          </div>

          {/* Same list the home page's Achievements section reads. */}
          <div className="achievements-grid">
            {ACHIEVEMENTS.map((item) => (
              <div className="achievement-card" key={item.title}>
                <div className="achievement-icon">{item.emoji}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                {item.list && (
                  <ul className="achv-bullets">
                    {item.list.map((name) => <li key={name}>{name}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <AwardPhotos />
        </div>
      </section>

      {/* ── Authorized Brands ── */}
      <section className="brands-section">
        <div className="container">
          <div className="section-header text-center" style={{ marginBottom: '3.5rem' }}>
            <div className="badge-tag">Partner Ecosystem</div>
            <h2 className="section-title">Authorized Brands</h2>
          </div>

          <div className="brands-grid" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem' }}>
            {BRANDS.map((brand) => {
              const Card = brand.to ? Link : 'div';
              return (
                <Card to={brand.to} className="brand-card" key={brand.name} style={{ flex: '0 1 230px', boxSizing: 'border-box', background: '#fff', padding: '1.25rem 1.75rem', borderRadius: '12px', border: '1px solid #e2e8f0', height: '115px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.01)' }}>
                  <img src={brand.logo} alt={brand.name} style={{ maxHeight: brand.logo.includes('brand_abb') ? '46px' : '68px', maxWidth: '160px', width: '100%', objectFit: 'contain' }} width="160" height="68" loading="lazy" decoding="async" />
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Testimonials (shared with the home page via data/company.js) ── */}
      <Testimonials />
      <SEOKeywordsBlock placement="about" />
    </>
  );
}
