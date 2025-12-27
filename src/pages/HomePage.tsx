import { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { AiOutlineArrowRight, AiOutlineCheckCircle } from 'react-icons/ai';
import { BsShieldCheck, BsRocket, BsFileEarmarkPdf, BsGlobe } from 'react-icons/bs';
import MetaTag from '../components/MetaTag';

// Carousel images for the floating card
const carouselImages = [
  {
    src: '/images/products/home/carousel-1.jpg',
    title: 'PP Reusable Boxes',
    description: 'Eco-friendly & Durable',
  },
  {
    src: '/images/products/home/carousel-2.jpg',
    title: 'Paper Edge Protector',
    description: 'Premium Protection',
  },
  {
    src: '/images/products/home/carousel-3.jpg',
    title: 'EPE Foam Fitments',
    description: 'Protective Cushioning',
  },
  {
    src: '/images/products/home/carousel-4.jpg',
    title: 'Paper Angle Board',
    description: 'Strong & Reliable',
  },
];

// Featured images - all images from the featured folder
const featuredImages = [
  'carousel-2.jpg',
  'carousel-3.jpg',
  'carousel-4.jpg',
  'DSC_0253.JPG',
  'DSC_0254.JPG',
  'DSC_0256.JPG',
  'esdbinedited2.jpg',
  'ESDppbin1edited.jpg',
];

// Generate allProducts dynamically from featured images
const allProducts = featuredImages.map((filename) => {
  const nameWithoutExt = filename.split('.')[0];
  
  return {
    id: nameWithoutExt,
    title: nameWithoutExt,
    category: 'featured',
    description: '',
    image: `/images/products/home/featured/${filename}`,
    specs: [],
  };
});

// Stats data
const stats = [
  { number: '500+', label: 'Happy Clients' },
  { number: '50k+', label: 'Orders Delivered' },
  { number: '10+', label: 'Years Experience' },
  { number: '100%', label: 'Satisfaction Rate' },
];

// Features data - "Why Choose Us" section
const features = [
  {
    icon: <AiOutlineCheckCircle />,
    title: 'Zero-Wastage Policy',
    description: '100% recyclable and eco-friendly products for environmentally conscious choices',
  },
  {
    icon: <BsRocket />,
    title: 'Pan India Reach',
    description: 'Prompt delivery across the country with efficient logistics network',
  },
  {
    icon: <BsShieldCheck />,
    title: 'Advanced Infrastructure',
    description: 'State-of-the-art 2-acre facility ensuring quality, efficiency & timely delivery',
  },
];

const HomePage = () => {
  const [displayLimit, setDisplayLimit] = useState(4);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-rotate carousel images every 10 seconds
  useEffect(() => {
    window.scrollTo(0, 0);
    window.scrollTo(0, 0);
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <MetaTag
        title="SAI Super Pack - Premium Industrial Packaging Solutions | Kraft Boxes, LED Packaging"
        description="Custom eco-friendly industrial packaging solutions. Kraft paper boxes, LED packaging, plastic containers for Food, Electronics, Pharma. 500+ satisfied clients. Free consultation."
        keywords="industrial packaging, kraft boxes, LED packaging, plastic containers, eco-friendly packaging, custom packaging solutions, packaging manufacturer India"
        ogImage="/images/products/home/featured/carousel-2.jpg"
        canonical="https://saisuperpack.in"
      />
      
      {/* Modern Hero Section */}
      <section className="modern-hero">
        <div className="hero-gradient"></div>
        <div className="hero-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
        <Container>
          <Row className="align-items-center min-vh-100">
            <Col lg={6} className="hero-content">
              <div className="hero-badge">✨ Premium Packaging Solutions</div>
              <h1 className="hero-title">
                Protect Your Products,<br />
                <span className="gradient-text">Protect the Planet</span>
              </h1>
              <p className="hero-subtitle">
                Industry-leading packaging solutions with 100% recyclable materials. 
                Trusted by 500+ businesses across India.
              </p>
              <div className="hero-buttons">
                <Link to="/products" className="btn-primary-modern">
                  Explore Products <AiOutlineArrowRight />
                </Link>
                <Link to="/contact" className="btn-secondary-modern">
                  Get Quote
                </Link>
              </div>
              <div className="hero-stats">
                {stats.map((stat, idx) => (
                  <div key={idx} className="stat-item">
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </Col>
            <Col lg={6} className="hero-image">
              <div className="floating-card">
                <img 
                  src={carouselImages[currentImageIndex].src} 
                  alt={carouselImages[currentImageIndex].title}
                  key={currentImageIndex}
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Modern Features Section */}
      <section className="modern-features py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="section-title">Why Industry Leaders Choose Us</h2>
              <p className="section-subtitle">Comprehensive solutions with proven results</p>
            </Col>
          </Row>
          <Row className="g-4">
            {features.map((feature, idx) => (
              <Col md={4} key={idx}>
                <div className="feature-card-modern">
                  <div className="feature-icon-modern">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Resource Links Section */}
      <section className="resource-links-section py-5">
        <Container>
          <Row className="mb-5 text-center">
            <Col lg={8} className="mx-auto">
              <h2 className="section-title mb-3">Browse Our Catalogs & Marketplaces</h2>
              <p className="section-subtitle">Access our complete product catalogs and shop on trusted platforms</p>
            </Col>
          </Row>
          <Row className="g-4">
            {/* PDF Catalog Card */}
            <Col md={6} lg={4}>
              <a 
                href="https://online.fliphtml5.com/gqcm/ypfz/#p=3" 
                target="_blank" 
                rel="noopener noreferrer"
                className="resource-card-link"
              >
                <div className="resource-card">
                  <div className="resource-icon-box catalog">
                    <BsFileEarmarkPdf />
                  </div>
                  <h4 className="resource-title">Complete Product Catalog</h4>
                  <p className="resource-description">View our full range of packaging solutions with detailed specifications</p>
                  <div className="resource-cta">
                    <span>View Catalog</span>
                    <AiOutlineArrowRight />
                  </div>
                </div>
              </a>
            </Col>

            {/* LED TV Catalog Card */}
            <Col md={6} lg={4}>
              <a 
                href="https://www.flipsnack.com/saipackaging/led-tv-packaging-by-sai-papers-products-1n07599zhm.html" 
                target="_blank" 
                rel="noopener noreferrer"
                className="resource-card-link"
              >
                <div className="resource-card">
                  <div className="resource-icon-box led-catalog">
                    <BsRocket />
                  </div>
                  <h4 className="resource-title">LED TV Packaging</h4>
                  <p className="resource-description">Specialized solutions for electronics and television packaging</p>
                  <div className="resource-cta">
                    <span>Explore LED Solutions</span>
                    <AiOutlineArrowRight />
                  </div>
                </div>
              </a>
            </Col>

            {/* IndiaMART Card */}
            <Col md={6} lg={4}>
              <a 
                href="https://www.indiamart.com/saisuperpack/#home" 
                target="_blank" 
                rel="noopener noreferrer"
                className="resource-card-link"
              >
                <div className="resource-card">
                  <div className="resource-icon-box indiamart">
                    <BsGlobe />
                  </div>
                  <h4 className="resource-title">IndiaMART Marketplace</h4>
                  <p className="resource-description">Shop on India's largest B2B marketplace with verified products</p>
                  <div className="resource-cta">
                    <span>Visit IndiaMART</span>
                    <AiOutlineArrowRight />
                  </div>
                </div>
              </a>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Dynamic Products Section */}
      <section className="modern-products py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="section-title">Featured Products</h2>
              <p className="section-subtitle">Explore our comprehensive range of packaging solutions</p>
            </Col>
          </Row>
          <Row className="g-4">
            {allProducts.slice(0, displayLimit).map((product) => (
              <Col md={6} lg={3} key={product.id}>
                <div className="product-card-modern h-100">
                  <div className="product-image-wrapper">
                    <img src={product.image} alt={product.title} className="product-image" />
                    <div className="product-overlay">
                      <Link to="/products" className="product-view-btn">
                        View Details
                      </Link>
                    </div>
                  </div>
                  <div className="product-content">
                    <h4 className="product-title">{product.title}</h4>
                    <p className="product-desc">{product.description}</p>
                    <div className="product-specs">
                      {product.specs.map((spec, idx) => (
                        <span key={idx} className="spec-badge">{spec}</span>
                      ))}
                    </div>
                    <Link to="/contact">
                      <Button 
                        variant="outline-primary" 
                        className="product-btn"
                      >
                        Enquire Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
          {displayLimit < allProducts.length && (
            <Row className="mt-5 text-center">
              <Col>
                <Button 
                  variant="primary" 
                  size="lg"
                  onClick={() => setDisplayLimit(allProducts.length)}
                  className="btn-load-more"
                >
                  View All Products
                </Button>
              </Col>
            </Row>
          )}
        </Container>
      </section>

      {/* Stats/Metrics Section */}
      <section className="metrics-section py-5">
        <Container>
          <Row className="text-center">
            <Col>
              <h2 className="section-title mb-5">Our Track Record</h2>
            </Col>
          </Row>
          <Row className="g-4">
            {[
              { icon: '📦', number: '50K+', text: 'Products Delivered' },
              { icon: '🏢', number: '500+', text: 'Corporate Clients' },
              { icon: '⭐', number: '4.9/5', text: 'Customer Rating' },
              { icon: '🌍', number: '100%', text: 'Eco Materials' },
            ].map((metric, idx) => (
              <Col md={6} lg={3} key={idx}>
                <div className="metric-card">
                  <div className="metric-icon">{metric.icon}</div>
                  <div className="metric-number">{metric.number}</div>
                  <div className="metric-text">{metric.text}</div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Our Partners Section */}
      <section className="our-partners-section py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col lg={12}>
              <h2 className="section-title">Our Partners</h2>
              <p className="section-subtitle">Trusted by industry leaders across automotive, FMCG, and manufacturing sectors</p>
            </Col>
          </Row>
          
          <Row>
            <Col lg={12}>
              <div className="partners-logos-container">
                {[
                  { name: 'Suzuki Motors', logo: '/images/partners/suzuki.png' },
                  { name: 'Honda Motors', logo: '/images/partners/honda.png' },
                  { name: 'Maruti Suzuki', logo: '/images/partners/maruti.png' },
                  { name: 'Hindustan Unilever', logo: '/images/partners/hul.png' },
                  { name: 'ITC Limited', logo: '/images/partners/itc.png' },
                  { name: 'Nestlé India', logo: '/images/partners/nestle.png' },
                ].map((partner, idx) => (
                  <div key={idx} className="partner-logo-item">
                    <div className="partner-logo-wrapper">
                      <img 
                        src={partner.logo} 
                        alt={partner.name}
                        className="partner-logo-image"
                      />
                    </div>
                    <p className="partner-name">{partner.name}</p>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Our Testimonials Section */}
      <section className="py-5" style={{ background: '#f9fafb' }}>
        <Container>
          <h2 className="section-title text-center" style={{ marginBottom: '1rem' }}>Our Testimonials</h2>
          <p className="section-subtitle text-center" style={{ marginBottom: '3rem' }}>What our valued clients have to say</p>
          
          <Row className="g-4">
            <Col md={6} lg={4}>
              <div
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '2.5rem 2rem',
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.3s ease',
                  borderLeft: '4px solid #0056b3',
                  height: '100%',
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
                <div style={{ marginBottom: '1rem', fontSize: '1.3rem', color: '#FFD700' }}>★★★★★</div>
                <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                  "Being one of our key vendors, their team is able to maintain impeccable stock of our running items and are able to deliver within 24 hours of allocation at 3 different locations."
                </p>
                <p style={{ fontSize: '1rem', fontWeight: 700, color: '#212529', marginBottom: '0.25rem', margin: 0 }}>
                  Mobile Phone Manufacturer
                </p>
                <p style={{ fontSize: '0.85rem', color: '#0056b3', fontWeight: 600 }}>
                  Samsung, Vivo, Oppo & many more
                </p>
              </div>
            </Col>

            <Col md={6} lg={4}>
              <div
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '2.5rem 2rem',
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.3s ease',
                  borderLeft: '4px solid #28a745',
                  height: '100%',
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
                <div style={{ marginBottom: '1rem', fontSize: '1.3rem', color: '#FFD700' }}>★★★★★</div>
                <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                  "100% recyclable products with our guarantee of safe and tested assured performance of our products which comply with international authoritative standards."
                </p>
                <p style={{ fontSize: '1rem', fontWeight: 700, color: '#212529', marginBottom: '0.25rem', margin: 0 }}>
                  Quality Assured
                </p>
                <p style={{ fontSize: '0.85rem', color: '#28a745', fontWeight: 600 }}>
                  International Standard Compliance
                </p>
              </div>
            </Col>

            <Col md={6} lg={4}>
              <div
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '2.5rem 2rem',
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.3s ease',
                  borderLeft: '4px solid #fd7e14',
                  height: '100%',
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
                <div style={{ marginBottom: '1rem', fontSize: '1.3rem', color: '#FFD700' }}>★★★★★</div>
                <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                  "The team at Sai Super Pack has been our key vendor for PP Boxes & bins, and their dedicated work ethic has always ensured our continuous timely supply."
                </p>
                <p style={{ fontSize: '1rem', fontWeight: 700, color: '#212529', marginBottom: '0.25rem', margin: 0 }}>
                  Automobile Tier 1 Vendor
                </p>
                <p style={{ fontSize: '0.85rem', color: '#fd7e14', fontWeight: 600 }}>
                  Suzuki, Honda & many more OEMs
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Link to Accolades Page */}
      <section className="accolades-link-section py-5">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto text-center">
              <h2 className="section-title">Our Accolades & Certifications</h2>
              <p className="section-subtitle mb-4">
                Explore our complete collection of awards and certifications that showcase our commitment to excellence
              </p>
              <Link to="/accolades" className="btn-cta-primary">
                View All Accolades <AiOutlineArrowRight />
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="modern-cta py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={8}>
              <h2 className="cta-title">Ready to Upgrade Your Packaging?</h2>
              <p className="cta-subtitle">
                Join 500+ businesses that trust us for their packaging needs. 
                Get a free consultation from our experts today.
              </p>
            </Col>
            <Col lg={4} className="text-end">
              <Link to="/contact" className="btn-cta-primary">
                Get Free Quote <AiOutlineArrowRight />
              </Link>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default HomePage;
