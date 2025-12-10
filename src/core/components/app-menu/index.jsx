import React, { useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import PropTypes from 'prop-types';
import Icon from '../icon';
import MenuOptions from './MenuOptions';

const AppMenu = ({
  iconButtonProps,
  iconProps,
  menuProps,
  icon,
  renderMenuIcon,
  options,
  sx,
  onClick,
}) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const menuDirection = 'left';

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const renderMenu = () => {
    if (!renderMenuIcon) {
      return (
        <IconButton {...iconButtonProps}>
          {icon ?? <Icon icon="bx:dots-vertical-rounded" {...iconProps} />}
        </IconButton>
      );
    }

    return renderMenuIcon;
  };

  return (
    <>
      <Box aria-haspopup="true" onClick={handleClick}>
        {renderMenu()}
      </Box>
      <Menu
        keepMounted
        anchorEl={anchorEl}
        onClose={handleClose}
        open={Boolean(anchorEl)}
        anchorOrigin={{ vertical: 'bottom', horizontal: menuDirection }}
        transformOrigin={{ vertical: 'top', horizontal: menuDirection }}
        {...menuProps}
        {...(sx && {
          sx,
        })}
      >
        <MenuOptions
          options={options}
          dropdownClose={handleClose}
          onClick={onClick}
        />
      </Menu>
    </>
  );
};

AppMenu.propTypes = {
  iconButtonProps: PropTypes.object,
  iconProps: PropTypes.object,
  menuProps: PropTypes.object,
  icon: PropTypes.string,
  renderMenuIcon: PropTypes.node,
  options: PropTypes.array,
  sx: PropTypes.object,
  onClick: PropTypes.func,
};

export default AppMenu;
