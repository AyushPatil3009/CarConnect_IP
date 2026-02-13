import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './AboutUsPage.css'; 
import about from '../assets/about.jpg'; 

const AboutUsPage = () => {
  return (
    <div className="about-us-page py-5">
      <Container>
        <h1 className="text-center mb-5 fw-bold text-dark">Our Team and Vission</h1>
        <Card className="p-4 shadow-sm border-0 about-us-card">
          <Row className="align-items-center">
            {/* Image Section */}
            <Col lg={6} className="mb-4 mb-lg-0">
              <img
              src={`${about}`}
                alt="Our Team"
                className="img-fluid rounded shadow"
              />
            </Col>

            {/* Content Section */}
            <Col lg={6}>
              <h2 className="fw-bold mb-3">About CarConnect</h2>
              <p className="lead text-dark">
                At CarConnect, we believe in making the process of buying and selling cars as simple and transparent as possible.
                Our mission is to connect local buyers and sellers, building a trusted community where every transaction is secure and seamless.
              </p>
              <p className="text-muted">
                Founded on the principle of "Local Deals, Trusted Wheels," we are committed to providing a platform that is not only easy to use but also reliable. We offer a wide selection of verified cars and a dedicated support team to assist you every step of the way.
              </p>
              <p className="text-muted">
                Whether you're looking for your first car or selling a cherished vehicle, CarConnect is your trusted partner.
              </p>
            </Col>
          </Row>
        </Card>
      </Container>
    </div>
  );
};

export default AboutUsPage;
