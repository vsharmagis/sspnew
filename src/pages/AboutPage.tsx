import { useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { BsCheckCircleFill, BsLightningFill, BsShieldCheck, BsRocket } from 'react-icons/bs';
import { AiOutlineTeam } from 'react-icons/ai';
import MetaTag from '../components/MetaTag';

const AboutPage = () => {
  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const values = [
    {
      icon: <BsCheckCircleFill />,
      title: 'Sustainability',
      description: '100% recyclable and eco-friendly products that reduce environmental impact',
    },
    {
      icon: <BsLightningFill />,
      title: 'Efficiency',
      description: 'Fast production and pan-India delivery with advanced logistics',
    },
    {
      icon: <BsShieldCheck />,
      title: 'Quality',
      description: 'Engineering-grade materials with rigorous quality checks',
    },
    {
      icon: <AiOutlineTeam />,
      title: 'Partnership',
      description: 'Client-first approach with personalized solutions for every need',
    },
  ];

  const milestones = [
    {
      number: '10+',
      label: 'Years of Excellence',
    },
    {
      number: '500+',
      label: 'Satisfied Clients',
    },
    {
      number: '50k+',
      label: 'Orders Delivered',
    },
    {
      number: '2 Acres',
      label: 'Modern Facility',
    },
  ];

  return (
    <>
      <MetaTag
        title="About SAI Super Pack | 10+ Years Premium Packaging Innovation"
        description="Learn about SAI Super Pack - leading industrial packaging manufacturer. 500+ satisfied clients, ISO 9001:2015 certified, eco-friendly solutions since 2014."
        keywords="about SAI Super Pack, packaging company, industrial packaging manufacturer, eco-friendly packaging, certified packaging solutions"
        ogImage="/images/hero/company-image.jpg"
        canonical="https://saisuperpack.in/about"
      />
      
      {/* Hero Section */}
      <section className="modern-hero about-hero">
        <div className="hero-gradient"></div>
        <div className="hero-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
        
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="hero-content">
              <div className="hero-badge">About Us</div>
              <h1 className="hero-title">
                Sustainable Packaging <span className="gradient-text">Solutions</span>
              </h1>
              <p className="hero-subtitle">
                We provide sustainable, reliable, and fully customizable industrial packaging solutions 
                designed for protection, reusability, and easy recycling — helping businesses reduce waste 
                while keeping goods safe in transit and storage.
              </p>
            </Col>
            <Col lg={6} className="hero-image">
              <div className="modern-image-card">
                <div className="image-wrapper">
                  <img 
                    src="/images/products/home/carousel-4.jpg" 
                    alt="Packaging Solutions"
                  />
                  <div className="image-overlay">
                    <div className="overlay-content">
                      <h4>Eco-Friendly Solutions</h4>
                      <p>100% Recyclable & Sustainable</p>
                    </div>
                  </div>
                </div>
                <div className="card-badge badge-1">Premium Quality</div>
                <div className="card-badge badge-2">10+ Years</div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* What We Do Section */}
      <section className="modern-features py-5">
        <Container>
          <h2 className="section-title">What We Do</h2>
          <p className="section-subtitle">
            Comprehensive packaging solutions across multiple product categories
          </p>
          
          <Row className="g-4 mt-2">
            <Col md={6} lg={3}>
              <div className="feature-card-modern">
                <div className="feature-icon-modern">📦</div>
                <h4>Paper & Boards</h4>
                <p>Design and supply of protective paper angles, edge protectors and angle boards for secure transit</p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div className="feature-card-modern">
                <div className="feature-icon-modern">♻️</div>
                <h4>Reusable PP Bins</h4>
                <p>Eco-friendly polypropylene bins and boxes for industrial use with superior durability</p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div className="feature-card-modern">
                <div className="feature-icon-modern">🛡️</div>
                <h4>Foam Fitments</h4>
                <p>Custom foam cushioning and fitments designed to protect fragile components</p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div className="feature-card-modern">
                <div className="feature-icon-modern">🚚</div>
                <h4>Fast Delivery</h4>
                <p>Pan-India delivery with customer-focused support and reliable logistics</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Our Values Section */}
      <section className="py-5" style={{ background: '#f9fafb' }}>
        <Container>
          <h2 className="section-title">Our Core Values</h2>
          <p className="section-subtitle">What drives us to deliver excellence</p>
          
          <Row className="g-4 mt-2">
            {values.map((value, index) => {
              const gradients = [
                'linear-gradient(135deg, #0056b3, #004494)',
                'linear-gradient(135deg, #28a745, #1f7a34)',
                'linear-gradient(135deg, #fd7e14, #dc5708)',
                'linear-gradient(135deg, #6f42c1, #563098)',
              ];
              
              return (
                <Col md={6} lg={3} key={index}>
                  <div
                    style={{
                      background: 'white',
                      borderRadius: '12px',
                      padding: '2rem 1.5rem',
                      textAlign: 'center',
                      height: '100%',
                      transition: 'all 0.3s ease',
                      border: '1px solid #e5e7eb',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 48px rgba(0, 0, 0, 0.12)';
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px)';
                      (e.currentTarget as HTMLElement).style.borderColor = 'transparent';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                      (e.currentTarget as HTMLElement).style.borderColor = '#e5e7eb';
                    }}
                  >
                    {/* Circular Icon Badge */}
                    <div
                      style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        background: gradients[index],
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.5rem',
                        fontSize: '2.5rem',
                        color: 'white',
                        boxShadow: `0 12px 32px ${index === 0 ? 'rgba(0, 86, 179, 0.25)' : index === 1 ? 'rgba(40, 167, 69, 0.25)' : index === 2 ? 'rgba(253, 126, 20, 0.25)' : 'rgba(111, 66, 193, 0.25)'}`,
                        transition: 'all 0.3s ease',
                      }}
                      className="value-icon-badge"
                    >
                      {value.icon}
                    </div>
                    
                    {/* Content */}
                    <h4
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: '#212529',
                        marginBottom: '0.75rem',
                        margin: '0 0 0.75rem 0',
                      }}
                    >
                      {value.title}
                    </h4>
                    <p
                      style={{
                        fontSize: '0.9rem',
                        color: '#666',
                        lineHeight: 1.6,
                        margin: 0,
                      }}
                    >
                      {value.description}
                    </p>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      {/* Metrics Section */}
      <section className="metrics-section">
        <Container>
          <Row className="text-center">
            {milestones.map((milestone, index) => (
              <Col md={6} lg={3} key={index} className="mb-4">
                <div className="metric-card">
                  <div className="metric-number">{milestone.number}</div>
                  <div className="metric-text">{milestone.label}</div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Why Choose Us Section */}
      <section className="modern-features py-5">
        <Container>
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">Trusted by leading businesses across India</p>
          
          <Row className="g-4 mt-2">
            <Col md={6} lg={3}>
              <div className="feature-card-modern">
                <div className="feature-icon-modern"><BsCheckCircleFill /></div>
                <h4>ISO Certified</h4>
                <p>All products meet international quality standards and certifications</p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div className="feature-card-modern">
                <div className="feature-icon-modern"><BsRocket /></div>
                <h4>Custom Solutions</h4>
                <p>Tailored packaging solutions designed for your specific requirements</p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div className="feature-card-modern">
                <div className="feature-icon-modern"><BsShieldCheck /></div>
                <h4>Reliability</h4>
                <p>10+ years of proven excellence and consistent on-time delivery</p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div className="feature-card-modern">
                <div className="feature-icon-modern"><AiOutlineTeam /></div>
                <h4>Expert Support</h4>
                <p>Dedicated team ready to assist with technical guidance and solutions</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default AboutPage;
