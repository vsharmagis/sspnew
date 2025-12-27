import { Container, Row, Col } from 'react-bootstrap';
import MetaTag from '../components/MetaTag';
import './PrivacyPolicyPage.css';

const PrivacyPolicyPage = () => {
  return (
    <div className="privacy-policy-page">
      <MetaTag
        title="Privacy Policy - SAI Super Pack | Data Protection, User Privacy"
        description="SAI Super Pack Privacy Policy. Learn how we protect your personal information, data usage practices, and your privacy rights."
        keywords="privacy policy, data protection, personal information, privacy rights, GDPR, user privacy"
        ogImage="/images/logo.png"
        canonical="https://saisuperpack.in/privacy-policy"
      />
      
      <Container className="py-5">
        {/* Header */}
        <Row className="mb-5">
          <Col>
            <h1 className="display-4 fw-bold mb-3">Privacy Policy</h1>
            <p className="lead text-muted">Last Updated: January 2025</p>
          </Col>
        </Row>

        {/* Introduction */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="privacy-section">
              <h2>1. Introduction</h2>
              <p>
                SAI Super Pack ("Company", "we", "us", or "our") operates the website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our website and the choices you have associated with that data.
              </p>
              <p>
                We are committed to protecting your privacy and ensuring you have a positive experience on our website. This Privacy Policy explains our information practices, what data we collect, how we use it, and your rights regarding your personal information.
              </p>
            </section>
          </Col>
        </Row>

        {/* Data Collection */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="privacy-section">
              <h2>2. Information We Collect</h2>
              
              <h4 className="mt-4">Personal Information</h4>
              <p>When you contact us or submit forms on our website, we may collect:</p>
              <ul>
                <li>Name and contact information (email, phone number)</li>
                <li>Company name and business details</li>
                <li>Messages and inquiries you send to us</li>
                <li>Product preferences and requirements</li>
              </ul>

              <h4 className="mt-4">Automatic Information</h4>
              <p>When you visit our website, we automatically collect certain information:</p>
              <ul>
                <li>Browser type and version</li>
                <li>Operating system</li>
                <li>IP address</li>
                <li>Referring website</li>
                <li>Pages visited and time spent on each page</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>

              <h4 className="mt-4">Cookies</h4>
              <p>
                We use cookies to enhance your browsing experience. Cookies are small files stored on your device that help us remember your preferences and understand how you use our website. You can control cookie settings in your browser preferences.
              </p>
            </section>
          </Col>
        </Row>

        {/* Data Usage */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="privacy-section">
              <h2>3. How We Use Your Information</h2>
              <p>We use the collected information for the following purposes:</p>
              <ul>
                <li>To respond to your inquiries and provide customer support</li>
                <li>To send you promotional materials and updates (with your consent)</li>
                <li>To improve our website functionality and user experience</li>
                <li>To analyze website usage and trends</li>
                <li>To comply with legal obligations and regulations</li>
                <li>To prevent fraudulent activities and ensure security</li>
                <li>To maintain and troubleshoot our website</li>
              </ul>
            </section>
          </Col>
        </Row>

        {/* Data Protection */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="privacy-section">
              <h2>4. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. These measures include:
              </p>
              <ul>
                <li>Secure socket layer (SSL) encryption for data transmission</li>
                <li>Limited access to personal information to authorized personnel only</li>
                <li>Regular security audits and updates</li>
                <li>Secure storage of sensitive information</li>
              </ul>
              <p>
                While we strive to protect your information, no internet transmission is completely secure. We cannot guarantee absolute security of any information transmitted online.
              </p>
            </section>
          </Col>
        </Row>

        {/* Data Sharing */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="privacy-section">
              <h2>5. Data Sharing and Disclosure</h2>
              <p>
                We do not sell, rent, or lease your personal information to third parties. We may share your information only in the following circumstances:
              </p>
              <ul>
                <li><strong>Service Providers:</strong> With trusted partners who assist us in operating our website and serving you</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our legal rights</li>
                <li><strong>Business Transfers:</strong> In case of merger, acquisition, or sale of assets</li>
                <li><strong>With Your Consent:</strong> When you explicitly authorize us to share your information</li>
              </ul>
            </section>
          </Col>
        </Row>

        {/* User Rights */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="privacy-section">
              <h2>6. Your Rights</h2>
              <p>You have the following rights regarding your personal information:</p>
              <ul>
                <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
                <li><strong>Correction:</strong> Request correction of inaccurate data</li>
                <li><strong>Deletion:</strong> Request deletion of your personal data</li>
                <li><strong>Opt-out:</strong> Unsubscribe from promotional communications at any time</li>
                <li><strong>Data Portability:</strong> Request your data in a structured, commonly used format</li>
              </ul>
              <p>
                To exercise these rights, please contact us at <a href="mailto:contact@saisuperpack.in">contact@saisuperpack.in</a>.
              </p>
            </section>
          </Col>
        </Row>

        {/* Third-Party Links */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="privacy-section">
              <h2>7. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of external websites. We encourage you to review the privacy policies of any third-party sites before providing your information.
              </p>
            </section>
          </Col>
        </Row>

        {/* Children's Privacy */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="privacy-section">
              <h2>8. Children's Privacy</h2>
              <p>
                Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that a child under 13 has provided us with personal information, we will take steps to delete such information and terminate the child's account.
              </p>
            </section>
          </Col>
        </Row>

        {/* Policy Changes */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="privacy-section">
              <h2>9. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any significant changes by updating the "Last Updated" date at the top of this page. Your continued use of the website constitutes your acceptance of the updated Privacy Policy.
              </p>
            </section>
          </Col>
        </Row>

        {/* Contact Us */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="privacy-section">
              <h2>10. Contact Us</h2>
              <p>
                If you have questions, concerns, or requests regarding this Privacy Policy or our privacy practices, please contact us:
              </p>
              <div className="contact-info mt-4">
                <p>
                  <strong>SAI Super Pack</strong><br />
                  J-30, Site-C, Surajpur Industrial Area<br />
                  Greater Noida, Uttar Pradesh 201306, India<br />
                  <strong>Phone:</strong> <a href="tel:+919810726463">+91 9810726463</a><br />
                  <strong>Email:</strong> <a href="mailto:contact@saisuperpack.in">contact@saisuperpack.in</a>
                </p>
              </div>
            </section>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default PrivacyPolicyPage;
