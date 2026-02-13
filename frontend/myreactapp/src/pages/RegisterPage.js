import React, { useState } from 'react';
import { Container, Form, Button, Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('Registering...');

        try {
            const response = await axios.post(
                'http://localhost:8000/api/auth/register/',
                formData,
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );

            if (response.status === 201) {
                setMessage('Registration successful! Redirecting to login...');
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                const errorMessages = Object.values(response.data).flat().join(' ');
                setMessage(`Registration failed: ${errorMessages}`);
            }
        } catch (error) {
            console.error('Registration error:', error);
            setMessage(error.response?.data?.error || 'An error occurred. Please try again.');
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-center auth-container">
            <Card className="auth-card shadow-sm">
                <Card.Body className="p-4">
                    <h2 className="text-center mb-4">Sign Up</h2>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Username</Form.Label>
                            <Form.Control
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="Enter username"
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter email"
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-4">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password"
                                required
                            />
                        </Form.Group>
                        <Button variant="danger" type="submit" className="w-100 mb-3 rounded-pill">
                            Sign Up
                        </Button>
                    </Form>
                    {message && <p className={`mt-3 text-center ${message.includes('successful') ? 'text-success' : 'text-danger'}`}>{message}</p>}
                    <p className="text-center mt-3 text-muted">
                        Already have an account? <Link to="/login">Log In</Link>
                    </p>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default RegisterPage;


// This code defines a RegisterPage component that allows users to register for the application.
// It uses React hooks to manage form state and messages, and it sends a POST request to the backend API to create a new user.
// If the registration is successful, it redirects the user to the login page after a brief message.
// If there are errors, it displays them to the user.  