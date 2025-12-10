import { Link } from 'react-router-dom';
import React, { Fragment } from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import MuiMenuItem from '@mui/material/MenuItem';

const styles = {
  py: 2,
  px: 4,
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  color: 'text.secondary',
  textDecoration: 'none',
  '& svg': {
    mr: 2,
    fontSize: '1.25rem',
    color: 'text.secondary',
  },
};

const MenuItemWrapper = ({ children, option }) => {
  return (
    <Box
      component={option?.href ? Link : Box}
      href={option?.href || ''}
      sx={{ ...styles }}
    >
      {children}
    </Box>
  );
};

MenuItemWrapper.propTypes = {
  children: PropTypes.node,
  option: PropTypes.object,
};

const MenuItem = ({ option, handleClose, onClick }) => {
  return (
    <MuiMenuItem
      sx={{ p: 0 }}
      {...option.menuItemProps}
      onClick={(e) => {
        handleClose();
        onClick && onClick(option);
        option.menuItemProps && option.menuItemProps.onClick
          ? option.menuItemProps.onClick(e)
          : null;
      }}
    >
      <MenuItemWrapper option={option}>
        {option.icon ?? null}
        {option.text}
      </MenuItemWrapper>
    </MuiMenuItem>
  );
};

MenuItem.propTypes = {
  option: PropTypes.object,
  handleClose: PropTypes.func,
  onClick: PropTypes.func,
};

const TextOnlyMenu = ({ text, handleClose }) => {
  return <MuiMenuItem onClick={handleClose}>{text}</MuiMenuItem>;
};

TextOnlyMenu.propTypes = {
  text: PropTypes.string,
  handleClose: PropTypes.func,
};

const MenuOptions = ({ options, dropdownClose, onClick }) => {
  return (
    <>
      {options?.map((option, i) => {
        if (typeof option === 'string')
          return (
            <TextOnlyMenu
              key={`text-only-${i}`}
              text={option}
              handleClose={dropdownClose}
            />
          );
        else if ('divider' in option)
          return (
            option.divider && (
              <Divider key={`divider-${i}`} {...option.dividerProps} />
            )
          );
        else if ('content' in option) {
          const ContentWrapper = option?.closeOnClick ? Box : Fragment;
          return (
            <ContentWrapper
              key={`content-${i}`}
              {...(option?.closeOnClick && { onClick: dropdownClose })}
            >
              {option.content}
            </ContentWrapper>
          );
        } else
          return (
            <MenuItem
              key={`options-${i}`}
              option={option}
              handleClose={dropdownClose}
              onClick={onClick}
              permissionKeys={option?.permissionKeys}
            />
          );
      })}
    </>
  );
};

MenuOptions.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.oneOfType([PropTypes.string, PropTypes.object])
  ),
  dropdownClose: PropTypes.func,
  onClick: PropTypes.func,
};

export default MenuOptions;
