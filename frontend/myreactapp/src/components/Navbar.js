import React, { useContext } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { NavLink } from 'react-router-dom'; // CHANGED: Import NavLink instead of Link

import { FaUserCircle } from 'react-icons/fa'; // User icon
import { AuthContext } from '../context/AuthContext';

import l1 from '../assets/logo4_copy.png'; // Your logo file
import './Navbar.css'; // NEW: Custom CSS for AppNavbar

const AppNavbar = () => {
  const { auth, logout } = useContext(AuthContext);

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="app-navbar">
      <Container>
        {/* CHANGED: as={NavLink} */}
        <Navbar.Brand as={NavLink} to="/" className="d-flex align-items-center">
          <img
            alt="CarConnect Logo"
            src={l1}
            width="50"
            height="50"
            className="d-inline-block rounded-circle me-2 app-logo"
          />
          <h4 className="navbar-brand-text">
            CarConnect
          </h4>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center app-nav-links">
            {/* CHANGED: as={NavLink} for all Nav.Links */}
            <Nav.Link as={NavLink} to="/" className="nav-link-custom me-2">Home</Nav.Link>
            <Nav.Link as={NavLink} to="/buy-car" className="nav-link-custom me-2">Buy Car</Nav.Link>
            <Nav.Link as={NavLink} to="/sell-car" className="nav-link-custom me-2">Sell Car</Nav.Link>
            {auth.token && (
              <Nav.Link as={NavLink} to="/dashboard" className="nav-link-custom me-2">My Listings</Nav.Link>
            )}
            <Nav.Link as={NavLink} to="/about-us" className="nav-link-custom me-2">About Us</Nav.Link>
            <Nav.Link as={NavLink} to="/contact-us" className="nav-link-custom me-4">Contact Us</Nav.Link>

            {/* Conditional rendering for buttons - keep as Link if they navigate */}
            {auth.token ? (
              <>
                <Nav.Link className="d-flex align-items-center text-white me-2 user-info">
                  <FaUserCircle size={24} className="me-2" />
                  {auth.user.username}
                </Nav.Link>
                <Button variant="outline-danger" className="rounded-pill px-4 py-2 custom-logout-btn" onClick={logout}>
                  Log Out
                </Button>
              </>
            ) : (
              <>
                {/* Use Link for buttons that navigate */}
                <Button as={NavLink} to="/login" variant="danger" className="me-2 rounded-pill px-4 py-2 custom-login-btn">Log In</Button>
                <Button as={NavLink} to="/register" variant="outline-danger" className="rounded-pill px-4 py-2 custom-signup-btn">Sign Up</Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;