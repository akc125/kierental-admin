import React from 'react';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import PropTypes from 'prop-types';
import { styled } from '@mui/system';

// Base Button Component
const BaseButton = ({
  children,
  loading = false,
  disableOnLoading = true,
  disabled,
  variant = 'contained',
  sx, // Add sx prop for additional styling
  ...rest
}) => {
  const buttonDisabled = disableOnLoading ? loading || disabled : disabled;

  return (
    <Button variant={variant} disabled={buttonDisabled} sx={sx} {...rest}>
      {loading && <CircularProgress size={18} color="inherit" sx={{ mr: 1 }} />}
      {children}
    </Button>
  );
};

// Styled variant for Cancel Button
const AppButtonStyled = styled(BaseButton)({
  borderColor: 'black',
  color: 'black',
  '&:hover': {
    backgroundColor: 'black',
    color: 'white',
  },
});

BaseButton.propTypes = {
  children: PropTypes.node.isRequired,
  loading: PropTypes.bool,
  disableOnLoading: PropTypes.bool,
  disabled: PropTypes.bool,
  variant: PropTypes.oneOf(['contained', 'outlined', 'text']),
  sx: PropTypes.object, // Define PropTypes for sx
};

// Export components separately
export { BaseButton, AppButtonStyled };
