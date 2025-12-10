import React from 'react';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import PropTypes from 'prop-types';

const BlankLayoutWrapper = styled(Box)(() => ({
  height: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  overflow: 'hidden',
}));

const BlankLayout = ({ children }) => {
  return <BlankLayoutWrapper>{children}</BlankLayoutWrapper>;
};

BlankLayout.propTypes = {
  children: PropTypes.node.isRequired,
};
export default BlankLayout;
