import React from 'react';
import { useTheme } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import PropTypes from 'prop-types';

const AppTextField = ({
  label,
  size = 'small',
  markAsRequired,
  sx,
  errors = false,
  placeholder = 'Enter',
  isMultiline = false,
  numberOfRows,
  autoComplete = 'off',
  showSpinButtons = false,
  InputProps,
  ...rest
}) => {
  const theme = useTheme();
  return (
    <TextField
      label={label}
      size={size}
      inputProps={{ min: 0 }}
      errors={errors}
      autoComplete={autoComplete}
      placeholder={placeholder ?? ''}
      multiline={isMultiline}
      rows={numberOfRows}
      InputProps={InputProps}
      fullWidth
      sx={{
        ['& .MuiInputBase-root']: {
          borderRadius: 1,
        },
        ['& .Mui-focused .MuiOutlinedInput-notchedOutline']: {
          borderColor: theme.palette.common.black,
        },
        '& .MuiOutlinedInput-root': {
          '& fieldset': {
            borderColor: 'black',
          },
          '&:hover fieldset, &.Mui-focused fieldset': {
            borderColor: theme.palette.common.black,
          },
        },
        ['& .MuiInputLabel-root']: {
          zIndex: 0,
          '&.Mui-focused': {
            color: theme.palette.common.black,
          },
          [':after']: {
            ...(markAsRequired && {
              content: "'*'",
              color: theme.palette.error.main,
            }),
          },
        },
        ['& .MuiInputBase-input.Mui-disabled']: {
          WebkitTextFillColor: theme.palette.common.black,
          backgroundColor: theme.palette.grey[100],
        },
        ['& .Mui-disabled.MuiInputLabel-root']: {
          zIndex: 1,
        },
        // ['& .MuiInputBase-root.Mui-focused .MuiInputLabel-root']: {

        // },
        ...(!showSpinButtons && {
          ['& input[type=number]']: {
            '-moz-appearance': 'textfield',
            '-webkit-appearance': 'none',
            margin: 0,
          },
          ['& input[type=number]::-webkit-outer-spin-button, input[type=number]::-webkit-inner-spin-button']:
            {
              '-webkit-appearance': 'none',
              margin: 0,
            },
        }),
        ...sx,
      }}
      {...rest}
    />
  );
};

AppTextField.propTypes = {
  label: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['small', 'medium']),
  markAsRequired: PropTypes.bool,
  sx: PropTypes.object,
  placeholder: PropTypes.string,
  isMultiline: PropTypes.bool,
  numberOfRows: PropTypes.number,
  autoComplete: PropTypes.string,
  showSpinButtons: PropTypes.bool,
  InputProps: PropTypes.object,
};

export default AppTextField;
