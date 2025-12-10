import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import PropTypes from 'prop-types';
import ThemeProvider from '../../core/theme/ThemeProvider';

const AppProvider = ({ children }) => {
  return (
    <AuthProvider>
      <ThemeProvider>
        {/* <Provider store={store}> */}
        <Router>
          <div>{children}</div>
        </Router>
        {/* </Provider> */}
      </ThemeProvider>
    </AuthProvider>
  );
};

AppProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AppProvider;
