import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaAd, FaUserFriends, FaCheckCircle } from 'react-icons/fa'; // Icons for the steps
import './HowItWorks.css'; // Custom CSS for styling and animations

const HowItWorks = () => {
  return (
    <div className="how-it-works py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5 fw-bold text-dark">How It Works</h2>
        <Row className="text-center">

          {/* Step 1: Post Your Ad */}
          <Col md={4} className="mb-4">
            <Card className="h-100 p-4 border-0 shadow-sm how-it-works-card">
              <div className="card-icon mx-auto mb-3">
                <FaAd size={50} color="#E03A3E" />
              </div>
              <Card.Body>
                <Card.Title className="fw-bold mb-3">Post Your Ad</Card.Title>
                <Card.Text className="text-muted">
                  Create a detailed listing for your car in just a few simple steps.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          {/* Step 2: Connect with Buyers */}
          <Col md={4} className="mb-4">
            <Card className="h-100 p-4 border-0 shadow-sm how-it-works-card">
              <div className="card-icon mx-auto mb-3">
                <FaUserFriends size={50} color="#E03A3E" />
              </div>
              <Card.Body>
                <Card.Title className="fw-bold mb-3">Connect with Buyers</Card.Title>
                <Card.Text className="text-muted">
                  Chat with interested buyers and negotiate the best price.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          {/* Step 3: Sell Your Car */}
          <Col md={4} className="mb-4">
            <Card className="h-100 p-4 border-0 shadow-sm how-it-works-card">
              <div className="card-icon mx-auto mb-3">
                <FaCheckCircle size={50} color="#E03A3E" />
              </div>
              <Card.Body>
                <Card.Title className="fw-bold mb-3">Sell Your Car</Card.Title>
                <Card.Text className="text-muted">
                  Complete the transaction safely and securely on our platform.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HowItWorks;