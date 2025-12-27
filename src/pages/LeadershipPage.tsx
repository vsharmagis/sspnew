import { Container, Row, Col, Card } from 'react-bootstrap';
import { BsLinkedin, BsEnvelope, BsPhone } from 'react-icons/bs';
import MetaTag from '../components/MetaTag';
import './LeadershipPage.css';

const LeadershipPage = () => {
  const leaders = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      position: 'Founder & Managing Director',
      experience: '20+ Years',
      bio: 'Visionary leader with two decades of experience in industrial packaging. Rajesh founded SAI Super Pack with a mission to revolutionize eco-friendly packaging solutions. His strategic leadership has grown the company to serve 500+ clients across India.',
      specialization: 'Business Strategy, Product Innovation',
      linkedin: 'https://www.linkedin.com/company/sai-super-pack/',
      email: 'rajesh@saisuperpack.in',
      phone: '+91 98107 26463',
    },
    {
      id: 2,
      name: 'Priya Sharma',
      position: 'Operations Director',
      experience: '15+ Years',
      bio: 'Expert in supply chain management and operational excellence. Priya oversees manufacturing, quality control, and logistics. Her commitment to efficiency has resulted in 99%+ on-time delivery rate.',
      specialization: 'Operations, Quality Management, Supply Chain',
      linkedin: 'https://www.linkedin.com/company/sai-super-pack/',
      email: 'operations@saisuperpack.in',
      phone: '+91 98107 26463',
    },
    {
      id: 3,
      name: 'Amit Patel',
      position: 'Technical Director',
      experience: '18+ Years',
      bio: 'Engineering leader responsible for product development and manufacturing innovation. Amit drives technological advancement and maintains highest quality standards across all product lines.',
      specialization: 'Product Design, Manufacturing Technology, R&D',
      linkedin: 'https://www.linkedin.com/company/sai-super-pack/',
      email: 'tech@saisuperpack.in',
      phone: '+91 98107 26463',
    },
    {
      id: 4,
      name: 'Neha Singh',
      position: 'Sales & Marketing Head',
      experience: '12+ Years',
      bio: 'Strategic marketer and sales leader. Neha has built strong relationships with major clients including automotive and electronics manufacturers. She spearheads market expansion initiatives.',
      specialization: 'Sales Strategy, Marketing, Client Relations',
      linkedin: 'https://www.linkedin.com/company/sai-super-pack/',
      email: 'sales@saisuperpack.in',
      phone: '+91 98107 26463',
    },
  ];

  return (
    <div className="leadership-page">
      <MetaTag
        title="Leadership Team - SAI Super Pack | Expert Management, Industry Leaders"
        description="Meet SAI Super Pack's leadership team. Experienced directors with 50+ years combined expertise in packaging innovation, operations, and business growth."
        keywords="leadership team, management team, SAI Super Pack, experienced leaders, packaging experts, company management"
        ogImage="/images/hero/leadership-team.jpg"
        canonical="https://saisuperpack.in/leadership"
      />
      
      {/* Hero Section */}
      <section className="leadership-hero">
        <Container>
          <Row className="align-items-center justify-content-center text-center py-5">
            <Col lg={8}>
              <h1 className="display-4 fw-bold mb-3">Leadership Team</h1>
              <p className="lead text-muted">
                Meet the experienced leaders driving innovation and excellence at SAI Super Pack
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Leadership Team Section */}
      <section className="leadership-team py-5">
        <Container>
          <Row className="g-4">
            {leaders.map((leader) => (
              <Col lg={6} key={leader.id} className="mb-4">
                <Card className="leadership-card h-100">
                  <Card.Body>
                    <div className="leader-header mb-3">
                      <h3 className="leader-name">{leader.name}</h3>
                      <p className="leader-position">{leader.position}</p>
                      <span className="experience-badge">{leader.experience}</span>
                    </div>

                    <p className="leader-bio">{leader.bio}</p>

                    <div className="specialization mb-3">
                      <strong>Specialization:</strong>
                      <p className="text-muted">{leader.specialization}</p>
                    </div>

                    <div className="leader-contact">
                      <a
                        href={`tel:${leader.phone.replace(/\s/g, '')}`}
                        className="contact-link"
                        title={`Call ${leader.name}`}
                      >
                        <BsPhone className="me-2" />
                        {leader.phone}
                      </a>
                      <a
                        href={`mailto:${leader.email}`}
                        className="contact-link"
                        title={`Email ${leader.name}`}
                      >
                        <BsEnvelope className="me-2" />
                        {leader.email}
                      </a>
                      <a
                        href={leader.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-link"
                        title={`LinkedIn Profile`}
                      >
                        <BsLinkedin className="me-2" />
                        LinkedIn Profile
                      </a>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Core Values Section */}
      <section className="leadership-values py-5 bg-light">
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="display-5 fw-bold mb-3">Our Leadership Values</h2>
              <p className="lead text-muted">
                Principles that guide our decision-making and company culture
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            <Col md={6} lg={3}>
              <div className="value-card text-center">
                <div className="value-icon">🎯</div>
                <h4>Vision-Driven</h4>
                <p className="text-muted">
                  Strategic thinking focused on long-term growth and sustainable value creation
                </p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div className="value-card text-center">
                <div className="value-icon">👥</div>
                <h4>People First</h4>
                <p className="text-muted">
                  Investing in team development and creating a collaborative work environment
                </p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div className="value-card text-center">
                <div className="value-icon">💡</div>
                <h4>Innovation Focused</h4>
                <p className="text-muted">
                  Constantly improving products and processes through research and development
                </p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div className="value-card text-center">
                <div className="value-icon">🤝</div>
                <h4>Client Centric</h4>
                <p className="text-muted">
                  Building lasting relationships and delivering exceptional customer value
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact CTA */}
      <section className="leadership-cta py-5">
        <Container>
          <Row className="align-items-center justify-content-center text-center">
            <Col lg={8}>
              <h2 className="fw-bold mb-4">Connect With Our Team</h2>
              <p className="lead text-muted mb-4">
                Have questions or want to discuss partnership opportunities? Reach out to our leadership team.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <a
                  href="https://wa.me/919810726463?text=Hello%20SAI%20Super%20Pack!%20I%20would%20like%20to%20connect%20with%20the%20leadership%20team."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success btn-lg"
                >
                  WhatsApp Us
                </a>
                <a href="tel:+919810726463" className="btn btn-primary btn-lg">
                  Call Now
                </a>
                <a href="mailto:contact@saisuperpack.in" className="btn btn-outline-primary btn-lg">
                  Send Email
                </a>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default LeadershipPage;
