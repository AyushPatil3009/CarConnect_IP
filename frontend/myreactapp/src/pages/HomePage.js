import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import HeroSection from '../components/HeroSection';
import WhyChooseUs from '../components/WhyChooseUs';
import HowItWorks from '../components/HowItWorks';

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <WhyChooseUs />
      <HowItWorks/>
    </>
  );
  
};

export default HomePage;

