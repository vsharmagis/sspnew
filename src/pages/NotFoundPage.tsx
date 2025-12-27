import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { BsArrowLeft, BsHouse } from 'react-icons/bs';
import './NotFoundPage.css';

const NotFoundPage = () => {
  return (
    <div className="not-found-page d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 90px)' }}>
      <Container>
        <Row className="justify-content-center">
          <Col lg={8} md={10} className="text-center">
            {/* 404 Error Code */}
            <div className="error-code-section mb-4">
              <h1 className="display-1 fw-bold text-primary">404</h1>
              <p className="display-6 fw-bold">Page Not Found</p>
            </div>

            {/* Error Message */}
            <div className="error-message mb-5">
              <p className="lead text-muted">
                Sorry! The page you're looking for doesn't exist or has been moved. It might be that the address is incorrect or the page has been removed.
              </p>
            </div>

            {/* Illustration */}
            <div className="error-illustration mb-5">
              <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="100" r="80" fill="#f0f0f0" stroke="#0056b3" strokeWidth="2" />
                <path
                  d="M70 80C70 70 75 60 85 60C95 60 100 70 100 80"
                  stroke="#0056b3"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M100 80C100 70 105 60 115 60C125 60 130 70 130 80"
                  stroke="#0056b3"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                <circle cx="80" cy="90" r="5" fill="#0056b3" />
                <circle cx="120" cy="90" r="5" fill="#0056b3" />
                <path
                  d="M80 110Q100 120 120 110"
                  stroke="#0056b3"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Suggested Actions */}
            <div className="suggested-actions mb-5">
              <h5 className="fw-bold mb-4">What would you like to do?</h5>
              
              <Row className="g-3 justify-content-center">
                <Col xs={12} sm={6} md={4}>
                  <Link to="/" className="text-decoration-none">
                    <Button variant="primary" className="w-100" size="lg">
                      <BsHouse className="me-2" />
                      Go to Home
                    </Button>
                  </Link>
                </Col>

                <Col xs={12} sm={6} md={4}>
                  <Link to="/products" className="text-decoration-none">
                    <Button variant="outline-primary" className="w-100" size="lg">
                      <BsArrowLeft className="me-2" />
                      Browse Products
                    </Button>
                  </Link>
                </Col>

                <Col xs={12} sm={6} md={4}>
                  <Link to="/contact" className="text-decoration-none">
                    <Button variant="outline-primary" className="w-100" size="lg">
                      Contact Support
                    </Button>
                  </Link>
                </Col>
              </Row>
            </div>

            {/* Helpful Links */}
            <div className="helpful-links">
              <h6 className="fw-bold mb-3">Quick Links</h6>
              <Row className="justify-content-center">
                <Col xs="auto">
                  <Link to="/" className="text-decoration-none me-3 me-md-4">
                    Home
                  </Link>
                </Col>
                <Col xs="auto">
                  <Link to="/about" className="text-decoration-none me-3 me-md-4">
                    What We Do
                  </Link>
                </Col>
                <Col xs="auto">
                  <Link to="/products" className="text-decoration-none me-3 me-md-4">
                    Products
                  </Link>
                </Col>
                <Col xs="auto">
                  <Link to="/companyProfile" className="text-decoration-none me-3 me-md-4">
                    Company Profile
                  </Link>
                </Col>
                <Col xs="auto">
                  <Link to="/contact" className="text-decoration-none">
                    Contact
                  </Link>
                </Col>
              </Row>
            </div>

            {/* Contact Info */}
            <div className="contact-section mt-5 pt-4 border-top">
              <p className="text-muted">
                Having trouble? Contact our support team at{' '}
                <a href="mailto:contact@saisuperpack.in" className="text-primary text-decoration-none">
                  contact@saisuperpack.in
                </a>{' '}
                or call{' '}
                <a href="tel:+919810726463" className="text-primary text-decoration-none">
                  +91 9810726463
                </a>
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default NotFoundPage;
