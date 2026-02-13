import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Card, Spinner, Button, Alert, Badge } from 'react-bootstrap';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './UserDashboard.css';

const UserDashboard = () => {
    const { auth } = useContext(AuthContext);
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(null); // For success/error messages
    const [messages, setMessages] = useState([]); // State to fetch messages for unread count
    const [messagesLoading, setMessagesLoading] = useState(true); // Loading state for messages count

    
    const fetchUserCars = async () => {
        setLoading(true);
        try {
            if (!auth.token) {
                setMessage({ type: 'info', text: 'Please log in to view your listings.' });
                setLoading(false);
                return;
            }

            const response = await axios.get('http://localhost:8000/api/cars/my-listings/', {
                headers: {
                    'Authorization': `Token ${auth.token}`,
                },
            });
            setCars(response.data);
            setMessage(null);
        } catch (error) {
            console.error('Error fetching user cars:', error);
            // Check for 401 Unauthorized specifically
            if (error.response && error.response.status === 401) {
                setMessage({ type: 'danger', text: 'You are not authorized. Please log in.' });
            } else {
                setMessage({ type: 'danger', text: 'Failed to load your listings. Please try again.' });
            }
            setCars([]);
        }
        setLoading(false);
    };

    const fetchSellerMessages = async () => {
        setMessagesLoading(true);
        try {
            if (!auth.token) {
                setMessages([]);
                setMessagesLoading(false);
                return;
            }

            const response = await axios.get('http://localhost:8000/api/cars/my-messages/', {
                headers: {
                    'Authorization': `Token ${auth.token}`,
                },
            });
            setMessages(response.data);
        } catch (error) {
            console.error('Error fetching seller messages:', error);
            setMessages([]);
        }
        setMessagesLoading(false);
    };

    useEffect(() => {
        fetchUserCars();
        fetchSellerMessages(); 
    }, [auth.token]);

    const handleDelete = async (carId) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this car listing? This action cannot be undone.');
        if (confirmDelete) {
            try {
                // Assuming you always have auth.token here because of the fetchUserCars guard
                await axios.delete(`http://localhost:8000/api/cars/${carId}/`, {
                    headers: {
                        'Authorization': `Token ${auth.token}`,
                    },
                });
                setMessage({ type: 'success', text: 'Car listing deleted successfully!' });
                fetchUserCars(); // Refresh the list of cars
            } catch (error) {
                console.error('Error deleting car:', error);
                setMessage({ type: 'danger', text: 'Failed to delete the listing. Please try again.' });
            }
        }
    };

    const unreadMessagesCount = messages.filter(msg => !msg.is_read).length; 

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center dashboard-loading-spinner">
                <Spinner animation="border" variant="danger" />
                <p className="ms-3 text-dark">Loading your listings...</p>
            </div>
        );
    }

    if (message && message.type === 'danger' || message && message.type === 'info') {
        return (
            <Container className="py-5 text-center">
                <Alert variant={message.type} className="dashboard-alert">{message.text}</Alert>
                {!auth.token && message.type === 'info' && (
                    <Button as={Link} to="/login" variant="danger" className="mt-3 rounded-pill">Login Now</Button>
                )}
            </Container>
        );
    }

    return (
        <div className="user-dashboard">
            {/* Hero Section for Dashboard */}
            <div className="dashboard-hero py-5 text-center text-white">
                <Container>
                    <h1 className="display-4 fw-bold mb-3">Your Car Listings</h1>
                    <p className="lead">Manage the vehicles you've posted for sale.</p>
                </Container>
            </div>

            <Container className="py-5">
                {message && message.type === 'success' && <Alert variant={message.type} className="mb-4 dashboard-alert">{message.text}</Alert>}

                {/* Always show a View Messages button, with unread count if available */}
                <div className="d-flex justify-content-end mb-4">
                    <Button as={Link} to="/my-messages" variant="danger" className="rounded-pill px-4 py-2"> 
                        View All Messages {messagesLoading ? (
                            <Spinner animation="border" size="sm" className="ms-2" />
                        ) : unreadMessagesCount > 0 && (
                            <Badge bg="light" className="ms-2 text-danger">{unreadMessagesCount}</Badge>
                        )}
                    </Button>
                </div>
                
                <Row className="g-4">
                    {cars.length > 0 ? (
                        cars.map(car => (
                            <Col key={car.id} sm={12} md={6} lg={4} className="d-flex">                                
                                <Card className="h-100 shadow-sm car-listing-card rounded-3">
                                    <div className="card-image-wrapper">
                                        <Card.Img variant="top" src={`http://localhost:8000${car.image}`} className="card-img-top listing-img" alt={`${car.make} ${car.model}`} />
                                    </div>
                                    <Card.Body className="d-flex flex-column justify-content-between p-3"> 
                                        <div>
                                            <Card.Title className="fw-bold text-dark mb-2">{car.make} {car.model}</Card.Title>
                                            <Card.Text className="text-muted mb-3">
                                                <strong>Price:</strong> <span className="text-danger fw-bold">Rs.{parseFloat(car.price).toLocaleString()}</span>
                                            </Card.Text>
                                        </div>
                                        <div className="d-flex justify-content-between mt-auto"> {/* Aligns buttons at bottom */}
                                            <Button
                                                variant="outline-danger"
                                                className="w-100 rounded-pill"
                                                onClick={() => handleDelete(car.id)}
                                            >
                                                Delete Listing
                                            </Button>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))
                    ) : (
                        <Col xs={12} className="text-center my-5">
                            <div className="no-listings-section p-5 rounded-3 shadow-sm">
                                <h3 className="fw-bold mb-3 text-dark">No Cars Listed Yet!</h3>
                                <p className="lead text-muted mb-4">It looks like you haven't posted any cars for sale. Start now and connect with buyers!</p>
                                <Button as={Link} to="/post-car" variant="danger" className="rounded-pill px-4 py-2 custom-button">
                                    Post Your First Car
                                </Button>
                            </div>
                        </Col>
                    )}
                </Row>
            </Container>
        </div>
    );
};

export default UserDashboard;






























// AuthContext: This context provides authentication state and functions throughout the app.
// useContext: This hook allows components to access the AuthContext.
// useState: This hook manages local state for cars, loading status, and messages.
// useEffect: This hook fetches the user's car listings when the component mounts or when the
// auth.token changes.
// axios: This library is used to make HTTP requests to the backend API.
// fetchUserCars: This function fetches the user's car listings from the backend API.
// auth.token: The useEffect hook uses the user's token to fetch only their cars.
// Conditional Rendering: The page checks if the user is logged in before making the API call.

// useEffect(() => {
    //     if (auth.token !== null) {
    //         fetchUserCars();
    //         setContextLoading(false);
    //     } else if (auth.token === null) {
    //         // If the token is null after the initial check, it means the user is not logged in.
    //         setContextLoading(false);
    //     }
    // }, [auth.token]);

    // Show a loading spinner until the context has finished its initial check
    // if (contextLoading || loading) {
    //     return (
    //         <div className="d-flex justify-content-center align-items-center" style={{ height: '70vh' }}>
    //             <Spinner animation="border" variant="danger" />
    //         </div>
    //     );
    // }
