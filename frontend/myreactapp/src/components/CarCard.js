import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './CarCard.css';

// Added delay prop
const CarCard = ({ car, delay }) => {
  const imageUrl = car.image.startsWith('http') 
    ? car.image 
    : `http://localhost:8000${car.image}`;

  return (
    <Card 
      className="h-100 shadow-sm car-card" 
      style={{ animationDelay: `${delay}s` }} // Apply animation delay here
    >
      {/* Image Container */}
      <div className="card-image-container">
        <Card.Img variant="top" src={imageUrl} className="card-img-top" />
      </div>

      {/* Details Section */}
      <Card.Body>
        <Card.Title>{car.make} {car.model}</Card.Title>
        <Card.Text>
          <strong>Year:</strong> {car.year} <br />
          <strong>Price:</strong> Rs.{parseFloat(car.price).toLocaleString()}
        </Card.Text>
        <Button as={Link} to={`/car/${car.id}`} variant="danger" className="w-100 rounded-pill">View Details</Button>
      </Card.Body>
    </Card>
  );
};

export default CarCard;

// import React from 'react';
// import { Card, Button } from 'react-bootstrap';
// import { Link } from 'react-router-dom';
// import './CarCard.css'; // Add this line

// const CarCard = ({ car }) => {
//   // A robust way to ensure the image URL is always correct
//   const imageUrl = car.image.startsWith('http') 
//     ? car.image 
//     : `http://localhost:8000${car.image}`;

//   return (
//     <Card className="h-100 shadow-sm">
//       {/* The src attribute uses the URL directly from the API response */}
//       <Card.Img variant="top" src={imageUrl} />
//       <Card.Body>
//         <Card.Title>{car.make} {car.model}</Card.Title>
//         <Card.Text>
//           <strong>Year:</strong> {car.year} <br />
//           <strong>Price:</strong> ${parseFloat(car.price).toLocaleString()}
//         </Card.Text>
//         {/* We will add a link to a detail page here later */}
//         <Button as={Link} to={`/car/${car.id}`} variant="danger" className="w-100 rounded-pill">View Details</Button>
//       </Card.Body>
//     </Card>
//   );
// };

// export default CarCard;
