import React from 'react';
import { Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { routes } from '../../../libs/navigation/routes';
import AppLayout from '../../layout/app-layout';
import { useAuth } from '../../../hooks/useAuth';

const PrivateRoute = ({ element }) => {
  const { authState } = useAuth();

  return authState.isAuthenticated ? (
    <AppLayout>{element}</AppLayout>
  ) : (
    <Navigate to={routes.LOGIN} />
  );
};

PrivateRoute.propTypes = {
  element: PropTypes.element.isRequired,
};

export default PrivateRoute;
