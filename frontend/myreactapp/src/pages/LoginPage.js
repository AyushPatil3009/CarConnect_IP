import React, { useState, useContext } from 'react';
import { Container, Form, Button, Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import './Auth.css';

const LoginPage = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });
    const [message, setMessage] = useState('');
    
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('Logging in...');

        try {
            const response = await axios.post(
                'http://localhost:8000/api/auth/login/',
                formData,
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );

            if (response.status === 200) {
                login({ username: formData.username, id: response.data.user_id }, response.data.token);
                setMessage('Login successful!');
                navigate('/');
            } else {
                setMessage(response.data.error || 'Login failed. Please check your credentials.');
            }
        } catch (error) {
            console.error('Login error:', error);
            setMessage(error.response?.data?.error || 'An error occurred. Please try again.');
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-center auth-container">
            <Card className="auth-card shadow-sm">
                <Card.Body className="p-4">
                    <h2 className="text-center mb-4">Log In</h2>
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
                            Log In
                        </Button>
                    </Form>
                    {message && <p className={`mt-3 text-center ${message.includes('successful') ? 'text-success' : 'text-danger'}`}>{message}</p>}
                    <p className="text-center mt-3 text-muted">
                        Don't have an account? <Link to="/register">Sign Up</Link>
                    </p>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default LoginPage;


// This code defines a LoginPage component that allows users to log in to the application.
// It uses React hooks to manage form state and messages, and it interacts with an authentication context.
// The component includes a form for entering a username and password, and it handles form submission by sending a POST request to the backend API.
// If the login is successful, it updates the authentication context and redirects the user to the homepage