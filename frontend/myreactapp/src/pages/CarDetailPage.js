import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Spinner, Button, Modal, Form, Alert } from 'react-bootstrap';
import axios from 'axios';
import './CarDetailPage.css';

import { FaCalendarAlt, FaEnvelope ,FaCogs} from 'react-icons/fa'; 
import { FaChevronLeft,FaGasPump,FaCar, FaGaugeHigh,FaUser,FaLocationDot  } from 'react-icons/fa6';
import { AuthContext } from '../context/AuthContext';

const CarDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [car, setCar] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showContactModal, setShowContactModal] = useState(false);
    const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
    const [contactMessage, setContactMessage] = useState(null);
    const [contactLoading, setContactLoading] = useState(false);
    const { auth } = useContext(AuthContext);

    useEffect(() => {
        const fetchCar = async () => {
            try {
                const response = await axios.get(`http://localhost:8000/api/cars/${id}/`);
                setCar(response.data);
            } catch (error) {
                console.error('Error fetching car details:', error);
                setCar(null);
            }
            setLoading(false);
        };
        fetchCar();
    }, [id]);

    const handleFormChange = (e) => {
        setContactForm({ ...contactForm, [e.target.name]: e.target.value });
    };

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        setContactLoading(true);
        try {
            // Send data to the backend contact seller endpoint
            const response = await axios.post(`http://localhost:8000/api/cars/${id}/contact/`, {
                sender_name: contactForm.name,
                sender_email: contactForm.email,
                message_content: contactForm.message,
            });

            if (response.status === 201) {
                setContactMessage({ type: 'success', text: 'Your message has been sent to the seller successfully!' });
                setContactForm({ name: '', email: '', message: '' }); 
            } else {
                setContactMessage({ type: 'danger', text: 'Failed to send message. Please try again.' });
            }
            
            // Auto-hide modal and message after a delay
            setTimeout(() => {
                setShowContactModal(false);
                setContactMessage(null);
            }, 3000); 

        } catch (error) {
            console.error('Failed to send message:', error);
            console.error('Backend Error Response:', error.response);
            const errorMessage = error.response && error.response.data && error.response.data.detail
                ? error.response.data.detail
                : 'Failed to send your message. Please try again.';
            setContactMessage({ type: 'danger', text: errorMessage });
        }
        setContactLoading(false);
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '70vh' }}>
                <Spinner animation="border" variant="danger" />
            </div>
        );
    }

    if (!car) {
        return (
            <Container className="my-5 text-center">
                <h3>Oops! Car not found.</h3>
                <p className="text-muted">The car you're looking for might not exist or has been sold.</p>
                <Button variant="danger" onClick={() => navigate(-1)} className="mt-4 rounded-pill px-4 py-2">
                    <FaChevronLeft className="me-2" />Go Back
                </Button>
            </Container>
        );
    }
    
    const imageUrl = car.image.startsWith('http') 
        ? car.image 
        : `http://localhost:8000${car.image}`;

    return (
        <div className="car-detail-page py-5">
            <Container>
                <Button variant="outline-dark" onClick={() => navigate(-1)} className="mb-5 rounded-pill">
                    <FaChevronLeft className="me-2" />Go Back
                </Button>
                <Card className="shadow-sm border-0">
                    <Row className="g-0"> {/* g-0 removes gutter between columns for direct contact */}
                        {/* Image Section */}
                        <Col lg={7}>
                            <div className="car-image-container"> {/* New image container */}
                                <Card.Img variant="top" src={imageUrl} className="car-detail-img" />
                            </div>
                        </Col>

                        {/* Details Section */}
                        <Col lg={5} className="d-flex flex-column car-detail-info"> {/* Added car-detail-info class */}
                            <h1 className="fw-bold">{car.make} {car.model}</h1>
                            <h2 className="text-danger fw-bold">Rs.{parseFloat(car.price).toLocaleString()}</h2>
                            <hr />
                            
                            {/* Structured Details Grid */}
                            <div className="car-spec-grid">
                                <div className="car-spec-item">
                                    <FaCalendarAlt className="icon" /> Year:<span>{car.year}</span>
                                </div>
                                <div className="car-spec-item">
                                    <FaGaugeHigh className="icon" /> Mileage:<span>{car.mileage} km</span>
                                </div>
                                <div className="car-spec-item">
                                    <FaUser className="icon" /> Owner:<span>{car.owner_number}</span>
                                </div>
                                <div className="car-spec-item">
                                    <FaGasPump className="icon" /> Fuel:<span>{car.fuel_type}</span>
                                </div>
                                <div className="car-spec-item">
                                    <FaCogs className="icon" /> Transmission:<span>{car.transmission}</span>
                                </div>
                                <div className="car-spec-item">
                                    <FaCar className="icon"/> Body Type:<span>{car.body_type}</span>
                                </div>
                                <div className="car-spec-item">
                                    <FaLocationDot className="icon" /> City:<span>{car.city}</span>
                                </div>
                            </div>

                            <p className="lead">{car.description}</p>
                            
                            {auth.user && auth.user.id === car.owner ? (
                                <Button variant="success" className="rounded-pill px-5 py-3 mt-auto" disabled>
                                    This is Your Listing
                                </Button>
                            ) : (
                                <Button 
                                    variant="danger" 
                                    onClick={() => setShowContactModal(true)} 
                                    className="rounded-pill px-5 py-3 mt-auto" // mt-auto pushes button to bottom
                                >
                                    <FaEnvelope className="me-2" />Contact Seller
                                </Button>
                            )}
                        </Col>
                    </Row>
                </Card>
            </Container>

            {/* Contact Seller Modal */}
            <Modal show={showContactModal} onHide={() => setShowContactModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Contact Seller</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleContactSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Your Name</Form.Label>
                            <Form.Control type="text" name="name" value={contactForm.name} onChange={handleFormChange} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Your Email address</Form.Label>
                            <Form.Control type="email" name="email" value={contactForm.email} onChange={handleFormChange} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Message</Form.Label>
                            <Form.Control as="textarea" rows={5} name="message" value={contactForm.message} onChange={handleFormChange} required placeholder={`Hi, I'm interested in your ${car?.make} ${car?.model} and would like to know more details. Please contact me at...`} />
                        </Form.Group>
                        {contactMessage && <Alert variant={contactMessage.type} className="mt-3">{contactMessage.text}</Alert>}
                        <Button variant="danger" type="submit" className="w-100 rounded-pill" disabled={contactLoading}>
                            {contactLoading ? (
                                <>
                                    <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" />
                                    Sending...
                                </>
                            ) : (
                                'Send Message'
                            )}
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </div>
    );
};

export default CarDetailPage;


// useParams: This hook dynamically grabs the car's ID from the URL (/car/1).

// useState and useEffect: These hooks fetch the car's data from your Django API based on the ID.

// Modal and Form: A simple modal and form are included for the "Contact Seller" functionality, making the page interactive without a page reload.