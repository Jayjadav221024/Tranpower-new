import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import { UNIVERSAL_EMAIL } from '../data/company';
import '../styles/teams.css';

/* "Messages from Our Leaders", in display order. */
const LEADERS = [
  {
    name: 'Mr. Hemant Patel',
    role: 'Director',
    image: '/assets/images/hemant_patel.png',
    message: "Transpower's success is rooted in our unwavering commitment to excellence, innovation and customer satisfaction. With a dedicated workforce and cutting-edge technology, we continue to lead the Electro-Mechanical industry globally. Our goal is to provide an exceptional experience for our customers, ensuring joy and satisfaction in every interaction.",
  },
  {
    name: 'Mr. Kiran Parekh',
    role: 'General Manager',
    image: '/assets/images/kiran_parekh.jpg',
    message: "As a General Manager, I am honored to lead a professional team that is dedicated to the company's vision & mission. Our commitment to excellence drives everything we do, from delivering outstanding products and services to providing exceptional customer support. We believe in fostering a culture of integrity, teamwork, innovation & excellence within our organization.",
  },
  {
    name: 'Mr. Tushar Mehta',
    role: 'Director – Sales',
    image: '/assets/images/tushar_mehta.jpg',
    message: 'I believe every customer should be able to count on the same standard of service from every company in the Transpower Group. That starts with listening, understanding what is at stake, and recommending a solution that meets their needs. As Director – Sales, I take responsibility for how we serve our customers across the Group and expect every sales team to follow through on its commitments. Whether a customer is planning a new project or sourcing a critical replacement, they can expect sound technical advice, timely updates, and dependable support after delivery.',
  },
];

/* Each division head with the team under them. Add a person to a division by
   adding them to its `team`; a card with no photo shows initials.
   Anand Umraniya and Jagruti Panchal were removed at the client's request. */
const DIVISIONS = [
  {
    name: 'Front Sales Team',
    head: { name: 'Urjit Naik', designation: 'Front Sales Team Lead', image: '/assets/images/urjit_naik.jpg' },
    team: [
      { name: 'Rohan', designation: 'Front Sales Team' },
      { name: 'Ashishkumar Kushvaha', designation: 'Front Sales Team', image: '/assets/images/ashishkumar_kushvaha.jpg' },
      { name: 'Haard Trivedi', designation: 'Front Sales Team' },
    ],
  },
  {
    name: 'Switchgear',
    head: { name: 'Viral Shah', designation: 'Switchgear Division Head', image: '/assets/images/viral_shah.jpg' },
    team: [
      { name: 'Hevni', designation: 'Switchgear Team' },
      { name: 'Unnati', designation: 'Switchgear Team' },
    ],
  },
  {
    name: 'Motors',
    head: { name: 'Dhara Panchal', designation: 'Motors Division Head', image: '/assets/images/dhara_panchal.jpg' },
    team: [
      { name: 'Saji Varghese', designation: 'Motors Technical Specialist', image: '/assets/images/saji_varghese.jpg' },
      { name: 'Rajesh Dutta', designation: 'Motors Team', image: '/assets/images/rajesh_dutta.jpg' },
      { name: 'Divya Patel', designation: 'Motors Team', image: '/assets/images/divya_patel.jpg' },
    ],
  },
  {
    name: 'FRP Products',
    head: { name: 'Rajesh Dutta', designation: 'FRP Products Division Head', image: '/assets/images/rajesh_dutta.jpg' },
    team: [],
  },
  {
    name: 'General Industrial Sales',
    head: { name: 'Urjit Naik', designation: 'General Industrial Sales Head', image: '/assets/images/urjit_naik.jpg' },
    team: [
      { name: 'Viral Shah', designation: 'General Industrial Sales', image: '/assets/images/viral_shah.jpg' },
      { name: 'Rajesh Dutta', designation: 'General Industrial Sales', image: '/assets/images/rajesh_dutta.jpg' },
    ],
  },
];

/* Employees shown under the division cards, alphabetical. Names come from the
   photo filenames the client supplied. Add a `designation` to show a job title
   under the name; to place someone in a division, move them to its `team`. */
const EMPLOYEES = [
  { name: 'Danial', image: '/assets/images/employee_danial.jpg' },
  { name: 'Forum Gor', image: '/assets/images/employee_forum_gor.jpg' },
  { name: 'Gaurang Bhatt', image: '/assets/images/employee_gaurang_bhatt.jpg' },
  { name: 'Hasmukh', image: '/assets/images/employee_hasmukh.jpg' },
  { name: 'Hitesh', image: '/assets/images/employee_hitesh.jpg' },
  { name: 'Jay Trivedi', image: '/assets/images/employee_jay_trivedi.jpg' },
  { name: 'Jayesh Shah', image: '/assets/images/employee_jayesh_shah.jpg' },
  { name: 'Laxmiben K', image: '/assets/images/employee_laxmiben_k.jpg' },
  { name: 'Prashant', image: '/assets/images/employee_prashant.jpg' },
  { name: 'Rajesh', image: '/assets/images/employee_rajesh.jpg' },
  { name: 'Sanjay Dhobi', image: '/assets/images/employee_sanjay_dhobi.jpg' },
  { name: 'Sonal Rajput', image: '/assets/images/employee_sonal_rajput.jpg' },
  { name: 'Thakor', image: '/assets/images/employee_thakor.jpg' },
];

const initialsOf = (name) => name.split(' ').map((n) => n[0]).join('');

function Person({ person, size = 100, head = false }) {
  return (
    <div className={`team-person${head ? ' team-person-head' : ''}`}>
      {person.image ? (
        <img src={person.image} alt={person.name} width={size} height={size} loading="lazy" decoding="async" style={{ width: size, height: size }} />
      ) : (
        <span className="team-person-initials" style={{ width: size, height: size }}>{initialsOf(person.name)}</span>
      )}
      <h3>{person.name}</h3>
      {person.designation && <p>{person.designation}</p>}
    </div>
  );
}

export default function OurTeamsPage() {
  return (
    <>
      <SEO 
        title="Our Teams" 
        description="Meet the leaders and teams of Transpower Technologies Pvt. Ltd., Vadodara: front sales, switchgear, motors, FRP products and general industrial sales."
      />

      {/* Hero Header */}
      <section className="locations-hero" style={{ padding: 'clamp(5.5rem, 13vw, 8rem) 0 clamp(2.5rem, 6vw, 4rem)', textAlign: 'center', background: '#090e18', color: '#fff' }}>
        <div className="container">
          <nav className="city-breadcrumb" aria-label="Breadcrumb" style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
            <Link to="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>Home</Link>
            <span style={{ color: '#475569' }}>/</span>
            <span style={{ color: '#f8fafc' }}>Our Teams</span>
          </nav>
          <h1 style={{ fontSize: 'clamp(1.75rem, 6vw, 2.5rem)', fontWeight: 900, letterSpacing: '-0.02em', color: '#fff', textAlign: 'center', marginLeft: 'auto', marginRight: 'auto' }}>Our Teams & Leadership</h1>
          <p className="locations-hero-lead" style={{ maxWidth: '680px', margin: '1rem auto 0', color: '#94a3b8', fontSize: '1rem', lineHeight: 1.6, textAlign: 'center' }}>
            Meet the leaders and sales teams behind our switchgear, motors and FRP products.
          </p>
        </div>
      </section>

      {/* Leadership Messages */}
      <section style={{ padding: 'clamp(2.5rem, 7vw, 5rem) 0', background: '#f8fafc' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 6vw, 4rem)' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 5vw, 2rem)', fontWeight: '800', margin: '0.5rem 0' }}>Messages from Our Leaders</h2>
          </div>

          <div className="team-leaders-grid">
            {LEADERS.map((leader) => (
              /* Same format on every card: big photo on a tinted band, name,
                 role, then the message under a large quote mark. */
              <article key={leader.name} className="leader-card">
                <div className="leader-card-band" aria-hidden="true" />
                <img
                  className="leader-card-photo"
                  src={leader.image}
                  alt={leader.name}
                  width="200"
                  height="200"
                  loading="lazy"
                  decoding="async"
                />
                <h3 className="leader-card-name">{leader.name}</h3>
                <span className="leader-card-role">{leader.role}</span>
                <blockquote className="leader-card-quote">
                  <span className="leader-card-mark" aria-hidden="true">&ldquo;</span>
                  <p>{leader.message.replace(/^["“]|["”]$/g, '')}</p>
                </blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions and employees */}
      <section style={{ padding: 'clamp(2.5rem, 7vw, 5rem) 0', background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 6vw, 4rem)' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 5vw, 2rem)', fontWeight: '800', margin: '0.5rem 0' }}>Division Heads &amp; Teams</h2>
            <p style={{ color: '#64748b', fontSize: '0.96rem' }}>Each division head and the people who work with them.</p>
          </div>

          <div className="team-divisions">
            {DIVISIONS.map((div) => (
              <article className="team-division" key={div.name}>
                <h3 className="team-division-name">{div.name}</h3>
                <Person person={div.head} head />
                {div.team.length > 0 && (
                  <div className="team-division-members">
                    {div.team.map((m) => <Person key={m.name} person={m} size={64} />)}
                  </div>
                )}
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', margin: 'clamp(2.5rem, 6vw, 4rem) 0 1.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.3rem, 4vw, 1.7rem)', fontWeight: '800', margin: 0 }}>Our Employees</h2>
          </div>

          <div className="team-employees">
            {EMPLOYEES.map((m) => <Person key={m.name} person={m} size={120} />)}
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section style={{ padding: 'clamp(2.5rem, 7vw, 5rem) 0', background: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 5vw, 2rem)', fontWeight: '800', margin: '0.5rem 0' }}>Start Your Journey With Us</h2>
          <p style={{ color: '#475569', lineHeight: '1.7', marginBottom: '2rem' }}>
            We are always looking for passionate people to join our technical operations, sales teams, and corporate divisions. Send your CV with “Job application” in the subject line.
          </p>
          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: 'clamp(1.25rem, 5vw, 2rem)', maxWidth: '100%', display: 'inline-block', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
            <div style={{ fontSize: '0.88rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '700', marginBottom: '0.5rem' }}>Send CV/Resume to</div>
            <a 
              href={`mailto:${UNIVERSAL_EMAIL}?subject=${encodeURIComponent('Job application')}`}
              style={{ fontSize: 'clamp(1.05rem, 4.5vw, 1.5rem)', fontWeight: '900', color: 'var(--accent-orange)', textDecoration: 'none', overflowWrap: 'break-word' }}
            >
              {UNIVERSAL_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
