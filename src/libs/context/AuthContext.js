import React, { createContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';

// Create Context
const AuthContext = createContext();

// Create Provider Component
const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({
    isAuthenticated: true,
    user: {
      userName: 'Admin',
    },
  });

  const login = (user) => {
    // Simulate authentication process
    setAuthState({
      isAuthenticated: true,
      user,
    });
  };

  const logout = () => {
    setAuthState({
      isAuthenticated: false,
      user: null,
    });
  };

  useEffect(() => {
    console.log('authState', JSON.stringify(authState));
    localStorage.setItem('authState', JSON.stringify(authState));
  }, [authState]);

  useEffect(() => {
    // Check if user is authenticated on mount
    // You could also check localStorage or an API here
    const storedAuthState = JSON.parse(localStorage.getItem('authState'));
    if (storedAuthState) {
      setAuthState(storedAuthState);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export { AuthContext, AuthProvider };
