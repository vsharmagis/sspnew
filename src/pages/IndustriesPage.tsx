import { Container, Row, Col, Card, Tab, Nav } from 'react-bootstrap';
import {
  BsGear,
  BsCart,
  BsBuildings,
  BsBox,
  BsShop,
  BsTruck,
  BsCheckCircle,
} from 'react-icons/bs';
import MetaTag from '../components/MetaTag';
import './IndustriesPage.css';

const IndustriesPage = () => {
  const industries = [
    {
      id: 1,
      name: 'Automotive',
      icon: <BsCart />,
      description: 'Tier-1 & Tier-2 Suppliers',
      shortDesc: 'Precision packaging for automotive components',
      details: [
        'Component packaging for engines and transmissions',
        'Protective packaging for electronic modules',
        'Custom-fitted trays for precision parts',
        'Sustainable packaging solutions for tier suppliers',
      ],
      clients: ['Suzuki', 'Honda', 'Hyundai', 'Other Tier-1 Vendors'],
      color: '#0056b3',
    },
    {
      id: 2,
      name: 'Electronics & Mobile',
      icon: <BsBuildings />,
      description: 'Consumer Electronics Manufacturing',
      shortDesc: 'Reliable packaging for electronics',
      details: [
        'Mobile phone component packaging',
        'Smart device protective cases',
        'Anti-static packaging solutions',
        'Temperature-controlled packaging materials',
      ],
      clients: ['Samsung', 'Vivo', 'Oppo', 'Other Electronics Manufacturers'],
      color: '#28a745',
    },
    {
      id: 3,
      name: 'FMCG & Food',
      icon: <BsBox />,
      description: 'Consumer Goods & Beverages',
      shortDesc: 'Food-grade and protective packaging',
      details: [
        'Food container packaging (eco-friendly)',
        'Beverage packaging solutions',
        'Hygiene-focused disposable packaging',
        'Branded custom packaging for retail',
      ],
      clients: [
        'Food Processing Companies',
        'Beverage Manufacturers',
        'Retail Chains',
        'Quick Service Restaurants',
      ],
      color: '#fd7e14',
    },
    {
      id: 4,
      name: 'Industrial & Manufacturing',
      icon: <BsGear />,
      description: 'Heavy Manufacturing & Engineering',
      shortDesc: 'Durable industrial packaging',
      details: [
        'Heavy component packaging',
        'Machinery spare parts protection',
        'Industrial bulk packaging',
        'Custom engineering solutions',
      ],
      clients: ['Manufacturing Plants', 'Engineering Firms', 'Industrial Suppliers'],
      color: '#6f42c1',
    },
    {
      id: 5,
      name: 'Logistics & E-commerce',
      icon: <BsShop />,
      description: 'Supply Chain & Fulfillment',
      shortDesc: 'Protective shipping and storage',
      details: [
        'Corrugated box packaging',
        'Shipping protection solutions',
        'Warehouse-optimized packaging',
        'Eco-friendly shipping boxes',
      ],
      clients: ['E-commerce Platforms', 'Logistics Companies', 'Distribution Centers'],
      color: '#17a2b8',
    },
    {
      id: 6,
      name: 'Pharmaceuticals & Healthcare',
      icon: <BsTruck />,
      description: 'Medical & Pharmaceutical',
      shortDesc: 'Compliance-focused packaging',
      details: [
        'Medicine packaging solutions',
        'Medical device protection',
        'Temperature-sensitive packaging',
        'Regulated industry compliance',
      ],
      clients: ['Pharma Companies', 'Healthcare Suppliers', 'Medical Device Manufacturers'],
      color: '#e83e8c',
    },
  ];

  const capabilities = [
    {
      title: 'Custom Design',
      description: 'Tailored packaging solutions for specific industry requirements',
    },
    {
      title: 'Bulk Production',
      description: 'High-volume manufacturing with consistent quality',
    },
    {
      title: 'Quality Assurance',
      description: 'International standards compliance (ISO, FDA, etc.)',
    },
    {
      title: 'Fast Delivery',
      description: '99%+ on-time delivery rate with reliable logistics',
    },
    {
      title: 'Cost Effective',
      description: 'Competitive pricing without compromising quality',
    },
    {
      title: 'Eco-Friendly',
      description: 'Sustainable and recyclable packaging materials',
    },
  ];

  return (
    <div className="industries-page">
      <MetaTag
        title="Industries We Serve - SAI Super Pack | Food, Electronics, Pharma, Automotive"
        description="SAI Super Pack serves diverse industries: Food & FMCG, Electronics, Pharma, Automotive, Logistics, E-commerce. Custom packaging solutions for every sector."
        keywords="industry packaging, food packaging, electronics packaging, pharma packaging, automotive packaging, custom packaging solutions"
        ogImage="/images/products/industry-showcase.jpg"
        canonical="https://saisuperpack.in/industries"
      />
      
      {/* Hero Section */}
      <section className="industries-hero">
        <Container>
          <Row className="align-items-center justify-content-center text-center py-5">
            <Col lg={8}>
              <h1 className="display-4 fw-bold mb-3">Industries We Serve</h1>
              <p className="lead text-muted">
                Comprehensive packaging solutions tailored for diverse industrial sectors
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Industries Grid */}
      <section className="industries-grid py-5">
        <Container>
          <Tab.Container defaultActiveKey="0" id="industries-tabs">
            {/* Tab Navigation */}
            <Row className="mb-5">
              <Col>
                <Nav variant="pills" className="industries-nav justify-content-center flex-wrap gap-2">
                  {industries.map((industry, index) => (
                    <Nav.Item key={industry.id}>
                      <Nav.Link eventKey={String(index)} className="industry-tab">
                        {industry.icon}
                        <span className="ms-2">{industry.name}</span>
                      </Nav.Link>
                    </Nav.Item>
                  ))}
                </Nav>
              </Col>
            </Row>

            {/* Tab Content */}
            <Tab.Content>
              {industries.map((industry, index) => (
                <Tab.Pane eventKey={String(index)} key={industry.id}>
                  <Row className="g-4 align-items-center">
                    <Col lg={6}>
                      <div className="industry-content">
                        <div className="industry-icon-large" style={{ color: industry.color }}>
                          {industry.icon}
                        </div>
                        <h2 className="fw-bold mb-2">{industry.name}</h2>
                        <p className="industry-subtitle text-muted">{industry.description}</p>

                        <div className="industry-details mt-4">
                          <h5 className="fw-bold mb-3">Our Services:</h5>
                          <ul className="service-list">
                            {industry.details.map((detail, idx) => (
                              <li key={idx}>
                                <BsCheckCircle className="me-2" style={{ color: industry.color }} />
                                {detail}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </Col>

                    <Col lg={6}>
                      <Card className="industry-card" style={{ borderTopColor: industry.color }}>
                        <Card.Body>
                          <h5 className="fw-bold mb-3">Key Clients & Sectors:</h5>
                          <div className="client-tags">
                            {industry.clients.map((client, idx) => (
                              <span key={idx} className="client-tag" style={{ borderColor: industry.color }}>
                                {client}
                              </span>
                            ))}
                          </div>

                          <div className="industry-stats mt-5">
                            <Row className="g-3">
                              <Col xs={6}>
                                <div className="stat-box">
                                  <div className="stat-number">500+</div>
                                  <div className="stat-label">Active Clients</div>
                                </div>
                              </Col>
                              <Col xs={6}>
                                <div className="stat-box">
                                  <div className="stat-number">20+</div>
                                  <div className="stat-label">Years Experience</div>
                                </div>
                              </Col>
                              <Col xs={6}>
                                <div className="stat-box">
                                  <div className="stat-number">99%+</div>
                                  <div className="stat-label">On-time Delivery</div>
                                </div>
                              </Col>
                              <Col xs={6}>
                                <div className="stat-box">
                                  <div className="stat-number">ISO</div>
                                  <div className="stat-label">Certified</div>
                                </div>
                              </Col>
                            </Row>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  </Row>
                </Tab.Pane>
              ))}
            </Tab.Content>
          </Tab.Container>
        </Container>
      </section>

      {/* Capabilities Section */}
      <section className="capabilities-section py-5 bg-light">
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="display-5 fw-bold mb-3">Why Industries Choose Us</h2>
              <p className="lead text-muted">
                Comprehensive capabilities meeting diverse industrial requirements
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {capabilities.map((capability, idx) => (
              <Col md={6} lg={4} key={idx}>
                <Card className="capability-card">
                  <Card.Body className="text-center">
                    <div className="capability-icon">✓</div>
                    <h5 className="fw-bold mt-3 mb-2">{capability.title}</h5>
                    <p className="text-muted">{capability.description}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Industry Solutions Process */}
      <section className="solutions-process py-5">
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="display-5 fw-bold mb-3">Our Solution Process</h2>
            </Col>
          </Row>

          <Row className="g-4">
            <Col md={6} lg={3} className="text-center">
              <div className="process-step">
                <div className="step-number">1</div>
                <h5 className="fw-bold mt-3">Industry Analysis</h5>
                <p className="text-muted">Understand your industry's unique packaging requirements</p>
              </div>
            </Col>
            <Col md={6} lg={3} className="text-center">
              <div className="process-step">
                <div className="step-number">2</div>
                <h5 className="fw-bold mt-3">Custom Design</h5>
                <p className="text-muted">Develop tailored solutions meeting your specifications</p>
              </div>
            </Col>
            <Col md={6} lg={3} className="text-center">
              <div className="process-step">
                <div className="step-number">3</div>
                <h5 className="fw-bold mt-3">Prototype & Testing</h5>
                <p className="text-muted">Create samples and validate quality standards</p>
              </div>
            </Col>
            <Col md={6} lg={3} className="text-center">
              <div className="process-step">
                <div className="step-number">4</div>
                <h5 className="fw-bold mt-3">Production & Delivery</h5>
                <p className="text-muted">Scale to full production with reliable delivery</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="industries-cta py-5" style={{ background: 'linear-gradient(135deg, #0056b3 0%, #003d82 100%)' }}>
        <Container>
          <Row className="align-items-center justify-content-center text-center text-white">
            <Col lg={8}>
              <h2 className="fw-bold mb-3">Ready to Find Your Perfect Packaging Solution?</h2>
              <p className="lead mb-4">
                Contact us today for a free consultation on your industry-specific needs
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <a
                  href="https://wa.me/919810726463?text=Hello%20SAI%20Super%20Pack!%20I%20am%20interested%20in%20industrial%20packaging%20solutions%20for%20my%20industry."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success btn-lg"
                >
                  WhatsApp Consultation
                </a>
                <a href="/contact" className="btn btn-light btn-lg">
                  Request Quote
                </a>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default IndustriesPage;
