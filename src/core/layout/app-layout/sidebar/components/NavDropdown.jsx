import React, { useEffect } from 'react';
import Box from '@mui/material/Box/Box';
import Collapse from '@mui/material/Collapse';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import Typography from '@mui/material/Typography';
import { clsx } from 'clsx';
import IconifyIcon from '../../../../components/icon';
import { hasActiveChild } from '../../../../../utils/sidebarUtils';
import NavItems from './NavItems';
import { MenuItemTextWrapper, SidebarListItem } from './StyledComponents';
import PropTypes from 'prop-types';
import { Link, useLocation } from 'react-router-dom';

const NavDropdown = (props) => {
  const {
    parent,
    item,
    activeGroup,
    currentActiveGroup,
    setActiveGroup,
    setCurrentActiveGroup,
  } = props;

  const location = useLocation();
  const pathname = location.pathname;

  const handleGroupClick = () => {
    const openGroup = activeGroup;
    if (openGroup.includes(item.title)) {
      openGroup.splice(openGroup.indexOf(item.title), 1);
    } else {
      openGroup.push(item.title);
    }
    setActiveGroup([...openGroup]);
  };

  useEffect(() => {
    if (hasActiveChild(item, pathname)) {
      if (!activeGroup.includes(item.title)) activeGroup.push(item.title);
    } else {
      const index = activeGroup.indexOf(item.title);
      if (index > -1) activeGroup.splice(index, 1);
    }
    setActiveGroup([...activeGroup]);
    setCurrentActiveGroup([...activeGroup]);
  }, [pathname]);

  return (
    <SidebarListItem
      component={Link}
      disablePadding
      sx={{
        px: '16px !important',
        flexDirection: 'column',
        ...(!parent && {
          mt: 1.5,
        }),
      }}
    >
      <ListItemButton
        onClick={handleGroupClick}
        className={clsx(
          {
            'Mui-selected': currentActiveGroup.includes(item.title),
            'active-group': activeGroup.includes(item.title),
          },
          'list-item-button'
        )}
      >
        <ListItemIcon
          sx={{
            transition: 'margin .25s ease-in-out',
            minWidth: 0,
            mr: 3,
            ...(parent && { mr: 4.25, color: 'text.disabled' }),
          }}
        >
          {item.icon && <IconifyIcon icon={item.icon ?? ''} />}
        </ListItemIcon>
        <MenuItemTextWrapper>
          <Typography
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontSize: 15,
            }}
            noWrap
          >
            {item.title}
          </Typography>
          <Box
            className="menu-item-meta"
            sx={{
              display: 'flex',
              alignItems: 'center',
              '& svg': {
                color: 'text.secondary',
                transition: 'transform .25s ease-in-out',
                ...(activeGroup.includes(item.title) && {
                  transform: 'rotate(90deg)',
                }),
              },
            }}
          >
            <IconifyIcon fontSize="1.25rem" icon="bx:chevron-right" />
          </Box>
        </MenuItemTextWrapper>
      </ListItemButton>
      <Collapse
        component="ul"
        onClick={(e) => e.stopPropagation()}
        in={activeGroup.includes(item.title)}
        sx={{
          pl: 0,
          width: '100%',
          '& .MuiCollapse-wrapper': { pt: 1, pl: 0 },
        }}
      >
        <NavItems {...props} parent={item} navItems={item.children} />
      </Collapse>
    </SidebarListItem>
  );
};

NavDropdown.propTypes = {
  parent: PropTypes.object,
  item: PropTypes.object,
  activeGroup: PropTypes.array,
  currentActiveGroup: PropTypes.array,
  setActiveGroup: PropTypes.func,
  setCurrentActiveGroup: PropTypes.func,
};

export default NavDropdown;
