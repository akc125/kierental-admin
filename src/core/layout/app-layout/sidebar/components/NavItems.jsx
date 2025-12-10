import React from 'react';
import NavDropdown from './NavDropdown';
import NavLink from './NavLink';
import PropTypes from 'prop-types';

const NavItems = (props) => {
  const { navItems } = props;

  const resolveNavItemComponent = (item) => {
    if (item.children) return NavDropdown;

    return NavLink;
  };

  const RenderMenuItemsTemp = navItems?.map((item) => {
    const TagName = resolveNavItemComponent(item);

    return <TagName {...props} key={item.id} item={item} />;
  });

  return <>{RenderMenuItemsTemp}</>;
};

NavItems.propTypes = {
  navItems: PropTypes.array.isRequired,
};

export default NavItems;
