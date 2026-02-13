import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import CarCard from './CarCard';
import axios from 'axios';

const FeaturedCars = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const fetchFeaturedCars = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/cars/');
        // Check if the data is an array before trying to slice it
        if (Array.isArray(response.data)) {
          setCars(response.data.slice(0, 6)); // Display the first 6 cars
        } else {
          // If the data is a single object, put it in an array
          setCars([response.data]);
        }
      } catch (error) {
        console.error('Error fetching featured cars:', error);
      }
    };
    fetchFeaturedCars();
  }, []);

  return (
    <div className="featured-cars py-5">
      <Container>
        <h2 className="text-center mb-5 fw-bold text-dark">Featured Cars</h2>
        <Row>
          {cars.map(car => (
            <Col key={car.id} sm={12} md={6} lg={4} className="mb-4 d-flex">
              <CarCard car={car} />
            </Col>
          ))}
        </Row>
        <div className="text-center mt-4">
          <Button as={Link} to="/buy-car" variant="outline-danger" className="rounded-pill px-5 py-3">
            View All Cars
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default FeaturedCars;
