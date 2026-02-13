import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import {FaHandshake, FaCarSide } from 'react-icons/fa'; 
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import './WhyChooseUs.css'; 
const WhyChooseUs = () => {
  return (
    <div className="why-choose-us py-5">
      <Container>
        <h2 className="text-center mb-5 fw-bold text-dark">Why Choose CarConnect?</h2>
        <Row className="text-center">
          
          {/* Card 1: Trusted Sellers */}
          <Col md={4} className="mb-4">
            <Card className="h-100 p-4 border-0 shadow-sm why-us-card">
              <div className="card-icon mx-auto mb-3">
                <FaHandshake size={50} color="#E03A3E" />
              </div>
              <Card.Body>
                <Card.Title className="fw-bold mb-3">Trusted Sellers</Card.Title>
                <Card.Text className="text-muted">
                  We verify every seller to ensure a transparent and secure buying experience.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 2: Wide Selection */}
          <Col md={4} className="mb-4">
            <Card className="h-100 p-4 border-0 shadow-sm why-us-card">
              <div className="card-icon mx-auto mb-3">
                <FaCarSide size={50} color="#E03A3E" />
              </div>
              <Card.Body>
                <Card.Title className="fw-bold mb-3">Wide Selection</Card.Title>
                <Card.Text className="text-muted">
                  Browse a massive collection of new and pre-owned cars from various brands.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 3: Secure & Safe */}
          <Col md={4} className="mb-4">
            <Card className="h-100 p-4 border-0 shadow-sm why-us-card">
              <div className="card-icon mx-auto mb-3">
                {/* Use the imported Material UI icon component */}
                <VerifiedUserIcon sx={{ fontSize: 50, color: '#E03A3E' }} />
                {/* The sx prop is a quick way to add custom styling, such as fontSize and color */}
              </div>
              <Card.Body>
                <Card.Title className="fw-bold mb-3">Secure & Safe</Card.Title>
                <Card.Text className="text-muted">
                  Your transactions and personal information are protected with industry-leading security.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default WhyChooseUs;

// cons: We're using react-icons for professional vector icons. You'll need to install this library first by running npm install react-icons.

// Structure: We use Card components to group the icons, titles, and text for a clean, uniform look.

// Styling: We've used a mix of Bootstrap classes (text-center, shadow-sm, border-0) and custom classes (why-us-card) for our animations.