import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios'; // Import axios

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    user: null,
    token: null,
  });

  // Check for a token in local storage on initial load
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (storedToken && storedUser) {
      setAuth({
        user: JSON.parse(storedUser),
        token: storedToken,
      });
    }
  }, []);

  // Login function with axios
  const login = async (userData, token) => {
    setAuth({
      user: userData,
      token: token,
    });
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  // Logout function with axios
  const logout = async () => {
    try {
      if (auth.token) {
        await axios.post('http://localhost:8000/api/auth/logout/', null, {
          headers: {
            'Authorization': `Token ${auth.token}`,
          },
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setAuth({
        user: null,
        token: null,
      });
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};































//createContext: Creates the context object.

//AuthProvider: This is the component that will provide our state to the rest of the application.

//useEffect: It checks if a token and user data already exist in the browser's localStorage to keep the user logged in even after a page refresh.

// // Logout function
  // const logout = () => {
  //   setAuth({
  //     user: null,
  //     token: null,
  //   });
  //   localStorage.removeItem('token');
  //   localStorage.removeItem('user');
  // };

// The login function now expects userData and a token as arguments, which we'll get from the API response in LoginPage.js.

// The logout function now makes an authenticated axios.post request to your backend's logout endpoint, ensuring the token is invalidated 
// on both the client and server sides.