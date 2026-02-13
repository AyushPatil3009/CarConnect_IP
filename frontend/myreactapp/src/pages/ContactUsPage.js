// ContactUsPage.js
import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap'; // Added Spinner
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'; // Added social icons
import './ContactUsPage.css'; // Custom CSS for styling

const ContactUsPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [message, setMessage] = useState(null); // For success/error messages
    const [loading, setLoading] = useState(false); // New state for loading

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); // Set loading to true when submission starts
        setMessage(null); // Clear previous messages

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate 1.5 second delay
            
            // In a real application, you would send formData to your backend here
            // const response = await axios.post('/api/contact', formData);
            // if (response.status === 200) {
            setMessage({ type: 'success', text: 'Thank you for your message! We will get back to you shortly.' });
            setFormData({ name: '', email: '', message: '' }); // Clear form on success
            // } else {
            //     setMessage({ type: 'danger', text: 'Failed to send message. Please try again later.' });
            // }

            console.log('Form submitted:', formData);

        } catch (error) {
            console.error('Submission error:', error);
            setMessage({ type: 'danger', text: 'There was an error sending your message. Please try again.' });
        } finally {
            setLoading(false); // Set loading to false after submission (success or failure)
        }
    };

    return (
        <div className="contact-us-page">
            {/* Hero Section */}
            <div className="contact-hero py-5 text-center text-white">
                <Container>
                    <h1 className="display-4 fw-bold mb-3">Reach Out to Us</h1>
                    <p className="lead">We'd love to hear from you! Send us a message or find us on social media.</p>
                </Container>
            </div>

            <Container className="py-5">
                <h2 className="text-center mb-5 fw-bold text-dark">Get in Touch</h2>
                <Card className="shadow-lg border-0 p-4 mb-5 contact-main-card"> {/* Added contact-main-card for specific styling */}
                    <Row className="g-4"> {/* Added g-4 for consistent gutter spacing */}
                        {/* Contact Info Section */}
                        <Col lg={4}>
                            <Card className="h-100 border-0 text-white contact-info-card p-4 rounded-3">
                                <h3 className="fw-bold mb-4">Contact Information</h3>
                                <div className="mb-3 d-flex align-items-center"> {/* Added d-flex and align-items-center */}
                                    <FaMapMarkerAlt className="me-3 fs-4" /> {/* Increased icon size */}
                                    <span>123 CarConnect Street, Auto City, 38001</span>
                                </div>
                                <div className="mb-3 d-flex align-items-center">
                                    <FaPhone className="me-3 fs-4" />
                                    <span>+91 9876543210</span>
                                </div>
                                <div className="mb-4 d-flex align-items-center">
                                    <FaEnvelope className="me-3 fs-4" />
                                    <span>support@carconnect.com</span>
                                </div>

                                <h4 className="fw-bold mb-3 mt-4">Connect With Us</h4> {/* New heading */}
                                <div className="social-icons">
                                    <a href="#" className="text-white me-3 fs-3"><FaFacebook /></a>
                                    <a href="#" className="text-white me-3 fs-3"><FaTwitter /></a>
                                    <a href="#" className="text-white me-3 fs-3"><FaInstagram /></a>
                                    <a href="#" className="text-white fs-3"><FaLinkedin /></a>
                                </div>
                            </Card>
                        </Col>

                        {/* Contact Form Section */}
                        <Col lg={8}>
                            <Card className="h-100 border-0 p-4 rounded-3 contact-form-card">
                                <Card.Body>
                                    <h3 className="fw-bold mb-4">Send Us a Message</h3>
                                    <Form onSubmit={handleSubmit}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Your Name</Form.Label>
                                            <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required disabled={loading} /> {/* Disable when loading */}
                                        </Form.Group>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Email address</Form.Label>
                                            <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} required disabled={loading} />
                                        </Form.Group>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Your Message</Form.Label>
                                            <Form.Control as="textarea" rows={5} name="message" value={formData.message} onChange={handleChange} required disabled={loading} /> {/* Increased rows, disabled when loading */}
                                        </Form.Group>
                                        <Button variant="danger" type="submit" className="w-100 rounded-pill py-2" disabled={loading}>
                                            {loading ? (
                                                <>
                                                    <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" />
                                                    Sending...
                                                </>
                                            ) : (
                                                'Send Message'
                                            )}
                                        </Button>
                                    </Form>
                                    {message && <Alert variant={message.type} className="mt-4 text-center">{message.text}</Alert>}
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Card>

                {/* Map Section */}
                {/* <div className="map-section text-center mb-5">
                    <h2 className="fw-bold mb-4">Find Us On The Map</h2>
                    <div className="map-placeholder rounded-3 shadow-sm">
                        Placeholder for an embedded map (e.g., Google Maps iframe)
                        <p className="text-muted pt-5">Map integration would go here (e.g., Google Maps iframe)</p>
                        <p className="text-muted">Currently a placeholder.</p>
                    </div>
                </div> */}

                {/* Optional: Call to Action / FAQ link section */}
                <div className="text-center py-4">
                    <p className="lead">Have more questions? Visit our <a href="/faq" className="text-danger fw-bold text-decoration-none">FAQ Page</a> or give us a call!</p>
                </div>
            </Container>
        </div>
    );
};

export default ContactUsPage;