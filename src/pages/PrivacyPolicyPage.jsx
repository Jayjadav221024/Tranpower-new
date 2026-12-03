import SEO from '../components/common/SEO';
import '../styles/privacy.css';

/* The wording is the owner's own, supplied in full on 3 December 2026. Change
   the date below whenever the text changes. */
export default function PrivacyPolicyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy - Transpower Technologies Pvt. Ltd."
        description="How Transpower Technologies Pvt. Ltd. collects, uses and protects personal information, and how to access, correct or delete yours."
      />

      <section style={{ padding: '8rem 1.5rem 4rem', background: '#090e18', color: '#fff', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900 }}>Privacy Policy</h1>
          <p style={{ color: '#94a3b8', marginTop: '0.5rem' }}>Last updated: 3 December 2026</p>
        </div>
      </section>

      <section className="privacy-section">
        <div className="privacy-body">
          <p>
            This Privacy Policy explains how Transpower Technologies Pvt. Ltd. (“we”, “us”, “our”) collects, uses and protects personal information when you visit <a href="https://www.transpower.net.in">www.transpower.net.in</a> or send us an enquiry. We follow the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023 of India.
          </p>

          <h2>1. Information we collect</h2>
          <p>
            <strong>Information you give us.</strong> When you fill in a quote, enquiry or contact form, we collect the details you enter, such as:
          </p>
          <ul>
            <li>Your name and company name</li>
            <li>Mobile number and email address</li>
            <li>City or location</li>
            <li>The products, ratings, quantities and other requirement details you share</li>
            <li>How you prefer to be contacted (phone, WhatsApp or email)</li>
          </ul>
          <p>
            <strong>Information collected automatically.</strong> Like most websites, our server and analytics tools record technical data such as your IP address, browser and device type, pages visited, the time of your visit and the website or advertisement that brought you here.
          </p>

          <h2>2. How we use your information</h2>
          <ul>
            <li>To reply to your enquiry and send quotations, product information and technical details</li>
            <li>To contact you by phone, WhatsApp or email about your requirement</li>
            <li>To process orders, deliveries, invoices and after-sales service</li>
            <li>To measure how our website and advertisements perform and to improve them</li>
            <li>To protect the website from spam, fraud and misuse</li>
            <li>To meet legal, tax and regulatory obligations</li>
          </ul>
          <p>We do not sell, rent or trade your personal information.</p>

          <h2>3. Cookies and advertising</h2>
          <p>
            Our website uses cookies and similar technologies. Some are needed for the site to work (for example, remembering that you have already seen or closed our enquiry pop-up). Others help us understand website traffic and the results of our advertising.
          </p>
          <p>
            We use Google services such as Google Ads and Google Analytics. Google may use cookies to measure clicks and enquiries from our ads and to show relevant ads. You can learn how Google uses data at <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">policies.google.com/technologies/partner-sites</a>, and manage ad personalisation at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">adssettings.google.com</a>. You can also block or delete cookies in your browser settings; some parts of the site may then not work as intended.
          </p>

          <h2>4. Sharing your information</h2>
          <p>We share personal information only when needed:</p>
          <ul>
            <li>Within our group of companies and with authorised manufacturers or distributors, only to answer your enquiry or fulfil your order</li>
            <li>With service providers who help us run the website, email and hosting, under confidentiality obligations</li>
            <li>With transport and logistics partners to deliver your order</li>
            <li>With government or law-enforcement authorities when required by law</li>
          </ul>

          <h2>5. Data security and retention</h2>
          <p>
            We use reasonable technical and organisational measures to protect your information, including secure (HTTPS) connections and spam protection on our forms. No method of transmission over the internet is completely secure, but we work to protect your data. We keep enquiry details only as long as needed for the purposes above, or as required by law (for example, tax and accounting records).
          </p>

          <h2>6. Your rights</h2>
          <p>
            You can ask us to access, correct or delete your personal information, or withdraw your consent to being contacted, by writing to the email address below. We will respond within a reasonable time as required by law.
          </p>

          <h2>7. Third-party websites</h2>
          <p>
            Our website may link to other websites, such as manufacturers’ sites or social media pages. We are not responsible for their privacy practices; please read their policies.
          </p>

          <h2>8. Children</h2>
          <p>
            Our website is meant for businesses and adults. We do not knowingly collect personal information from children under 18.
          </p>

          <h2>9. Changes to this policy</h2>
          <p>
            We may update this policy from time to time. The latest version will always be available on this page with the “Last updated” date.
          </p>

          <h2>10. Contact us</h2>
          <p>
            If you have any questions about this Privacy Policy or your personal information, contact us:
          </p>
          <address>
            <strong>Transpower Technologies Pvt. Ltd.</strong><br />
            346 GIDC, Makarpura, Vadodara – 390010, Gujarat, India<br />
            Email: <a href="mailto:baroda@transpower.net.in">baroda@transpower.net.in</a><br />
            Phone: <a href="tel:+919825507517">+91 98255 07517</a>
          </address>
        </div>
      </section>
    </>
  );
}
