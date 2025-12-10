import React, { useState } from 'react';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import clsx from 'clsx';

import navigation from '../../../../libs/navigation';
import PropTypes from 'prop-types';
import NavItems from './components/NavItems';
import { SideDrawer } from './components/StyledComponents';

const Sidebar = ({ isSidebarHidden, isResponsiveNavVisible }) => {
  const [activeGroup, setActiveGroup] = useState([]);
  const [currentActiveGroup, setCurrentActiveGroup] = useState([]);

  return (
    <SideDrawer
      className={clsx({
        'sidebar-hide': isSidebarHidden && !isResponsiveNavVisible,
        'responsive-sidebar': isSidebarHidden && isResponsiveNavVisible,
      })}
      onClick={(e) => e?.stopPropagation()}
    >
      <Box
        sx={{
          position: 'relative',
          overflowY: 'auto',
          height: '100%',
          '::-webkit-scrollbar': {
            display: 'none',
          },
        }}
      >
        <List sx={{ py: 1, '& > :first-child': { mt: 3 } }}>
          <NavItems
            navItems={navigation}
            activeGroup={activeGroup}
            setActiveGroup={setActiveGroup}
            currentActiveGroup={currentActiveGroup}
            setCurrentActiveGroup={setCurrentActiveGroup}
          />
        </List>
      </Box>
    </SideDrawer>
  );
};

Sidebar.propTypes = {
  isSidebarHidden: PropTypes.bool.isRequired,
  isResponsiveNavVisible: PropTypes.bool.isRequired,
};

export default Sidebar;
