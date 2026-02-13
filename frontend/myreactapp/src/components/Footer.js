import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5">
      <Container>
        <Row>
          {/* Company Info */}
          <Col md={4} className="mb-4">
            <h5 className="fw-bold mb-3">CarConnect</h5>
            <p className="text-white">Local Deals. Trusted Wheels.</p>
            <p className="text-white">Your premier platform for buying and selling cars.</p>
          </Col>

          {/* Quick Links */}
          <Col md={4} className="mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/buy-car" className="text-white text-decoration-none footer-link">Buy a Car</a></li>
              <li><a href="/sell-car" className="text-white text-decoration-none footer-link">Sell a Car</a></li>
              <li><a href="/about-us" className="text-white text-decoration-none footer-link">About Us</a></li>
              <li><a href="/contact-us" className="text-white text-decoration-none footer-link">Contact Us</a></li>
            </ul>
          </Col>

          {/* Social Media */}
          <Col md={4} className="mb-4">
            <h5 className="fw-bold mb-3">Connect with Us</h5>
            <div className="d-flex social-icons">
              <a href="https://www.facebook.com/" className="text-white me-3 footer-icon-link"><FaFacebookF size={20} /></a>
              <a href="https://x.com/" className="text-white me-3 footer-icon-link"><FaTwitter size={20} /></a>
              <a href="https://www.instagram.com/" className="text-white me-3 footer-icon-link"><FaInstagram size={20} /></a>
            </div>
          </Col>
        </Row>
        <hr className="my-4 border-secondary" />
        <p className="text-center text-white mb-0">© 2023 CarConnect. All rights reserved.</p>
      </Container>
    </footer>
  );
};

export default Footer;

// Styling: The bg-dark and text-white classes from Bootstrap give it a clean, dark look.

// Links: We're using standard <a> tags with text-muted to make the links a lighter color.

// Icons: We're reusing react-icons for the social media icons.