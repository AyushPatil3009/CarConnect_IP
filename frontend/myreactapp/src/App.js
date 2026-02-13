import React, { useRef } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

import { AuthProvider } from './context/AuthContext'; // New Import
import ScrollToTop from './components/ScrollToTop'; // NEW: Import the ScrollToTop component


import AppNavbar from './components/Navbar';
import HomePage from './pages/HomePage';
import PostCarPage from './pages/PostCarPage';
import BuyCarPage from './pages/BuyCarPage'; 
import SellCarPage from './pages/SellCarPage'; 
import AboutUsPage from './pages/AboutUsPage'; 
import ContactUsPage from './pages/ContactUsPage'; 
import LoginPage from './pages/LoginPage'; 
import Footer from './components/Footer'; 
import RegisterPage from './pages/RegisterPage'; 
import CarDetailPage from './pages/CarDetailPage'; 
import UserDashboard from './pages/UserDashboard'; 
import MyMessagesPage from './pages/MyMessagesPage'; // NEW: Import MyMessagesPage

import axios from 'axios'; // New Import


axios.defaults.withCredentials = true;


function App() {
  const mainContentRef = useRef(null);

  return (
    <AuthProvider> 
    <Router>
      <ScrollToTop mainContentRef={mainContentRef} />
      <div className="App" ref={mainContentRef}> {/* Attach the ref to the main content div */}
        <AppNavbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/buy-car" element={<BuyCarPage />} />
          <Route path="/sell-car" element={<SellCarPage />} />
          <Route path="/post-car" element={<PostCarPage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/contact-us" element={<ContactUsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} /> 
          <Route path="/car/:id" element={<CarDetailPage />} /> 
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/my-messages" element={<MyMessagesPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
    </AuthProvider>
  );
}

export default App;
































// Router: This is the top-level component that enables client-side routing.

// Routes: This component acts as a container for all your individual routes.

// Route: Each Route defines a path (/, /post-car) and the component it should render (HomePage, PostCarPage).
      {/* <ScrollToTop /> Place the ScrollToTop component inside Router */}


// AuthProvider: This component provides the authentication context to the entire application.
    // Router: This component enables client-side routing, allowing us to navigate between different pages without
    // reloading the entire application.
    // Routes: This component acts as a container for all the individual routes in the application.
    // Route: Each Route defines a path and the component it should render when that path is accessed.
    // element: This prop specifies which component should be rendered when the route matches the current URL path.
//     <Router> is the top-level component that enables client-side routing.
//     <Routes> acts as a container for all your individual routes.
//     <Route> defines a path (e.g., /, /post-car) and the component it should render (e.g., HomePage, PostCarPage).
//     <AuthProvider> wraps the entire application to provide authentication context, allowing components to access user 
//      authentication state and methods


//     useScrollToTop: This custom hook scrolls the window to the top whenever the
//     pathname changes, ensuring a smooth user experience when navigating between pages.
//     AuthProvider: This component wraps the entire application to provide authentication context, allowing components to
//     access user authentication state and methods.
//     axios.defaults.withCredentials = true;: This line configures axios to send cookies with all requests, which is useful for
//     maintaining user sessions and authentication state across requests.
// useScrollToTop: This custom hook scrolls the window to the top whenever the
// Custom hook to scroll to top on route change



// axios.defaults.baseURL = 'http://localhost:8000/api/'; // Set the base URL for axios requests
// This sets the base URL for all axios requests, so you don't have to specify it in every request.
// This is useful for making API calls to your Django backend.

// Configure axios to send cookies with all requests
// AuthProvider: This component provides the authentication context to the entire application.
