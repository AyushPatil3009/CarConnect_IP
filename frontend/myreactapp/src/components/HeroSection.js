import React from 'react';
import { Container, Row, Col, Button, Form } from 'react-bootstrap';
import './HeroSection.css';
import heroBackground from '../assets/35902.jpg'; // Import the image here

const HeroSection = () => {
  return (
    // Use the imported image in the style attribute
    <div className="hero-section text-center text-white d-flex align-items-center" style={{ backgroundImage: `url(${heroBackground})` }}>
      <div className="hero-overlay"></div>

      <Container className="position-relative z-1 py-5 px-4">
        <Row className="justify-content-center">
          <Col md={10}>
            <h1 className="display-2 fw-bold text-uppercase mb-3 hero-headline">
              {/* Local Deals. Trusted Wheels. */}GET YOUR DREAM CAR!
            </h1>
            <p className="lead fw-light mb-5 hero-tagline">
              Explore thousands of verified new and used cars from trusted sellers.
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HeroSection;