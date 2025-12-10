import React from 'react';
import { Icon } from '@iconify/react';
import PropTypes from 'prop-types';

const IconifyIcon = ({ icon, fontSize = 22, color = 'black', ...rest }) => {
  return (
    <Icon icon={icon} fontSize={`${fontSize}px`} color={color} {...rest} />
  );
};

IconifyIcon.propTypes = {
  icon: PropTypes.string.isRequired,
  fontSize: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  color: PropTypes.string,
};

// Specific Icon Components with styles
export const VisibilityIconButton = (props) => (
  <IconifyIcon icon="mdi:eye-outline" color="black" {...props} />
);

export const EditIconButton = (props) => (
  <IconifyIcon icon="mdi:pencil-outline" color="black" {...props} />
);

export const DeleteIconButton = (props) => (
  <IconifyIcon icon="mdi:delete-outline" color="red" {...props} />
);

export default IconifyIcon;
