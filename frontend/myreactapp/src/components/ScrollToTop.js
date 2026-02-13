import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop({ mainContentRef }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (mainContentRef.current) {
      // Scroll the referenced element to the top
      const timer = setTimeout(() => {
        mainContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }, 50);
      return () => clearTimeout(timer); // Cleanup the timer
    }
  }, [pathname, mainContentRef]);

  return null; // This component doesn't render anything
}

export default ScrollToTop;
