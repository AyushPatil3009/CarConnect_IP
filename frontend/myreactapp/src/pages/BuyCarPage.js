import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Spinner, Button } from 'react-bootstrap';
import axios from 'axios';
import CarCard from '../components/CarCard';
import './BuyCarPage.css';

//import car logos
import l1 from "../assets/maruti.png" ;
import l2 from "../assets/Hyundai.png";
import l3 from '../assets/honda.png'; 
import l4 from '../assets/tata.png'; 
import l5 from '../assets/renault.png'; 
import l6 from '../assets/toyota.png'; 
import l7 from '../assets/mahindra.jpg'; 
import l8 from '../assets/ford.png';
import l9 from '../assets/kia.png'; 
import l10 from '../assets/Volkswegan.png'; 
import l11 from '../assets/skoda.png'; 
import l12 from '../assets/bmw.png'; 


const BuyCarPage = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    make: '',
    minPrice: '',
    maxPrice: '',
  });

  const BUDGET_RANGES = [
    { label: '0-5 Lakh', min: 0, max: 500000 },
    { label: '5-10 Lakh', min: 500000, max: 1000000 },
    { label: '10-15 Lakh', min: 1000000, max: 1500000 },
    { label: '15-20 Lakh+', min: 1500000, max: 20000000000 },
  ];

  const BRANDS = [
    { name: 'Maruti', logo: l1 },
    { name: 'Hyundai', logo: l2 },
    { name: 'Honda', logo: l3},
    { name: 'Tata', logo: l4},
    { name: 'Renault', logo: l5 },
    { name: 'Toyota', logo: l6 },
    { name: 'Mahindra', logo:l7 },
    { name: 'Ford', logo: l8 },
    { name: 'Kia', logo: l9},
    { name: 'Volkswagen', logo: l10 },
    { name: 'Skoda', logo: l11 },
    { name: 'BMW', logo: l12 },
  ];

  const fetchCars = async (currentFilters) => {
    setLoading(true);
    try {
      const { make, minPrice, maxPrice } = currentFilters;
      const response = await axios.get('http://localhost:8000/api/cars/', {
        params: {
          make,
          min_price: minPrice,
          max_price: maxPrice,
        },
      });
      setCars(response.data);
    } catch (error) {
      console.error('Error fetching cars:', error);
      setCars([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCars(filters);
  }, [filters]);

  const handleBudgetFilter = (min, max) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      minPrice: min,
      maxPrice: max,
    }));
  };

  const handleBrandFilter = (brand) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      make: brand,
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      make: '',
      minPrice: '',
      maxPrice: '',
    });
  };

  return (
    <div className="buy-car-page py-5">
      <Container>
        <h2 className="mb-4 fw-bold text-dark">Used Cars By Budget</h2>
        <div className="d-flex flex-wrap gap-3 mb-5 justify-content-center"> 
          {BUDGET_RANGES.map((range, index) => (
            <Button
              key={index}
              variant={
                filters.minPrice === range.min && filters.maxPrice === range.max ? 'dark' : 'outline-dark'
              }
              onClick={() => handleBudgetFilter(range.min, range.max)}
              className="rounded-pill px-4"
            >
              {range.label}
            </Button>
          ))}
        </div>

        <h2 className="mb-4 fw-bold text-dark">Used Cars By Brand</h2>
        <Row className="mb-5 brand-logo-grid">
          {BRANDS.map((brand, index) => (
            <Col key={index} xs={4} sm={3} md={2} lg={1} className="d-flex justify-content-center mb-3">
              <div
                className={`brand-logo-card p-3 rounded shadow-sm ${filters.make === brand.name ? 'active-brand' : ''}`}
                onClick={() => handleBrandFilter(brand.name)}
              >
                <img src={brand.logo} alt={brand.name} className="img-fluid" />
                <p className="text-center mt-2 mb-0 fw-bold">{brand.name}</p>
              </div>
            </Col>
          ))}
        </Row>
        <hr className="my-5" />

        <h2 className="mb-4 fw-bold text-dark">Available Cars</h2>
        <div className="text-end mb-3">
            <Button variant="danger" onClick={handleClearFilters} className="rounded-pill">
                Clear Filters
            </Button>
        </div>

        <div className="car-list-grid">
          {loading ? (
            <div className="text-center my-5">
              <Spinner animation="border" variant="danger" />
              <p className="mt-3">Loading cars...</p>
            </div>
          ) : cars.length > 0 ? (
            cars.map((car, index) => ( // Added index for animation delay
              <CarCard key={car.id} car={car} delay={index * 0.1} /> 
            ))
          ) : (
            <div className="no-cars-found text-center my-5 p-4 rounded shadow-sm">
              <div className="no-cars-icon mb-3">
                <i className="bi bi-car-front-fill"></i>
                🚗
              </div>
              <h4 className="mb-2">Oops! No Cars Found!</h4>
              <p className="mb-0">It looks like no cars match your current filters.</p>
              <p>Try clearing them or adjusting your criteria.</p>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
};
export default BuyCarPage;














