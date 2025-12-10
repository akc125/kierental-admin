import React from 'react';
import Box from '@mui/material/Box';
import Icon from '../../../components/icon';
import { IconButton } from '../../../components/icon-button';
import { AppBar, Toolbar, TranslateBox } from './components/StyledComponents';
import UserDropdown from './components/UserDropdown';
import PropTypes from 'prop-types';
import { Typography } from '@mui/material';

const TranslateBoxStyle = {
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 10,
};

const LayoutAppBar = ({ isSidebarHidden, toggleNavVisibility }) => {
  return (
    <AppBar elevation={0} position="sticky">
      <Toolbar>
        {isSidebarHidden && (
          <IconButton color="inherit" onClick={toggleNavVisibility}>
            <Icon icon="bx:menu" />
          </IconButton>
        )}
        <Box></Box>
        <Box sx={TranslateBoxStyle}>
          <TranslateBox>
            <Typography>English</Typography>
          </TranslateBox>
          <UserDropdown />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

LayoutAppBar.propTypes = {
  isSidebarHidden: PropTypes.bool.isRequired,
  toggleNavVisibility: PropTypes.func.isRequired,
};

export default LayoutAppBar;
