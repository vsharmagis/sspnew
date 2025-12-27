import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { BsPhone, BsEnvelope, BsGeoAlt, BsClock, BsArrowRight, BsShieldCheck, BsWhatsapp, BsChat, BsStar, BsCheckCircle } from 'react-icons/bs';
import MetaTag from '../components/MetaTag';

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    industry: '',
    subject: '',
    budget: '',
    timeline: '',
    message: '',
    agreeTerms: false,
  });

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (e.target.type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const errors: Record<string, string> = {};
    if (!formData.name) errors.name = 'Name is required';
    if (!formData.email) errors.email = 'Email is required';
    if (!formData.phone) errors.phone = 'Phone is required';
    if (!formData.subject) errors.subject = 'Subject is required';
    if (!formData.message) errors.message = 'Message is required';
    if (!formData.agreeTerms) errors.agreeTerms = 'You must agree to terms';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      industry: '',
      subject: '',
      budget: '',
      timeline: '',
      message: '',
      agreeTerms: false,
    });
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <>
      <MetaTag
        title="Contact SAI Super Pack | Free Consultation, Expert Support, Fast Response"
        description="Contact SAI Super Pack for packaging solutions. Call +91 98107 26463, WhatsApp, or fill our contact form. Free consultation within 24 hours."
        keywords="contact SAI Super Pack, packaging consultation, packaging support, industrial packaging inquiry, free packaging consultation"
        ogImage="/images/hero/contact-us.jpg"
        canonical="https://saisuperpack.in/contact"
      />
      
      {/* Hero Section */}
      <section className="modern-hero">
        <div className="hero-gradient"></div>
        <div className="hero-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>

        <Container>
          <Row className="align-items-center">
            <Col>
              <div style={{ position: 'relative', zIndex: 2 }}>
                <div className="hero-badge">Get In Touch</div>
                <h1 className="hero-title">
                  Let's Start a <span className="gradient-text">Conversation</span>
                </h1>
                <p className="hero-subtitle">
                  Have questions about our products or services? We're here to help and would love to hear from you.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Quick Contact Methods */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #0056b3 0%, #003d82 100%)' }}>
        <Container>
          <Row className="g-4 text-white">
            <Col md={6} lg={3}>
              <a href="tel:+919810726463" style={{ textDecoration: 'none', color: 'white' }}>
                <div style={{
                  textAlign: 'center',
                  padding: '2rem 1.5rem',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.background = 'rgba(255, 255, 255, 0.2)';
                  el.style.transform = 'translateY(-8px)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.background = 'rgba(255, 255, 255, 0.1)';
                  el.style.transform = 'translateY(0)';
                }}>
                  <BsPhone style={{ fontSize: '2rem', marginBottom: '0.75rem' }} />
                  <h6 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Call Us Now</h6>
                  <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>+91 9810726463</p>
                </div>
              </a>
            </Col>

            <Col md={6} lg={3}>
              <a href="https://wa.me/919810726463?text=Hi,%20I'm%20interested%20in%20your%20packaging%20solutions" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'white' }}>
                <div style={{
                  textAlign: 'center',
                  padding: '2rem 1.5rem',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.background = 'rgba(255, 255, 255, 0.2)';
                  el.style.transform = 'translateY(-8px)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.background = 'rgba(255, 255, 255, 0.1)';
                  el.style.transform = 'translateY(0)';
                }}>
                  <BsWhatsapp style={{ fontSize: '2rem', marginBottom: '0.75rem' }} />
                  <h6 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>WhatsApp Us</h6>
                  <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>Instant messaging</p>
                </div>
              </a>
            </Col>

            <Col md={6} lg={3}>
              <div style={{
                textAlign: 'center',
                padding: '2rem 1.5rem',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                cursor: 'pointer',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s ease',
              }}
              onClick={() => {
                const tawkWindow = window as unknown as Record<string, unknown>;
                const tawkAPI = tawkWindow.Tawk_API as Record<string, unknown> | undefined;
                if (tawkAPI?.toggle && typeof tawkAPI.toggle === 'function') {
                  tawkAPI.toggle();
                }
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = 'rgba(255, 255, 255, 0.2)';
                el.style.transform = 'translateY(-8px)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = 'rgba(255, 255, 255, 0.1)';
                el.style.transform = 'translateY(0)';
              }}>
                <BsChat style={{ fontSize: '2rem', marginBottom: '0.75rem' }} />
                <h6 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Live Chat</h6>
                <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>Chat with support</p>
              </div>
            </Col>

            <Col md={6} lg={3}>
              <a href="mailto:contact@saisuperpack.in" style={{ textDecoration: 'none', color: 'white' }}>
                <div style={{
                  textAlign: 'center',
                  padding: '2rem 1.5rem',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.background = 'rgba(255, 255, 255, 0.2)';
                  el.style.transform = 'translateY(-8px)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.background = 'rgba(255, 255, 255, 0.1)';
                  el.style.transform = 'translateY(0)';
                }}>
                  <BsEnvelope style={{ fontSize: '2rem', marginBottom: '0.75rem' }} />
                  <h6 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Email Us</h6>
                  <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>Get back within 24h</p>
                </div>
              </a>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-5">
        <Container>
          <Row className="g-5">
            {/* Contact Form */}
            <Col lg={6}>
              <h2 className="section-title text-start mb-4">Send us a Message</h2>

              {submitted && (
                <Alert variant="success" className="mb-4" style={{ fontSize: '0.95rem', borderRadius: '8px' }}>
                  <BsCheckCircle style={{ marginRight: '0.5rem' }} />
                  Thank you for your message! Our team will review your inquiry and respond within 24 hours. We look forward to helping you find the perfect packaging solution.
                </Alert>
              )}

              <Form onSubmit={handleSubmit} className="contact-form">
                <Form.Group className="mb-4">
                  <Form.Label style={{ fontWeight: 600, color: '#212529', marginBottom: '0.5rem' }}>
                    Full Name <span style={{ color: '#dc3545' }}>*</span>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    isInvalid={!!formErrors.name}
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: '8px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.3s ease',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#0056b3';
                      e.target.style.boxShadow = '0 0 0 3px rgba(0, 86, 179, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = formErrors.name ? '#dc3545' : '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                  {formErrors.name && <Form.Text className="text-danger d-block mt-1">{formErrors.name}</Form.Text>}
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label style={{ fontWeight: 600, color: '#212529', marginBottom: '0.5rem' }}>
                    Email Address <span style={{ color: '#dc3545' }}>*</span>
                  </Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    isInvalid={!!formErrors.email}
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: '8px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.3s ease',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#0056b3';
                      e.target.style.boxShadow = '0 0 0 3px rgba(0, 86, 179, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = formErrors.email ? '#dc3545' : '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                  {formErrors.email && <Form.Text className="text-danger d-block mt-1">{formErrors.email}</Form.Text>}
                </Form.Group>

                <Row className="g-3">
                  <Col md={6}>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontWeight: 600, color: '#212529', marginBottom: '0.5rem' }}>
                        Phone Number <span style={{ color: '#dc3545' }}>*</span>
                      </Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98107 26463"
                        isInvalid={!!formErrors.phone}
                        style={{
                          padding: '0.75rem 1rem',
                          borderRadius: '8px',
                          border: '2px solid #e5e7eb',
                          fontSize: '0.95rem',
                          transition: 'all 0.3s ease',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#0056b3';
                          e.target.style.boxShadow = '0 0 0 3px rgba(0, 86, 179, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = formErrors.phone ? '#dc3545' : '#e5e7eb';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                      {formErrors.phone && <Form.Text className="text-danger d-block mt-1">{formErrors.phone}</Form.Text>}
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontWeight: 600, color: '#212529', marginBottom: '0.5rem' }}>
                        Company Name
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your Company"
                        style={{
                          padding: '0.75rem 1rem',
                          borderRadius: '8px',
                          border: '2px solid #e5e7eb',
                          fontSize: '0.95rem',
                          transition: 'all 0.3s ease',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#0056b3';
                          e.target.style.boxShadow = '0 0 0 3px rgba(0, 86, 179, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#e5e7eb';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-3">
                  <Col md={6}>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontWeight: 600, color: '#212529', marginBottom: '0.5rem' }}>
                        Industry
                      </Form.Label>
                      <Form.Select
                        name="industry"
                        value={formData.industry}
                        onChange={handleChange}
                        style={{
                          padding: '0.75rem 1rem',
                          borderRadius: '8px',
                          border: '2px solid #e5e7eb',
                          fontSize: '0.95rem',
                          transition: 'all 0.3s ease',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#0056b3';
                          e.target.style.boxShadow = '0 0 0 3px rgba(0, 86, 179, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#e5e7eb';
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        <option value="">Select industry...</option>
                        <option value="food-beverage">Food & Beverage</option>
                        <option value="electronics">Electronics</option>
                        <option value="pharmaceuticals">Pharmaceuticals</option>
                        <option value="cosmetics">Cosmetics & Personal Care</option>
                        <option value="ecommerce">E-commerce</option>
                        <option value="logistics">Logistics</option>
                        <option value="other">Other</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontWeight: 600, color: '#212529', marginBottom: '0.5rem' }}>
                        Subject <span style={{ color: '#dc3545' }}>*</span>
                      </Form.Label>
                      <Form.Select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        isInvalid={!!formErrors.subject}
                        style={{
                          padding: '0.75rem 1rem',
                          borderRadius: '8px',
                          border: '2px solid #e5e7eb',
                          fontSize: '0.95rem',
                          transition: 'all 0.3s ease',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#0056b3';
                          e.target.style.boxShadow = '0 0 0 3px rgba(0, 86, 179, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = formErrors.subject ? '#dc3545' : '#e5e7eb';
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        <option value="">Select a subject...</option>
                        <option value="product-inquiry">Product Inquiry</option>
                        <option value="bulk-order">Bulk Order</option>
                        <option value="custom-solutions">Custom Solutions</option>
                        <option value="pricing">Pricing & Quotes</option>
                        <option value="support">Support</option>
                        <option value="partnership">Partnership</option>
                        <option value="other">Other</option>
                      </Form.Select>
                      {formErrors.subject && <Form.Text className="text-danger d-block mt-1">{formErrors.subject}</Form.Text>}
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-3">
                  <Col md={6}>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontWeight: 600, color: '#212529', marginBottom: '0.5rem' }}>
                        Budget Range
                      </Form.Label>
                      <Form.Select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        style={{
                          padding: '0.75rem 1rem',
                          borderRadius: '8px',
                          border: '2px solid #e5e7eb',
                          fontSize: '0.95rem',
                          transition: 'all 0.3s ease',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#0056b3';
                          e.target.style.boxShadow = '0 0 0 3px rgba(0, 86, 179, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#e5e7eb';
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        <option value="">Select budget...</option>
                        <option value="10k-50k">₹10,000 - ₹50,000</option>
                        <option value="50k-100k">₹50,000 - ₹1,00,000</option>
                        <option value="100k-500k">₹1,00,000 - ₹5,00,000</option>
                        <option value="500k+">₹5,00,000+</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontWeight: 600, color: '#212529', marginBottom: '0.5rem' }}>
                        Project Timeline
                      </Form.Label>
                      <Form.Select
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        style={{
                          padding: '0.75rem 1rem',
                          borderRadius: '8px',
                          border: '2px solid #e5e7eb',
                          fontSize: '0.95rem',
                          transition: 'all 0.3s ease',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#0056b3';
                          e.target.style.boxShadow = '0 0 0 3px rgba(0, 86, 179, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#e5e7eb';
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        <option value="">Select timeline...</option>
                        <option value="urgent">Urgent (within 1 week)</option>
                        <option value="short">Short-term (1-2 weeks)</option>
                        <option value="medium">Medium-term (1-3 months)</option>
                        <option value="long">Long-term (3+ months)</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-4">
                  <Form.Label style={{ fontWeight: 600, color: '#212529', marginBottom: '0.5rem' }}>
                    Message <span style={{ color: '#dc3545' }}>*</span>
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your requirements, specifications, or any specific questions you have..."
                    isInvalid={!!formErrors.message}
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: '8px',
                      border: '2px solid #e5e7eb',
                      fontSize: '0.95rem',
                      transition: 'all 0.3s ease',
                      fontFamily: 'inherit',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#0056b3';
                      e.target.style.boxShadow = '0 0 0 3px rgba(0, 86, 179, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = formErrors.message ? '#dc3545' : '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                  {formErrors.message && <Form.Text className="text-danger d-block mt-1">{formErrors.message}</Form.Text>}
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Check
                    type="checkbox"
                    name="agreeTerms"
                    label="I agree to share my information with SAI Super Pack for inquiries and follow-ups"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    isInvalid={!!formErrors.agreeTerms}
                    style={{ cursor: 'pointer' }}
                  />
                  {formErrors.agreeTerms && <Form.Text className="text-danger d-block mt-1">{formErrors.agreeTerms}</Form.Text>}
                </Form.Group>

                <Button
                  type="submit"
                  className="btn-primary-modern"
                  style={{
                    width: '100%',
                    padding: '1rem',
                    fontSize: '1rem',
                    fontWeight: 600,
                  }}
                >
                  Send Inquiry <BsArrowRight style={{ marginLeft: '0.5rem' }} />
                </Button>
              </Form>
            </Col>

            {/* Right Column - Additional Info & Trust Indicators */}
            <Col lg={6}>
              <div>
                <h2 className="section-title text-start mb-4">Why Choose Us?</h2>

                <div className="mb-4">
                  <div
                    className="feature-card-modern"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0, 86, 179, 0.05), rgba(40, 167, 69, 0.05))',
                      borderLeft: '4px solid #0056b3',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.transform = 'translateX(8px)';
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.transform = 'translateX(0)';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                      <BsCheckCircle style={{ color: '#0056b3', fontSize: '1.5rem', flexShrink: 0, marginTop: '0.25rem' }} />
                      <div>
                        <h5 style={{ fontWeight: 700, color: '#0056b3', marginBottom: '0.5rem' }}>Expert Consultation</h5>
                        <p style={{ color: '#555', marginBottom: 0, fontSize: '0.9rem' }}>
                          Specialists with 15+ years of packaging industry experience
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div
                    className="feature-card-modern"
                    style={{
                      background: 'linear-gradient(135deg, rgba(40, 167, 69, 0.05), rgba(0, 86, 179, 0.05))',
                      borderLeft: '4px solid #28a745',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.transform = 'translateX(8px)';
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.transform = 'translateX(0)';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                      <BsCheckCircle style={{ color: '#28a745', fontSize: '1.5rem', flexShrink: 0, marginTop: '0.25rem' }} />
                      <div>
                        <h5 style={{ fontWeight: 700, color: '#28a745', marginBottom: '0.5rem' }}>Custom Solutions</h5>
                        <p style={{ color: '#555', marginBottom: 0, fontSize: '0.9rem' }}>
                          Tailored packaging designed for your exact specifications
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div
                    className="feature-card-modern"
                    style={{
                      background: 'linear-gradient(135deg, rgba(253, 126, 20, 0.05), rgba(0, 86, 179, 0.05))',
                      borderLeft: '4px solid #fd7e14',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.transform = 'translateX(8px)';
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.transform = 'translateX(0)';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                      <BsCheckCircle style={{ color: '#fd7e14', fontSize: '1.5rem', flexShrink: 0, marginTop: '0.25rem' }} />
                      <div>
                        <h5 style={{ fontWeight: 700, color: '#fd7e14', marginBottom: '0.5rem' }}>Quick Turnaround</h5>
                        <p style={{ color: '#555', marginBottom: 0, fontSize: '0.9rem' }}>
                          Fast production & delivery with 24-48 hour express options available
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-5" style={{ padding: '1.5rem', background: '#f0f7ff', borderRadius: '12px', border: '2px solid #0056b3' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <BsShieldCheck style={{ color: '#0056b3', fontSize: '1.5rem' }} />
                    <h6 style={{ fontWeight: 700, marginBottom: 0, color: '#0056b3' }}>We Protect Your Information</h6>
                  </div>
                  <ul style={{ color: '#555', fontSize: '0.9rem', marginBottom: 0, paddingLeft: '1.5rem' }}>
                    <li>✓ Secure data encryption</li>
                    <li>✓ GDPR compliant processing</li>
                    <li>✓ No spam or unwanted contacts</li>
                    <li>✓ Privacy policy respected</li>
                  </ul>
                </div>

                <div style={{ padding: '1.5rem', background: '#fff3e0', borderRadius: '12px', border: '2px solid #fd7e14' }}>
                  <h6 style={{ fontWeight: 700, marginBottom: '1rem', color: '#fd7e14' }}>Response Guarantee ⏱️</h6>
                  <p style={{ marginBottom: '0.75rem', fontSize: '0.9rem', color: '#555' }}>
                    <strong>24-hour response time</strong> during business hours (Mon-Fri, 9 AM - 6 PM IST)
                  </p>
                  <p style={{ marginBottom: 0, fontSize: '0.85rem', color: '#888' }}>
                    For urgent matters, call us directly or use WhatsApp for immediate assistance
                  </p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section className="py-5" style={{ background: '#f9fafb' }}>
        <Container>
          <Row className="mb-5 text-center">
            <Col lg={8} className="mx-auto">
              <h2 className="section-title mb-3">What Our Clients Say</h2>
              <p style={{ fontSize: '1.1rem', color: '#555' }}>
                Trusted by leading companies across various industries
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {[
              {
                name: 'Raj Kumar',
                company: 'Premium Foods Ltd.',
                rating: 5,
                text: 'Excellent packaging quality and professional service. SAI Super Pack understood our requirements perfectly and delivered on time.',
                image: '👨‍💼',
              },
              {
                name: 'Priya Sharma',
                company: 'ElectroTech Industries',
                rating: 5,
                text: 'Custom LED packaging solutions exceeded our expectations. The team was responsive and helpful throughout the entire process.',
                image: '👩‍💼',
              },
              {
                name: 'Vikram Patel',
                company: 'E-commerce Ventures',
                rating: 5,
                text: 'Competitive pricing with exceptional quality. We\'ve been ordering regularly and recommend them to all our business partners.',
                image: '👨‍💼',
              },
            ].map((testimonial, index) => (
              <Col md={6} lg={4} key={index}>
                <div
                  className="feature-card-modern"
                  style={{
                    height: '100%',
                    background: 'white',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.transform = 'translateY(-8px)';
                    el.style.boxShadow = '0 12px 32px rgba(0, 86, 179, 0.15)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.transform = 'translateY(0)';
                    el.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div style={{ fontSize: '2.5rem' }}>{testimonial.image}</div>
                    <div style={{ display: 'flex', gap: '0.25rem' }}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <BsStar key={i} style={{ color: '#ffc107', fill: '#ffc107', fontSize: '0.9rem' }} />
                      ))}
                    </div>
                  </div>
                  <p style={{ color: '#555', marginBottom: '1.5rem', fontStyle: 'italic', lineHeight: 1.6 }}>
                    "{testimonial.text}"
                  </p>
                  <h6 style={{ fontWeight: 700, color: '#0056b3', marginBottom: '0.25rem' }}>
                    {testimonial.name}
                  </h6>
                  <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: 0 }}>
                    {testimonial.company}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Office Locations Section */}
      <section className="py-5">
        <Container>
          <Row className="mb-5 text-center">
            <Col lg={8} className="mx-auto">
              <h2 className="section-title mb-3">Visit Our Offices</h2>
              <p style={{ fontSize: '1.1rem', color: '#555' }}>
                Located in strategic locations to serve you better. Visit us or schedule a meeting.
              </p>
            </Col>
          </Row>

          <Row className="g-5">
            {/* Greater Noida Office */}
            <Col lg={6}>
              <div style={{
                background: 'white',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = 'translateY(-8px)';
                el.style.boxShadow = '0 12px 32px rgba(0, 86, 179, 0.15)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
              }}>
                <div style={{
                  background: 'linear-gradient(135deg, #0056b3 0%, #003d82 100%)',
                  padding: '2rem',
                  color: 'white',
                }}>
                  <h4 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Greater Noida</h4>
                  <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>Headquarters</p>
                </div>
                <div style={{ padding: '2rem' }}>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                      <BsGeoAlt style={{ color: '#0056b3', fontSize: '1.25rem', marginTop: '0.25rem' }} />
                      <div>
                        <p style={{ marginBottom: 0, color: '#555', lineHeight: 1.6 }}>
                          Industrial Area, Sector 5<br />
                          Greater Noida, Uttar Pradesh 201308<br />
                          India
                        </p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                      <BsPhone style={{ color: '#0056b3', fontSize: '1.25rem', marginTop: '0.25rem' }} />
                      <a href="tel:+919810726463" style={{ textDecoration: 'none', color: '#0056b3', fontWeight: 600 }}>
                        +91 9810726463
                      </a>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                      <BsClock style={{ color: '#0056b3', fontSize: '1.25rem', marginTop: '0.25rem' }} />
                      <div style={{ fontSize: '0.9rem', color: '#555' }}>
                        Mon - Fri: 9:00 AM - 6:00 PM IST<br />
                        Sat: 10:00 AM - 4:00 PM IST<br />
                        Sun: Closed
                      </div>
                    </div>
                  </div>
                  <a href="https://www.google.com/maps/search/SAI+Super+Pack+Greater+Noida" target="_blank" rel="noopener noreferrer">
                    <Button style={{
                      width: '100%',
                      background: '#0056b3',
                      border: 'none',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      fontWeight: 600,
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#003d82';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#0056b3';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}>
                      Get Directions <BsArrowRight style={{ marginLeft: '0.5rem' }} />
                    </Button>
                  </a>
                </div>
              </div>
            </Col>

            {/* Additional Location */}
            <Col lg={6}>
              <div style={{
                background: 'white',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = 'translateY(-8px)';
                el.style.boxShadow = '0 12px 32px rgba(0, 86, 179, 0.15)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
              }}>
                <div style={{
                  background: 'linear-gradient(135deg, #28a745 0%, #1e6e2e 100%)',
                  padding: '2rem',
                  color: 'white',
                }}>
                  <h4 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Sales & Support</h4>
                  <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>For all inquiries & orders</p>
                </div>
                <div style={{ padding: '2rem' }}>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                      <BsEnvelope style={{ color: '#28a745', fontSize: '1.25rem', marginTop: '0.25rem' }} />
                      <a href="mailto:contact@saisuperpack.in" style={{ textDecoration: 'none', color: '#28a745', fontWeight: 600 }}>
                        contact@saisuperpack.in
                      </a>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                      <BsWhatsapp style={{ color: '#28a745', fontSize: '1.25rem', marginTop: '0.25rem' }} />
                      <a href="https://wa.me/919810726463" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: '#28a745', fontWeight: 600 }}>
                        WhatsApp: +91 9810726463
                      </a>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                      <BsClock style={{ color: '#28a745', fontSize: '1.25rem', marginTop: '0.25rem' }} />
                      <div style={{ fontSize: '0.9rem', color: '#555' }}>
                        Quick response: Within 2 hours<br />
                        (During business hours)
                      </div>
                    </div>
                  </div>
                  <a href="https://wa.me/919810726463?text=Hi,%20I'm%20interested%20in%20your%20packaging%20solutions" target="_blank" rel="noopener noreferrer">
                    <Button style={{
                      width: '100%',
                      background: '#28a745',
                      border: 'none',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      fontWeight: 600,
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#1e6e2e';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#28a745';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}>
                      Message on WhatsApp <BsArrowRight style={{ marginLeft: '0.5rem' }} />
                    </Button>
                  </a>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-5" style={{ background: '#f9fafb' }}>
        <Container>
          <Row className="mb-5 text-center">
            <Col lg={8} className="mx-auto">
              <h2 className="section-title mb-3">Frequently Asked Questions</h2>
              <p style={{ fontSize: '1.1rem', color: '#555' }}>
                Find answers to common questions about our services
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {[
              {
                question: 'What is your typical response time?',
                answer: 'We respond to all inquiries within 24 hours during business days (Mon-Fri). For urgent matters, use WhatsApp or call us directly at +91 9810726463 for immediate assistance.',
              },
              {
                question: 'Do you offer bulk discounts?',
                answer: 'Yes! We provide competitive bulk pricing for large orders. Contact our sales team with your requirements to discuss volume discounts and get a customized quote.',
              },
              {
                question: 'Can you create custom packaging solutions?',
                answer: 'Absolutely. Our team specializes in creating tailored packaging and LED solutions. Share your specifications, materials, and budget, and we\'ll develop the perfect solution for you.',
              },
              {
                question: 'What is your delivery timeline?',
                answer: 'Standard orders are delivered within 5-7 business days. Express delivery within 24-48 hours is available for urgent orders in select locations. We\'ll confirm timing based on your specific needs.',
              },
              {
                question: 'How can I track my order?',
                answer: 'Once your order is placed, we provide tracking details and regular updates. You can contact us anytime for status updates on your shipment.',
              },
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept bank transfers, online payments, and other standard B2B payment methods. Custom payment terms can be negotiated for bulk orders. Contact our sales team for details.',
              },
            ].map((item, index) => (
              <Col lg={6} key={index}>
                <div
                  className="feature-card-modern"
                  style={{
                    height: '100%',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderLeftColor = '#0056b3';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderLeftColor = '#e5e7eb';
                  }}
                >
                  <h5 style={{ fontWeight: 700, color: '#0056b3', marginBottom: '1rem' }}>
                    ❓ {item.question}
                  </h5>
                  <p style={{ color: '#555', marginBottom: 0, lineHeight: 1.7, fontSize: '0.95rem' }}>
                    {item.answer}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="modern-cta py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={8} className="mb-4 mb-lg-0">
              <h2 className="cta-title">Ready to Get Started?</h2>
              <p className="cta-subtitle">
                Let's find the perfect packaging solution for your business. Reach out today for a personalized consultation.
              </p>
            </Col>
            <Col lg={4} className="text-lg-end text-center">
              <a href="tel:+919810726463" style={{ textDecoration: 'none' }}>
                <button className="btn-cta-primary">
                  Call Now <BsArrowRight />
                </button>
              </a>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default ContactPage;
