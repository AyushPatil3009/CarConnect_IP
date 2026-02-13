import React, { useState, useEffect, useContext } from 'react';
import { Container, Form, Button, Card, ProgressBar, Alert, Row, Col, Spinner } from 'react-bootstrap'; 
import { FaCar, FaCamera, FaCheck, FaTimesCircle, FaChevronRight, FaChevronLeft, FaInfoCircle, FaFileAlt } from 'react-icons/fa'; 
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import './SellCarPage.css';


const SellCarPage = () => {
    const { auth } = useContext(AuthContext);
    const navigate = useNavigate();

    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        make: '',
        model: '',
        year: '',
        price: '',
        mileage: '',
        description: '',
        image: null,
        fuel_type: 'Petrol',
        transmission: 'Manual',
        owner_number: '1st Owner',
        city: '',
        body_type: 'Sedan',
    });

    const [imagePreview, setImagePreview] = useState(null);
    const [message, setMessage] = useState(null);
    const [loading, setLoading] = useState(false);


    const isStepValid = () => {
        if (currentStep === 1) {
            return formData.make && formData.model && formData.year && formData.price && formData.mileage && formData.city && formData.owner_number && formData.body_type && formData.fuel_type && formData.transmission;
        } else if (currentStep === 2) {
            return formData.description && formData.image;
        }
        return true; 
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files) {
            const file = files[0];
            setFormData(prevData => ({
                ...prevData,
                [name]: file,
            }));
            setImagePreview(URL.createObjectURL(file));
        } else {
            setFormData(prevData => ({
                ...prevData,
                [name]: value,
            }));
        }
    };

    const nextStep = () => {
        if (isStepValid()) {
            setMessage(null); // Clear messages when moving to next step
            setCurrentStep(currentStep + 1);
        } else {
            setMessage({ type: 'danger', text: 'Please fill in all required fields to proceed.' });
        }
    };
    const prevStep = () => {
        setMessage(null); // Clear messages when moving back
        setCurrentStep(currentStep - 1);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null); // Clear any previous messages

        const postData = new FormData();
        // Append all form data fields
        for (const key in formData) {
            if (formData[key]) {
                postData.append(key, formData[key]);
            }
        }
        postData.append('owner', auth.user.id); // Assuming owner ID is required by your backend

        try {
            const response = await axios.post('http://localhost:8000/api/cars/', postData, {
                headers: {
                    'Authorization': `Token ${auth.token}`,
                    'Content-Type': 'multipart/form-data', 
                },
            });

            if (response.status === 201) {
                setMessage({ type: 'success', text: 'Car listing successfully posted! Redirecting to Dashboard...' });
                setTimeout(() => {
                    navigate('/dashboard');
                }, 2000);
                setFormData({ make: '', model: '', year: '', price: '', mileage: '', description: '', image: null, fuel_type: 'Petrol', transmission: 'Manual', owner_number: '1st Owner', city: '', body_type: 'Sedan' });
                setImagePreview(null);
                setCurrentStep(1);

            } else {
                setMessage({ type: 'danger', text: response.data.detail || 'Failed to post car listing.' });
            }
        } catch (error) {
            console.error('Error posting data:', error.response ? error.response.data : error.message);
            setMessage({ type: 'danger', text: error.response?.data?.detail || 'An error occurred. Please try again.' });
        }
        setLoading(false);
    };

    if (!auth.token) {
        return (
            <Container className="d-flex justify-content-center align-items-center sell-car-unauthorized">
                <Card className="p-5 text-center shadow-lg rounded-3">
                    <FaTimesCircle size={60} className="text-danger mb-3" />
                    <h3 className="fw-bold">Access Denied!</h3>
                    <p className="text-muted mt-3">You need to be logged in to sell your car. Please log in or sign up.</p>
                    <div className="d-flex justify-content-center gap-3 mt-4">
                        <Button as={Link} to="/login" variant="danger" className="rounded-pill px-4 py-2">Log In</Button>
                        <Button as={Link} to="/register" variant="outline-danger" className="rounded-pill px-4 py-2">Sign Up</Button>
                    </div>
                </Card>
            </Container>
        );
    }

    const progress = (currentStep / 3) * 100;

    return (
        <div className="sell-car-page">
            <div className="sell-car-hero py-5 text-center text-white">
                <Container>
                    <h1 className="display-4 fw-bold mb-3">List Your Car For Sale</h1>
                    <p className="lead">Sell your vehicle quickly and easily in three simple steps!</p>
                </Container>
            </div>

            <Container className="py-5 sell-car-container">
                <h2 className="text-center mb-5 fw-bold text-dark">Step {currentStep} of 3</h2>
                <ProgressBar now={progress} animated variant="danger" className="mb-5 sell-car-progress-bar" />

                <Card className="sell-car-form p-4 shadow-lg border-0 rounded-3">
                    <Card.Body>
                        <Form onSubmit={handleSubmit}>

                            {/* Step 1: Car Details */}
                            {currentStep === 1 && (
                                <div className="step-content animate__animated animate__fadeInRight">
                                    <h3 className="text-center mb-4 pb-2 border-bottom"><FaCar className="me-2 text-danger" />Tell Us About Your Car</h3>
                                    <Row className="g-3"> 
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Brand <span className="text-danger">*</span></Form.Label>
                                                <Form.Control type="text" name="make" value={formData.make} onChange={handleChange} placeholder="e.g., Toyota" required />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Model <span className="text-danger">*</span></Form.Label>
                                                <Form.Control type="text" name="model" value={formData.model} onChange={handleChange} placeholder="e.g., Camry" required />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Year <span className="text-danger">*</span></Form.Label>
                                                <Form.Control type="number" name="year" value={formData.year} onChange={handleChange} placeholder="e.g., 2018" required min="1900" max={new Date().getFullYear() + 1} /> {/* Added min/max */}
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Price (₹) <span className="text-danger">*</span></Form.Label> {/* Changed to ₹ (Rupee symbol) */}
                                                <Form.Control type="number" name="price" value={formData.price} onChange={handleChange} placeholder="e.g., 500000" required min="1" />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Mileage (Kms) <span className="text-danger">*</span></Form.Label> {/* Added Kms */}
                                                <Form.Control type="number" name="mileage" value={formData.mileage} onChange={handleChange} placeholder="e.g., 75000" required min="0" />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>City <span className="text-danger">*</span></Form.Label>
                                                <Form.Control type="text" name="city" value={formData.city} onChange={handleChange} placeholder="e.g., Ahmedabad" required />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Owner Number <span className="text-danger">*</span></Form.Label>
                                                <Form.Control as="select" name="owner_number" value={formData.owner_number} onChange={handleChange} required>
                                                    <option value="1st Owner">1st Owner</option>
                                                    <option value="2nd Owner">2nd Owner</option>
                                                    <option value="3rd Owner">3rd Owner</option>
                                                    <option value="4+ Owner">4+ Owner</option>
                                                </Form.Control>
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Body Type <span className="text-danger">*</span></Form.Label>
                                                <Form.Control as="select" name="body_type" value={formData.body_type} onChange={handleChange} required>
                                                    <option value="SUV">SUV</option>
                                                    <option value="Sedan">Sedan</option>
                                                    <option value="Hatchback">Hatchback</option>
                                                    <option value="Coupe">Coupe</option>
                                                    <option value="Convertible">Convertible</option>
                                                    <option value="Minivan">Minivan</option>
                                                    <option value="Pickup Truck">Pickup Truck</option>
                                                    <option value="Wagon">Wagon</option> {/* Added Wagon */}
                                                </Form.Control>
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Fuel Type <span className="text-danger">*</span></Form.Label>
                                                <Form.Control as="select" name="fuel_type" value={formData.fuel_type} onChange={handleChange} required>
                                                    <option value="Petrol">Petrol</option>
                                                    <option value="Diesel">Diesel</option>
                                                    <option value="CNG">CNG</option>
                                                    <option value="Electric">Electric</option>
                                                    <option value="Hybrid">Hybrid</option>
                                                </Form.Control>
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Transmission <span className="text-danger">*</span></Form.Label>
                                                <Form.Control as="select" name="transmission" value={formData.transmission} onChange={handleChange} required>
                                                    <option value="Manual">Manual</option>
                                                    <option value="Automatic">Automatic</option>
                                                </Form.Control>
                                            </Form.Group>
                                        </Col>
                                    </Row>
                                    <div className="d-grid mt-4">
                                        <Button onClick={nextStep} variant="danger" className="rounded-pill px-4 py-2 custom-button">Next <FaChevronRight /></Button>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Description & Photos */}
                            {currentStep === 2 && (
                                <div className="step-content animate__animated animate__fadeInRight">
                                    <h3 className="text-center mb-4 pb-2 border-bottom"><FaCamera className="me-2 text-danger" />Add Photos & Description</h3>
                                    <Form.Group className="mb-4">
                                        <Form.Label>Description <span className="text-danger">*</span></Form.Label>
                                        <Form.Control as="textarea" rows={5} name="description" value={formData.description} onChange={handleChange} placeholder="Provide a detailed description of your car..." required />
                                    </Form.Group>
                                    <Form.Group className="mb-4">
                                        <Form.Label>Upload Main Image <span className="text-danger">*</span></Form.Label>
                                        <Form.Control type="file" name="image" onChange={handleChange} accept="image/*" required />
                                        {imagePreview && (
                                            <div className="image-preview-container mt-3">
                                                <img src={imagePreview} alt="Car Preview" className="img-fluid rounded shadow-sm" />
                                                <small className="text-muted d-block mt-2 text-center">Image Preview</small>
                                            </div>
                                        )}
                                        {!imagePreview && <Alert variant="info" className="mt-3 text-center"><FaInfoCircle className="me-2" />Please upload a primary image of your car.</Alert>}
                                    </Form.Group>
                                    <div className="d-flex justify-content-between mt-4">
                                        <Button onClick={prevStep} variant="outline-secondary" className="rounded-pill px-4 py-2 custom-button-outline"><FaChevronLeft /> Previous</Button>
                                        <Button onClick={nextStep} variant="danger" className="rounded-pill px-4 py-2 custom-button">Next <FaChevronRight /></Button>
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Confirmation */}
                            {currentStep === 3 && (
                                <div className="step-content animate__animated animate__fadeInRight">
                                    <h3 className="text-center mb-4 pb-2 border-bottom"><FaCheck className="me-2 text-danger" />Confirm Your Listing</h3>
                                    <div className="summary-section p-4 mb-4 rounded border-start border-danger border-5">
                                        <h4 className="fw-bold mb-3 text-dark">Car Details Summary:</h4>
                                        <Row>
                                            <Col md={6}><p><strong>Make:</strong> {formData.make}</p></Col>
                                            <Col md={6}><p><strong>Model:</strong> {formData.model}</p></Col>
                                            <Col md={6}><p><strong>Year:</strong> {formData.year}</p></Col>
                                            <Col md={6}><p><strong>Price:</strong> ₹{parseFloat(formData.price).toLocaleString()}</p></Col>
                                            <Col md={6}><p><strong>Mileage:</strong> {formData.mileage} Kms</p></Col>
                                            <Col md={6}><p><strong>Fuel Type:</strong> {formData.fuel_type}</p></Col>
                                            <Col md={6}><p><strong>Transmission:</strong> {formData.transmission}</p></Col>
                                            <Col md={6}><p><strong>Owner:</strong> {formData.owner_number}</p></Col>
                                            <Col md={6}><p><strong>City:</strong> {formData.city}</p></Col>
                                            <Col md={6}><p><strong>Body Type:</strong> {formData.body_type}</p></Col>
                                        </Row>
                                        <hr />
                                        <h4 className="fw-bold mb-3 text-dark">Description:</h4>
                                        <p>{formData.description || 'No description provided.'}</p>
                                        {imagePreview && (
                                            <>
                                                <h4 className="fw-bold mb-3 text-dark">Image:</h4>
                                                <img src={imagePreview} alt="Car Preview" className="img-fluid rounded shadow-sm" style={{ maxHeight: '300px' }} />
                                            </>
                                        )}
                                    </div>
                                    <div className="d-flex justify-content-between mt-4">
                                        <Button onClick={prevStep} variant="outline-secondary" className="rounded-pill px-4 py-2 custom-button-outline"><FaChevronLeft /> Previous</Button>
                                        <Button type="submit" variant="success" className="rounded-pill px-4 py-2 custom-button" disabled={loading}>
                                            {loading ? (
                                                <>
                                                    <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" />
                                                    Posting...
                                                </>
                                            ) : (
                                                <>Post Listing <FaCheck /></>
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </Form>
                    </Card.Body>
                </Card>
                {message && (
                    <Alert variant={message.type} className="mt-4 text-center animate__animated animate__fadeIn">
                        {message.text}
                    </Alert>
                )}
            </Container>
        </div>
    );
};

export default SellCarPage;