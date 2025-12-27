import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar as BsNavbar, Nav, Container } from 'react-bootstrap';
import Logo from './Logo';

const Navbar = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <BsNavbar bg="light" expand="lg" fixed="top" expanded={expanded} className="navbar-shadow">
      <Container>
        <BsNavbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          <Logo size={70} />
        </BsNavbar.Brand>
        <BsNavbar.Toggle
          aria-controls="basic-navbar-nav"
          onClick={() => setExpanded(!expanded)}
        />
        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" onClick={() => setExpanded(false)}>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/about" onClick={() => setExpanded(false)}>
              What we do
            </Nav.Link>
            <Nav.Link as={Link} to="/products" onClick={() => setExpanded(false)}>
              Products
            </Nav.Link>
            <Nav.Link as={Link} to="/industries" onClick={() => setExpanded(false)}>
              Industries
            </Nav.Link>
            <Nav.Link as={Link} to="/companyProfile" onClick={() => setExpanded(false)}>
              Company Profile
            </Nav.Link>
            <Nav.Link as={Link} to="/leadership" onClick={() => setExpanded(false)}>
              Leadership
            </Nav.Link>
            <Nav.Link as={Link} to="/contact" onClick={() => setExpanded(false)}>
              Contact US
            </Nav.Link>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;
