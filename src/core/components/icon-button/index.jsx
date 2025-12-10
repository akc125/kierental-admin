import React from 'react';
import MUIIconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import PropTypes from 'prop-types';
import CloseIcon from '@mui/icons-material/Close';
//import CloseIcon from '@mui/material/Icon';
//import CloseIcon from '@mui/icons-material/Close';
import { styled } from '@mui/system';

// Wrapper component to handle the tooltip
const Wrapper = ({ toolTip, children }) => {
  if (toolTip) return <Tooltip title={toolTip}>{children}</Tooltip>;
  return <>{children}</>;
};

Wrapper.propTypes = {
  toolTip: PropTypes.string,
  children: PropTypes.node,
};

// Styled container for the close icon button
const CloseButtonWrapper = styled('div')({
  position: 'absolute',
  right: 20,
  top: 26,
  width: 30,
  height: 30,
  backgroundColor: '#E0E0E0',
  borderRadius: '-5',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
});

export const IconButton = ({ toolTip, sx = {}, iconSize = 20, ...rest }) => (
  <Wrapper toolTip={toolTip}>
    <CloseButtonWrapper>
      <MUIIconButton
        aria-label="close"
        sx={{
          color: 'white',
          backgroundColor: 'red',
          borderRadius: '50%',
          width: 15,
          height: 15,
          padding: '4px',
          right: '0px',
          top: '0px',
          '&:hover': {
            backgroundColor: 'darkred',
          },
          ...sx,
        }}
        {...rest}
      >
        <CloseIcon sx={{ fontSize: `${iconSize}px` }} />
      </MUIIconButton>
    </CloseButtonWrapper>
  </Wrapper>
);

IconButton.propTypes = {
  toolTip: PropTypes.string,
  sx: PropTypes.object,
  iconSize: PropTypes.number,
};

IconButton.defaultProps = {
  sx: {},
  iconSize: 10,
};
