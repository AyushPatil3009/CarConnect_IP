import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Card, Spinner, Button, Alert, Badge } from 'react-bootstrap';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom'; // For potential future links back to car detail or dashboard
import { FaChevronLeft } from 'react-icons/fa6'; // Using Font Awesome 6 icons
import './MyMessagesPage.css'; // NEW: Import the custom CSS file


const MyMessagesPage = () => {
    const { auth } = useContext(AuthContext);
    const [messages, setMessages] = useState([]);
    const [messagesLoading, setMessagesLoading] = useState(true);
    const [messageStatus, setMessageStatus] = useState(null); // For success/error messages within this page
    const navigate = useNavigate(); // Initialize navigate hook

    const handleBack = () => {
        navigate(-1); // Go back to the previous page
    };

    const fetchSellerMessages = async () => { // Reverted: Removed useCallback wrapper
        setMessagesLoading(true);
        try {
            if (!auth.token) {
                setMessages([]);
                setMessageStatus({ type: 'info', text: 'Please log in to view your messages.' });
                setMessagesLoading(false);
                return;
            }

            const response = await axios.get('http://localhost:8000/api/cars/my-messages/', {
                headers: {
                    'Authorization': `Token ${auth.token}`,
                },
            });
            setMessages(response.data);
            setMessageStatus(null);
        } catch (error) {
            console.error('Error fetching seller messages:', error);
            setMessageStatus({ type: 'danger', text: 'Failed to load your messages. Please try again.' });
            setMessages([]);
        }
        setMessagesLoading(false);
    };

    const handleMarkRead = async (messageId, currentIsRead) => {
        try {
            await axios.patch(`http://localhost:8000/api/cars/messages/${messageId}/mark-read/`,
                { is_read: !currentIsRead },
                {
                    headers: {
                        'Authorization': `Token ${auth.token}`,
                    },
                });
            // Optimistically update UI
            setMessages(prevMessages =>
                prevMessages.map(msg =>
                    msg.id === messageId ? { ...msg, is_read: !currentIsRead } : msg
                )
            );
        } catch (error) {
            console.error('Error marking message read/unread:', error);
            setMessageStatus({ type: 'danger', text: 'Failed to update message status.' });
        }
    };

    useEffect(() => {
        fetchSellerMessages();
    }, [auth.token]);

    if (messagesLoading) {
        return (
            <Container className="py-5 text-center">
                <Spinner animation="border" variant="danger" />
                <p className="mt-3">Loading your messages...</p>
            </Container>
        );
    }

    if (messageStatus && (messageStatus.type === 'danger' || messageStatus.type === 'info')) {
        return (
            <Container className="py-5 text-center">
                <Alert variant={messageStatus.type}>{messageStatus.text}</Alert>
                {!auth.token && messageStatus.type === 'info' && (
                    <Button as={Link} to="/login" variant="danger" className="mt-3 rounded-pill">Login Now</Button>
                )}
            </Container>
        );
    }

    return (
        <div className="my-messages-page py-5">
            <Container>
                <Button variant="outline-dark" onClick={() => navigate(-1)} className="mb-5 rounded-pill back-button-hover-effect">
                    <FaChevronLeft className="me-2" />Go Back
                </Button>
                <h1 className="fw-bold text-dark mb-4">My Messages</h1>
                <hr className="mb-4" /> {/* Horizontal line under the title */}
                {messages.length > 0 ? (
                    <Row className="g-4">
                        {messages.map(msg => (
                            <Col key={msg.id} sm={12} md={6} lg={4}>
                                <Card className={`h-100 shadow-sm message-card rounded-3`}>
                                    <Card.Body className="d-flex flex-column">
                                        <div className="d-flex justify-content-between align-items-start mb-2"> {/* Changed align-items-center to align-items-start */}
                                            <div className="d-flex flex-column align-items-start"> {/* NEW: Container for badge and title */}
                                                {!msg.is_read && <Badge bg="danger" className="mb-1 rounded-pill">New</Badge>} {/* Moved badge here */}
                                                <Card.Title className="fw-bold mb-0">
                                                    Inquiry for: {msg.car_make} {msg.car_model}
                                                </Card.Title>
                                            </div>
                                            <Button
                                                variant={msg.is_read ? "outline-secondary" : "danger"}
                                                size="sm"
                                                onClick={() => handleMarkRead(msg.id, msg.is_read)}
                                            >
                                                {msg.is_read ? 'Mark as Unread' : 'Mark as Read'}
                                            </Button>
                                        </div>
                                        <Card.Subtitle className="mb-2 text-muted">From: {msg.sender_name} ({msg.sender_email})</Card.Subtitle>
                                        <Card.Text className="flex-grow-1">{msg.message_content}</Card.Text>
                                        <p className="text-muted small mt-2">Received: {new Date(msg.sent_at).toLocaleString()}</p>
                                        {/* You can add a button to view the car detail page */}
                                        <Button as={Link} to={`/car/${msg.car}`} variant="primary" size="sm" className="mt-2">View Car Listing</Button>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                ) : (
                    <div className="text-center my-5 p-4 rounded shadow-sm no-messages-section">
                        <h4 className="mb-2">No Messages Yet!</h4>
                        <p className="mb-0">You haven't received any inquiries for your car listings.</p>
                    </div>
                )}
            </Container>
        </div>
    );
};

export default MyMessagesPage;
