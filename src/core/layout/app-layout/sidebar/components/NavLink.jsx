import React, { useMemo } from 'react';
import ListItemIcon from '@mui/material/ListItemIcon';
import Typography from '@mui/material/Typography';
import clsx from 'clsx';
import IconifyIcon from '../../../../components/icon';
import {
  MenuItemTextWrapper,
  MenuNavLink,
  SidebarListItem,
} from './StyledComponents';
import PropTypes from 'prop-types';

import { useLocation } from 'react-router-dom';

const NavLink = ({ item, parent }) => {
  const location = useLocation();
  const path = location.pathname;

  const isNavLinkActive = useMemo(() => path === item.path, [item.path, path]);

  return (
    <SidebarListItem
      disablePadding
      disableGutters
      sx={{
        ...(!parent && {
          mt: 1.5,
        }),
      }}
    >
      <MenuNavLink
        disabled={item.disabled || false}
        href={!item.path ? '/' : `${item.path}`}
        {...(item.disabled && { tabIndex: -1 })}
        {...(item.openInNewTab ? { target: '_blank' } : null)}
        className={clsx(
          {
            'link-active': isNavLinkActive,
            'link-active-parent': isNavLinkActive && parent,
          },
          'list-item-button'
        )}
        onClick={(e) => {
          if (!item.path) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        <ListItemIcon
          sx={{
            transition: 'margin .25s ease-in-out',
            '& svg': { transition: 'transform .25s ease-in-out' },
            minWidth: 0,
            mr: 3,
            ...(parent && { pl: 1.5, mr: 2.25 }),
          }}
        >
          {parent ? (
            <IconifyIcon icon="bxs:circle" fontSize={7} />
          ) : (
            <IconifyIcon icon={item?.icon ?? ''} />
          )}
        </ListItemIcon>
        <MenuItemTextWrapper>
          <Typography sx={{ fontSize: 15 }} noWrap>
            {item.title}
          </Typography>
        </MenuItemTextWrapper>
      </MenuNavLink>
    </SidebarListItem>
  );
};

NavLink.propTypes = {
  item: PropTypes.object,
  parent: PropTypes.bool,
};

export default NavLink;
