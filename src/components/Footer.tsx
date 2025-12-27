import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { BsFacebook, BsLinkedin, BsInstagram, BsTwitter, BsWhatsapp } from 'react-icons/bs';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-5 mt-auto">
      <Container>
        <Row className="mb-4">
          <Col md={4} className="mb-4 mb-md-0">
            <h5 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' }}>About SAI Super Pack</h5>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: '#ccc' }}>
              Leading provider of customizable, eco-friendly industrial packaging solutions. With nearly two decades of expertise, we serve 500+ clients across India with premium quality and on-time delivery.
            </p>
          </Col>
          <Col md={4} className="mb-4 mb-md-0">
            <h5 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' }}>Quick Links</h5>
            <ul className="list-unstyled" style={{ fontSize: '0.9rem' }}>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/" className="text-light text-decoration-none" style={{ color: '#ccc' }}>Home</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/about" className="text-light text-decoration-none" style={{ color: '#ccc' }}>What we do</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/products" className="text-light text-decoration-none" style={{ color: '#ccc' }}>Products</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/companyProfile" className="text-light text-decoration-none" style={{ color: '#ccc' }}>Company Profile</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/accolades" className="text-light text-decoration-none" style={{ color: '#ccc' }}>Accolades</Link></li>
              <li><Link to="/contact" className="text-light text-decoration-none" style={{ color: '#ccc' }}>Contact US</Link></li>
            </ul>
          </Col>
          <Col md={4}>
            <h5 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' }}>Contact Info</h5>
            <ul className="list-unstyled" style={{ fontSize: '0.9rem', color: '#ccc' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Headquarters & Factory:</strong></li>
              <li style={{ marginBottom: '0.75rem' }}>J-30, Site-C, Surajpur Industrial Area, Greater Noida - 201306, UP</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Sanand Unit:</strong></li>
              <li style={{ marginBottom: '0.75rem' }}>Vill Vasodara, Ahmedabad, Gujarat 382110</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Phone:</strong> <a href="tel:+919810726463" className="text-light text-decoration-none" style={{ color: '#0056b3' }}>+91 9810726463</a></li>
              <li><strong>Email:</strong> <a href="mailto:contact@saisuperpack.in" className="text-light text-decoration-none" style={{ color: '#0056b3' }}>contact@saisuperpack.in</a></li>
            </ul>
          </Col>
        </Row>

        <Row className="py-4" style={{ borderTop: '1px solid #444' }}>
          <Col md={6} className="mb-3 mb-md-0">
            <h6 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.75rem' }}>Follow Us</h6>
            <div style={{ display: 'flex', gap: '1rem', fontSize: '1.5rem' }}>
              <a href="https://www.facebook.com/profile.php?id=100079658515735" target="_blank" rel="noopener noreferrer" className="text-light text-decoration-none" style={{ color: '#ccc', transition: 'color 0.3s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#1877f2')} onMouseLeave={(e) => (e.currentTarget.style.color = '#ccc')} title="Follow on Facebook">
                <BsFacebook />
              </a>
              <a href="https://www.linkedin.com/company/sai-super-pack/" target="_blank" rel="noopener noreferrer" className="text-light text-decoration-none" style={{ color: '#ccc', transition: 'color 0.3s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#0a66c2')} onMouseLeave={(e) => (e.currentTarget.style.color = '#ccc')} title="Follow on LinkedIn">
                <BsLinkedin />
              </a>
              <a href="https://wa.me/919810726463" target="_blank" rel="noopener noreferrer" className="text-light text-decoration-none" style={{ color: '#ccc', transition: 'color 0.3s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#25d366')} onMouseLeave={(e) => (e.currentTarget.style.color = '#ccc')} title="Chat on WhatsApp">
                <BsWhatsapp />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-light text-decoration-none" style={{ color: '#ccc', transition: 'color 0.3s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#e4405f')} onMouseLeave={(e) => (e.currentTarget.style.color = '#ccc')} title="Follow on Instagram">
                <BsInstagram />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-light text-decoration-none" style={{ color: '#ccc', transition: 'color 0.3s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#1da1f2')} onMouseLeave={(e) => (e.currentTarget.style.color = '#ccc')} title="Follow on Twitter">
                <BsTwitter />
              </a>
            </div>
          </Col>
          <Col md={6}>
            <div style={{ textAlign: 'right', fontSize: '0.85rem', color: '#999' }}>
              <Link to="/privacy-policy" className="text-light text-decoration-none" style={{ color: '#ccc', marginRight: '1.5rem' }}>Privacy Policy</Link>
              <Link to="/terms-and-conditions" className="text-light text-decoration-none" style={{ color: '#ccc' }}>Terms & Conditions</Link>
            </div>
          </Col>
        </Row>

        <Row className="mt-3">
          <Col className="text-center">
            <p className="mb-0" style={{ fontSize: '0.85rem', color: '#999' }}>&copy; {new Date().getFullYear()} SAI Super Pack. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
