import React, { useState } from 'react';

import { Box } from '@mui/material';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import AppBar from './app-bar';
import Sidebar from './sidebar';

const Main = styled(Stack)(({ theme }) => ({
  height: '100vh',

  '& .app-bar-wrapper': {
    height: '10%',
  },

  '& .main-wrapper': {
    height: '90%',
    display: 'flex',
  },

  '& .sidebar-wrapper': {
    height: '100%',
  },

  '& .responsive-sidebar-wrapper': {
    position: 'fixed',
    top: 0,
    width: '100%',
    zIndex: theme.zIndex.drawer,
    backgroundColor: theme.palette.action.disabledBackground,
  },

  '& .main': {
    flexGrow: 1,
    height: '100%',
    overflowY: 'auto',
    overflowX: 'hidden',
    padding: theme.spacing(5, 4),
    backgroundColor: theme.palette.background.default,
  },
}));

const AppLayout = ({ children }) => {
  const [isResponsiveNavVisible, setIsResponsiveNavVisible] = useState(false);

  const isSidebarHidden = useMediaQuery((theme) =>
    theme.breakpoints.down('lg')
  );

  const toggleNavVisibility = () =>
    setIsResponsiveNavVisible(!isResponsiveNavVisible);

  return (
    <Main>
      <Box className="app-bar-wrapper">
        <AppBar
          isSidebarHidden={isSidebarHidden}
          toggleNavVisibility={toggleNavVisibility}
        />
      </Box>
      <Box className="main-wrapper">
        <Box
          className={clsx(
            {
              'responsive-sidebar-wrapper':
                isSidebarHidden && isResponsiveNavVisible,
            },
            'sidebar-wrapper'
          )}
          {...(isResponsiveNavVisible && {
            onClick: toggleNavVisibility,
          })}
        >
          <Sidebar
            isSidebarHidden={isSidebarHidden}
            isResponsiveNavVisible={isResponsiveNavVisible}
          />
        </Box>
        <Box className="main">{children}</Box>
      </Box>
    </Main>
  );
};

AppLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AppLayout;
