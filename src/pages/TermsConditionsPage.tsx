import { Container, Row, Col } from 'react-bootstrap';
import MetaTag from '../components/MetaTag';
import './TermsConditionsPage.css';

const TermsConditionsPage = () => {
  return (
    <div className="terms-conditions-page">
      <MetaTag
        title="Terms & Conditions - SAI Super Pack | Website Terms, User Agreement"
        description="SAI Super Pack Terms & Conditions. Read our website terms, usage rights, user agreement, and legal disclaimer."
        keywords="terms and conditions, terms of service, user agreement, website terms, legal agreement, SAI Super Pack"
        ogImage="/images/logo.png"
        canonical="https://saisuperpack.in/terms-conditions"
      />
      
      <Container className="py-5">
        {/* Header */}
        <Row className="mb-5">
          <Col>
            <h1 className="display-4 fw-bold mb-3">Terms & Conditions</h1>
            <p className="lead text-muted">Last Updated: January 2025</p>
          </Col>
        </Row>

        {/* Introduction */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
              <p>
                SAI Super Pack reserves the right to update and change these Terms & Conditions from time to time without notice. Your continued use of the website following the posting of revised Terms & Conditions means that you accept and agree to the changes.
              </p>
            </section>
          </Col>
        </Row>

        {/* Use License */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>2. Use License</h2>
              <p>
                Permission is granted to temporarily download one copy of the materials (information or software) from SAI Super Pack website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul>
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to decompile or reverse engineer any software contained on the website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transferring the materials to another person or "mirror" the materials on any other server</li>
                <li>Use automated scripts or bots to harvest or scrape the website</li>
              </ul>
            </section>
          </Col>
        </Row>

        {/* Disclaimer */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>3. Disclaimer</h2>
              <p>
                The materials on SAI Super Pack website are provided "as is". SAI Super Pack makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
              <p>
                Further, SAI Super Pack does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its Internet web site or otherwise relating to such materials or on any sites linked to this site.
              </p>
            </section>
          </Col>
        </Row>

        {/* Limitations */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>4. Limitations of Liability</h2>
              <p>
                In no event shall SAI Super Pack or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on SAI Super Pack website, even if SAI Super Pack or an authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
              <p>
                Because some jurisdictions do not allow limitations on implied warranties, or limitations of liability for consequential or incidental damages, these limitations may not apply to you.
              </p>
            </section>
          </Col>
        </Row>

        {/* Accuracy of Materials */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>5. Accuracy of Materials</h2>
              <p>
                The materials appearing on SAI Super Pack website could include technical, typographical, or photographic errors. SAI Super Pack does not warrant that any of the materials on our website are accurate, complete, or current. SAI Super Pack may make changes to the materials contained on our website at any time without notice.
              </p>
            </section>
          </Col>
        </Row>

        {/* Product Information */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>6. Product Information & Specifications</h2>
              <p>
                All product descriptions, images, specifications, and pricing information on this website are based on our knowledge and understanding at the time of publication. We strive to provide accurate and up-to-date information; however, we do not guarantee the completeness or accuracy of this information.
              </p>
              <p>
                Product specifications may be subject to change without notice. For the most current product information and pricing, please contact us directly or visit our office. We reserve the right to discontinue any product at any time.
              </p>
            </section>
          </Col>
        </Row>

        {/* Quotes & Orders */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>7. Quotes and Purchase Orders</h2>
              <p>
                All quotations provided by SAI Super Pack are valid for 30 days from the date of issue unless otherwise stated. Quotations are subject to acceptance and confirmation by both parties.
              </p>
              <p>
                Orders for our products are subject to acceptance and confirmation by SAI Super Pack. We reserve the right to reject any order if:
              </p>
              <ul>
                <li>The order contains inaccurate or incomplete information</li>
                <li>We are unable to meet the delivery timeline</li>
                <li>Payment terms cannot be agreed upon</li>
                <li>The order violates any terms of this agreement</li>
              </ul>
            </section>
          </Col>
        </Row>

        {/* Payment & Delivery */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>8. Payment Terms & Delivery</h2>
              
              <h4 className="mt-4">Payment</h4>
              <p>
                Payment terms shall be as agreed upon in the quotation and purchase order. We accept various payment methods as discussed during the quote process. Invoices must be paid by the due date specified.
              </p>

              <h4 className="mt-4">Delivery</h4>
              <p>
                Delivery dates are estimated based on normal business conditions and are not guaranteed. Delays in delivery do not constitute grounds for order cancellation unless otherwise agreed in writing. Risk of loss passes to the buyer upon delivery to the carrier.
              </p>
            </section>
          </Col>
        </Row>

        {/* Quality Assurance */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>9. Quality Assurance & Warranties</h2>
              <p>
                SAI Super Pack is committed to providing high-quality products that meet international standards. Our products undergo rigorous quality control during manufacturing.
              </p>
              <p>
                <strong>Product Warranty:</strong> Products are warranted to be free from manufacturing defects under normal use for a period of 12 months from the date of delivery. This warranty does not cover damage due to misuse, negligence, or improper handling.
              </p>
              <p>
                Claims for defective products must be reported within 30 days of receipt of the shipment with photographic evidence.
              </p>
            </section>
          </Col>
        </Row>

        {/* Intellectual Property */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>10. Intellectual Property Rights</h2>
              <p>
                All content on this website, including text, graphics, logos, images, and software, is the property of SAI Super Pack or its content suppliers and is protected by international copyright laws.
              </p>
              <p>
                You may not reproduce, distribute, transmit, or create derivative works based on this content without our prior written permission.
              </p>
            </section>
          </Col>
        </Row>

        {/* Limitation of Use */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>11. Prohibited Conduct</h2>
              <p>
                While using our website, you agree not to:
              </p>
              <ul>
                <li>Engage in any form of harassment or threatening behavior</li>
                <li>Post or transmit abusive, obscene, or offensive content</li>
                <li>Attempt unauthorized access to our systems or networks</li>
                <li>Transmit any viruses, malware, or malicious code</li>
                <li>Engage in any unlawful or fraudulent activity</li>
                <li>Violate any applicable laws or regulations</li>
              </ul>
            </section>
          </Col>
        </Row>

        {/* Termination */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>12. Termination of Service</h2>
              <p>
                SAI Super Pack reserves the right to terminate access to our website and services at any time for any reason, including if we believe you have violated these Terms & Conditions or any applicable laws.
              </p>
            </section>
          </Col>
        </Row>

        {/* Governing Law */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>13. Governing Law</h2>
              <p>
                These Terms & Conditions and your use of the website are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts located in Greater Noida, Uttar Pradesh.
              </p>
            </section>
          </Col>
        </Row>

        {/* Contact for Disputes */}
        <Row className="mb-5">
          <Col lg={10}>
            <section className="terms-section">
              <h2>14. Contact Us</h2>
              <p>
                If you have any questions about these Terms & Conditions, please contact us:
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

export default TermsConditionsPage;
