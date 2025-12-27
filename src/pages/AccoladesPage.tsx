import { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { BsCheckCircle, BsX } from 'react-icons/bs';
import MetaTag from '../components/MetaTag';

// Accolades and certifications with all available images
const accolades = [
  {
    id: 'award-1',
    title: 'Industry Excellence Award',
    description: 'Recognized for outstanding contributions to sustainable packaging innovation',
    image: '/images/products/award1.jpg',
  },
  {
    id: 'award-2',
    title: 'Quality Recognition',
    description: 'Excellence in maintaining highest quality standards across all products',
    image: '/images/products/award2.jpg',
  },
  {
    id: 'award-3',
    title: 'Innovation Award',
    description: 'Leadership in developing eco-friendly packaging solutions',
    image: '/images/products/award3.jpg',
  },
  {
    id: 'iso',
    title: 'ISO 9001:2015 Certified',
    description: 'Quality Management System - International Standards Organization',
    image: '/images/products/iso.png',
  },
  {
    id: 'toi-sme',
    title: 'MSME Recognized Enterprise',
    description: 'Government-recognized Micro, Small & Medium Enterprise',
    image: '/images/products/TOI-SME Icons1-3.jpg',
  },
];

const AccoladesPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <>
      <MetaTag
        title="Awards & Accolades - SAI Super Pack | ISO Certified, Industry Recognition"
        description="SAI Super Pack achievements - ISO 9001:2015 certified, Industry Excellence Award, MSME recognized enterprise. Trusted by 500+ clients."
        keywords="awards, accolades, ISO certification, industry recognition, quality certifications, SAI Super Pack achievements"
        ogImage="/images/products/award1.jpg"
        canonical="https://saisuperpack.in/accolades"
      />
      
      {/* Hero Section */}
      <section className="accolades-hero py-5">
        <Container>
          <Row className="align-items-center py-5">
            <Col lg={12} className="text-center">
              <div className="accolades-badge">🏆 Our Achievements</div>
              <h1 className="accolades-hero-title">
                Awards & Certifications
              </h1>
              <p className="accolades-hero-subtitle">
                Industry recognition and certifications validating our commitment to excellence, quality, and sustainable packaging
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Grid Layout Section */}
      <section className="accolades-grid-section py-5">
        <Container>
          <Row className="g-4">
            {accolades.map((accolade, index) => (
              <Col md={index < 2 ? 12 : 6} lg={index < 2 ? 6 : 4} key={accolade.id}>
                <div 
                  className={`accolade-card ${index < 2 ? 'featured-card' : ''} ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                >
                  <div className="accolade-card-image">
                    <img 
                      src={accolade.image} 
                      alt={accolade.title}
                      onClick={() => setSelectedImage(accolade.image)}
                      style={{ cursor: 'pointer' }}
                    />
                  </div>
                  <div className="accolade-card-content">
                    <h3>{accolade.title}</h3>
                    <p>{accolade.description}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Impact Stats Section */}
      <section className="accolades-impact-section py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col lg={12}>
              <h2 className="impact-section-title">Our Impact & Excellence</h2>
              <p className="impact-section-subtitle">Measurable results that reflect our commitment</p>
            </Col>
          </Row>
          <Row className="g-4">
            {[
              { number: '10+', label: 'Years of Excellence', icon: true },
              { number: '500+', label: 'Satisfied Clients', icon: true },
              { number: '50k+', label: 'Orders Delivered', icon: true },
              { number: '100%', label: 'Recyclable Materials', icon: true },
            ].map((stat, idx) => (
              <Col md={6} lg={3} key={idx}>
                <div className="stat-card">
                  {stat.icon && <BsCheckCircle className="stat-icon" />}
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Certifications Info */}
      <section className="accolades-info-section py-5">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto">
              <div className="certifications-info">
                <h2>What These Accolades Represent</h2>
                <p>
                  Our certifications and awards are more than just recognition—they represent our unwavering commitment to quality, innovation, and sustainable practices in the packaging industry.
                </p>
                <div className="certifications-list">
                  <div className="cert-item">
                    <BsCheckCircle className="cert-icon" />
                    <div>
                      <h4>ISO 9001:2015 Certification</h4>
                      <p>Quality Management System - ensuring consistent excellence in all processes</p>
                    </div>
                  </div>
                  <div className="cert-item">
                    <BsCheckCircle className="cert-icon" />
                    <div>
                      <h4>MSME Recognition</h4>
                      <p>Government-recognized status supporting economic growth and employment</p>
                    </div>
                  </div>
                  <div className="cert-item">
                    <BsCheckCircle className="cert-icon" />
                    <div>
                      <h4>Industry Awards</h4>
                      <p>Recognition for innovation and excellence in sustainable packaging</p>
                    </div>
                  </div>
                  <div className="cert-item">
                    <BsCheckCircle className="cert-icon" />
                    <div>
                      <h4>100% Recyclable Materials</h4>
                      <p>Commitment to environmental sustainability and circular economy</p>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Image Lightbox Modal */}
      {selectedImage && (
        <div className="image-lightbox" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
            >
              <BsX />
            </button>
            <img src={selectedImage} alt="Enlarged view" />
          </div>
        </div>
      )}
    </>
  );
};

export default AccoladesPage;
