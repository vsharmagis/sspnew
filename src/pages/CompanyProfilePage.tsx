import { useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { BsTruck, BsShieldCheck, BsLightbulb, BsCheckCircleFill, BsEye } from 'react-icons/bs';
import { BsRecycle } from 'react-icons/bs';
import MetaTag from '../components/MetaTag';

const CompanyProfilePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const timelineEvents = [
    {
      year: '2014',
      title: 'Company Founded',
      description: 'Sai Super Pack established as an MSME enterprise',
    },
    {
      year: '2017',
      title: 'Facility Expansion',
      description: 'Expanded to 2-acre state-of-the-art facility',
    },
    {
      year: '2019',
      title: 'ISO Certification',
      description: 'Achieved ISO certifications for quality standards',
    },
    {
      year: '2024',
      title: 'Present Day',
      description: '500+ satisfied clients, 50k+ orders delivered',
    },
  ];

  const visionMission = [
    {
      icon: <BsEye />,
      title: 'Vision',
      description: 'To be a leading provider of sustainable, innovative packaging solutions that help businesses reduce waste while maintaining product safety and quality.',
    },
    {
      icon: <BsLightbulb />,
      title: 'Mission',
      description: 'Deliver customizable, eco-friendly industrial packaging solutions with transparency, reliability, and customer-centric innovation.',
    },
  ];

  const coreValues = [
    { icon: <BsRecycle />, title: 'Sustainability', description: '100% recyclable and eco-friendly products' },
    { icon: <BsCheckCircleFill />, title: 'Quality', description: 'Engineering-grade materials with rigorous standards' },
    { icon: <BsTruck />, title: 'Reliability', description: 'Consistent on-time delivery across India' },
    { icon: <BsShieldCheck />, title: 'Integrity', description: 'Transparent business dealings and ethics' },
  ];

  const locations = [
    {
      city: 'Headquarters & Factory Unit',
      address: 'J-30, Site-C, Surajpur Industrial Area, Greater Noida - 201306, Uttar Pradesh, India',
      phone: '+91 9810726463',
      email: 'contact@saisuperpack.in',
      description: 'Main office and one of 3 manufacturing facilities in Greater Noida with advanced production infrastructure',
    },
    {
      city: 'Sanand Unit',
      address: 'New Survey No.27, Sub Plot No.1, Old Survey No.311/11 Vill Vasodara, Ahmedabad, Gujarat 382110',
      phone: '+91 9205335464',
      email: 'sales.sspsanand@gmail.com',
      description: 'One of 2 manufacturing facilities in Sanand, Ahmedabad for Western India operations',
    },
  ];

  const capabilities = [
    { stat: '2 Acres', label: 'Modern Facility' },
    { stat: '50k+', label: 'Orders Delivered' },
    { stat: '500+', label: 'Satisfied Clients' },
    { stat: '10+', label: 'Years Experience' },
  ];

  const successStories = [
    {
      company: 'Automobile Tier 1 Vendor',
      industry: 'Automotive',
      achievement: 'Supply to Suzuki, Honda & major OEMs',
      metric: '24-hour delivery at 3 locations',
    },
    {
      company: 'Electronics Manufacturer',
      industry: 'Electronics',
      achievement: 'Custom packaging for fragile components',
      metric: '100% defect-free deliveries',
    },
    {
      company: 'Logistics & Distribution',
      industry: 'FMCG',
      achievement: 'Reusable PP bins for multi-trip logistics',
      metric: '40% cost reduction achieved',
    },
  ];

  return (
    <>
      <MetaTag
        title="Company Profile - SAI Super Pack | 10+ Years Premium Packaging Innovation"
        description="Discover SAI Super Pack's company profile - vision, mission, core values, and journey. ISO 9001:2015 certified, 500+ happy clients, eco-friendly innovations."
        keywords="company profile, packaging manufacturer, SAI Super Pack, industrial packaging company, eco-friendly solutions, manufacturing excellence"
        ogImage="/images/hero/company-image.jpg"
        canonical="https://saisuperpack.in/company-profile"
      />
      
      {/* Hero Section */}
      <section className="modern-hero" style={{ minHeight: '80vh', marginTop: '5rem', background: 'linear-gradient(135deg, #f9fafb 0%, #e8f0f8 100%)' }}>
        <Container>
          <Row className="align-items-center">
            <Col lg={8} className="mx-auto text-center">
              <div className="hero-badge" style={{ display: 'inline-block', marginBottom: '1.5rem' }}>Company Profile</div>
              <h1 className="hero-title" style={{ marginBottom: '1.5rem' }}>
                Building Trust Through <span className="gradient-text">Innovation & Excellence</span>
              </h1>
              <p className="hero-subtitle" style={{ fontSize: '1.1rem', marginBottom: '0' }}>
                Sai Super Pack: A legacy of sustainable packaging solutions serving India's industries
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* About SAI Super Pack Section */}
      <section className="py-5" style={{ background: '#ffffff' }}>
        <Container>
          <Row className="align-items-center">
            <Col lg={8} className="mx-auto">
              <h2 className="section-title text-center" style={{ marginBottom: '2rem' }}>About SAI Super Pack</h2>
              <p style={{ fontSize: '1.05rem', color: '#666', lineHeight: 1.9, marginBottom: '1.5rem' }}>
                With nearly two decades of expertise in the packaging industry, we have established ourselves as a trusted provider of customizable, cost-effective, and premium-quality packaging solutions. Operating from strategically located facilities in Delhi NCR and Ahmedabad, we deliver location-specific, timely solutions with our dedicated fleet of delivery vehicles, ensuring zero-delay fulfillment of all orders.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#666', lineHeight: 1.9, marginBottom: '1.5rem' }}>
                Our comprehensive product portfolio spans both paper and plastic-based industrial packaging, positioning us as your complete packaging solution provider. We are committed to our mission of delivering customized packaging solutions that not only minimize transit damage but also maximize your business profitability through our specialized, high-performance products.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Our Journey Section */}
      <section className="py-5" style={{ background: '#f9fafb' }}>
        <Container>
          <h2 className="section-title text-center" style={{ marginBottom: '1rem' }}>Our Journey</h2>
          <p className="section-subtitle text-center" style={{ marginBottom: '3rem' }}>From vision to market leadership</p>
          
          <Row className="g-4">
            {timelineEvents.map((event, index) => (
              <Col md={6} lg={3} key={index}>
                <div
                  style={{
                    background: '#f9fafb',
                    borderRadius: '12px',
                    padding: '2rem 1.5rem',
                    textAlign: 'center',
                    border: '2px solid #e5e7eb',
                    transition: 'all 0.3s ease',
                    height: '100%',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = '#0056b3';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(0, 86, 179, 0.15)';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = '#e5e7eb';
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  }}
                >
                  <div
                    style={{
                      fontSize: '2rem',
                      fontWeight: 900,
                      color: '#0056b3',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {event.year}
                  </div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#212529', marginBottom: '0.75rem', margin: '0.5rem 0 0.75rem 0' }}>
                    {event.title}
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: '#666', margin: 0, lineHeight: 1.6 }}>
                    {event.description}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Vision & Mission */}
      <section className="py-5" style={{ background: '#f9fafb' }}>
        <Container>
          <h2 className="section-title text-center" style={{ marginBottom: '3rem' }}>Vision & Mission</h2>
          
          <Row className="g-4">
            {visionMission.map((item, index) => (
              <Col md={6} key={index}>
                <div
                  style={{
                    background: 'white',
                    borderRadius: '12px',
                    padding: '2.5rem 2rem',
                    border: '1px solid #e5e7eb',
                    height: '100%',
                  }}
                >
                  <div
                    style={{
                      width: '70px',
                      height: '70px',
                      borderRadius: '50%',
                      background: index === 0 ? 'linear-gradient(135deg, #0056b3, #004494)' : 'linear-gradient(135deg, #28a745, #1f7a34)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2rem',
                      color: 'white',
                      marginBottom: '1.5rem',
                    }}
                  >
                    {item.icon}
                  </div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#212529', marginBottom: '1rem', margin: '0 0 1rem 0' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '1rem', color: '#666', lineHeight: 1.8, margin: 0 }}>
                    {item.description}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Core Values */}
      <section className="py-5" style={{ background: '#ffffff' }}>
        <Container>
          <h2 className="section-title text-center" style={{ marginBottom: '1rem' }}>Core Values</h2>
          <p className="section-subtitle text-center" style={{ marginBottom: '3rem' }}>Principles that guide our operations</p>
          
          <Row className="g-4">
            {coreValues.map((value, index) => {
              const gradients = [
                'linear-gradient(135deg, #28a745, #1f7a34)',
                'linear-gradient(135deg, #0056b3, #004494)',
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
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 48px rgba(0, 0, 0, 0.12)';
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                    }}
                  >
                    <div
                      style={{
                        width: '70px',
                        height: '70px',
                        borderRadius: '50%',
                        background: gradients[index],
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.5rem',
                        fontSize: '2rem',
                        color: 'white',
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
                      }}
                    >
                      {value.icon}
                    </div>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#212529', marginBottom: '0.5rem', margin: '0 0 0.5rem 0' }}>
                      {value.title}
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: '#666', margin: 0, lineHeight: 1.6 }}>
                      {value.description}
                    </p>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      {/* Facility & Capabilities */}
      <section className="py-5" style={{ background: '#f9fafb' }}>
        <Container>
          <h2 className="section-title text-center" style={{ marginBottom: '1rem' }}>Facility & Capabilities</h2>
          <p className="section-subtitle text-center" style={{ marginBottom: '3rem' }}>State-of-the-art infrastructure for excellence</p>
          
          <Row className="g-4 text-center">
            {capabilities.map((item, index) => (
              <Col md={6} lg={3} key={index}>
                <div
                  style={{
                    background: 'white',
                    borderRadius: '12px',
                    padding: '2.5rem 1.5rem',
                    border: '2px solid #e5e7eb',
                  }}
                >
                  <div
                    style={{
                      fontSize: '2.5rem',
                      fontWeight: 900,
                      background: 'linear-gradient(135deg, #0056b3, #28a745)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {item.stat}
                  </div>
                  <p style={{ fontSize: '1rem', color: '#666', fontWeight: 600, margin: 0 }}>
                    {item.label}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Supply Chain Strength */}
      <section className="py-5" style={{ background: '#ffffff' }}>
        <Container>
          <h2 className="section-title text-center" style={{ marginBottom: '1rem' }}>Supply Chain Strength</h2>
          <p className="section-subtitle text-center" style={{ marginBottom: '3rem' }}>Pan-India reach with reliable logistics</p>
          
          <Row className="g-4">
            <Col md={6} lg={4}>
              <div
                style={{
                  background: 'linear-gradient(135deg, #0056b3, #004494)',
                  borderRadius: '12px',
                  padding: '2rem',
                  color: 'white',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🗺️</div>
                <h4 style={{ fontWeight: 700, marginBottom: '0.75rem', margin: '0 0 0.75rem 0' }}>Pan-India Distribution</h4>
                <p style={{ margin: 0, lineHeight: 1.6 }}>
                  Strategic warehouse locations across major cities for faster delivery
                </p>
              </div>
            </Col>
            <Col md={6} lg={4}>
              <div
                style={{
                  background: 'linear-gradient(135deg, #28a745, #1f7a34)',
                  borderRadius: '12px',
                  padding: '2rem',
                  color: 'white',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚡</div>
                <h4 style={{ fontWeight: 700, marginBottom: '0.75rem', margin: '0 0 0.75rem 0' }}>Quick Turnaround</h4>
                <p style={{ margin: 0, lineHeight: 1.6 }}>
                  24-hour delivery guarantee for standard products and bulk orders
                </p>
              </div>
            </Col>
            <Col md={6} lg={4}>
              <div
                style={{
                  background: 'linear-gradient(135deg, #fd7e14, #dc5708)',
                  borderRadius: '12px',
                  padding: '2rem',
                  color: 'white',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🚚</div>
                <h4 style={{ fontWeight: 700, marginBottom: '0.75rem', margin: '0 0 0.75rem 0' }}>Reliable Partners</h4>
                <p style={{ margin: 0, lineHeight: 1.6 }}>
                  Partnerships with leading logistics providers for safe & timely delivery
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Company Locations */}
      <section className="py-5" style={{ background: '#ffffff' }}>
        <Container>
          <h2 className="section-title text-center" style={{ marginBottom: '1rem' }}>Our Locations</h2>
          <p className="section-subtitle text-center" style={{ marginBottom: '3rem' }}>Strategic presence across India for faster service</p>
          
          <Row className="g-4">
            {locations.map((location, index) => {
              const mapUrls = [
                'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.5047659826496!2d77.55651!3d28.535489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3d3b3d3d3d3%3A0x0!2sSai%20Super%20Pack%20Greater%20Noida!5e0!3m2!1sen!2sin!4v1703668800000',
                'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.5047659826496!2d72.6066!3d23.0204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84e0b8b8b8b!2sSai%20Super%20Pack%20Sanand!5e0!3m2!1sen!2sin!4v1703668800000',
              ];

              return (
                <Col md={6} lg={6} key={index}>
                  <div
                    style={{
                      background: 'white',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(0, 86, 179, 0.2)';
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                    }}
                  >
                    {/* Map */}
                    <iframe
                      src={mapUrls[index]}
                      width="100%"
                      height="300"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>

                    {/* Location Details */}
                    <div style={{ padding: '2rem' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '50px',
                          height: '50px',
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #0056b3, #28a745)',
                          fontSize: '1.5rem',
                          marginBottom: '1rem',
                        }}
                      >
                        📍
                      </div>
                      <h4 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#212529', margin: '0 0 0.25rem 0' }}>
                        {location.city}
                      </h4>
                      <p style={{ fontSize: '0.95rem', color: '#0056b3', fontWeight: 600, margin: '0.5rem 0 1rem 0' }}>
                        {location.address}
                      </p>
                      <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                        {location.description}
                      </p>
                      <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '1rem' }}>
                        <p style={{ fontSize: '0.85rem', color: '#666', margin: '0 0 0.5rem 0' }}>
                          <strong>Phone:</strong> {location.phone}
                        </p>
                        <p style={{ fontSize: '0.85rem', color: '#666', margin: 0 }}>
                          <strong>Email:</strong> <a href={`mailto:${location.email}`} style={{ color: '#0056b3', textDecoration: 'none' }}>{location.email}</a>
                        </p>
                      </div>
                    </div>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      {/* Client Success Stories */}
      <section className="py-5" style={{ background: '#f9fafb' }}>
        <Container>
          <h2 className="section-title text-center" style={{ marginBottom: '1rem' }}>Client Success Stories</h2>
          <p className="section-subtitle text-center" style={{ marginBottom: '3rem' }}>Real partnerships delivering real results</p>
          
          <Row className="g-4">
            {successStories.map((story, index) => (
              <Col md={6} lg={4} key={index}>
                <div
                  style={{
                    background: 'white',
                    borderRadius: '12px',
                    padding: '2rem',
                    border: '1px solid #e5e7eb',
                    height: '100%',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 32px rgba(0, 86, 179, 0.2)';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  }}
                >
                  <div
                    style={{
                      display: 'inline-block',
                      background: 'linear-gradient(135deg, #0056b3, #28a745)',
                      color: 'white',
                      padding: '0.5rem 1rem',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      marginBottom: '1rem',
                    }}
                  >
                    {story.industry}
                  </div>
                  <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#212529', marginBottom: '0.75rem', margin: '0.5rem 0 0.75rem 0' }}>
                    {story.company}
                  </h4>
                  <p style={{ fontSize: '0.95rem', color: '#666', marginBottom: '1rem', lineHeight: 1.6 }}>
                    {story.achievement}
                  </p>
                  <div
                    style={{
                      paddingTop: '1rem',
                      borderTop: '2px solid #e5e7eb',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: '#0056b3',
                    }}
                  >
                    ✓ {story.metric}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Industry Recognition */}
      <section className="py-5" style={{ background: '#ffffff' }}>
        <Container>
          <h2 className="section-title text-center" style={{ marginBottom: '1rem' }}>Industry Recognition</h2>
          <p className="section-subtitle text-center" style={{ marginBottom: '3rem' }}>Awards & Certifications</p>
          
          <Row className="g-4">
            <Col md={6} lg={3}>
              <div
                style={{
                  textAlign: 'center',
                  padding: '2rem 1.5rem',
                  background: '#f9fafb',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📜</div>
                <h5 style={{ fontWeight: 700, marginBottom: '0.5rem', margin: '0 0 0.5rem 0' }}>ISO Certified</h5>
                <p style={{ fontSize: '0.9rem', color: '#666', margin: 0 }}>
                  International quality standards compliance
                </p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div
                style={{
                  textAlign: 'center',
                  padding: '2rem 1.5rem',
                  background: '#f9fafb',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🏢</div>
                <h5 style={{ fontWeight: 700, marginBottom: '0.5rem', margin: '0 0 0.5rem 0' }}>MSME</h5>
                <p style={{ fontSize: '0.9rem', color: '#666', margin: 0 }}>
                  Recognized enterprise supporting local economy
                </p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div
                style={{
                  textAlign: 'center',
                  padding: '2rem 1.5rem',
                  background: '#f9fafb',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🌱</div>
                <h5 style={{ fontWeight: 700, marginBottom: '0.5rem', margin: '0 0 0.5rem 0' }}>Eco-Friendly</h5>
                <p style={{ fontSize: '0.9rem', color: '#666', margin: 0 }}>
                  100% recyclable products certification
                </p>
              </div>
            </Col>
            <Col md={6} lg={3}>
              <div
                style={{
                  textAlign: 'center',
                  padding: '2rem 1.5rem',
                  background: '#f9fafb',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⭐</div>
                <h5 style={{ fontWeight: 700, marginBottom: '0.5rem', margin: '0 0 0.5rem 0' }}>Client Trusted</h5>
                <p style={{ fontSize: '0.9rem', color: '#666', margin: 0 }}>
                  500+ satisfied clients across industries
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="modern-cta py-5" style={{ background: 'linear-gradient(135deg, #0056b3, #28a745)', color: 'white' }}>
        <Container>
          <Row className="align-items-center text-center">
            <Col lg={12}>
              <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Ready to Partner With Us?</h2>
              <p style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.9 }}>
                Experience the Sai Super Pack difference in packaging excellence
              </p>
              <a href="/contact" className="btn btn-primary-modern" style={{ background: 'white', color: '#0056b3', fontWeight: 700 }}>
                Get In Touch Today
              </a>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default CompanyProfilePage;
