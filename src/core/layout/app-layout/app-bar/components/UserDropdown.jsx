import React, { useMemo } from 'react';

import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import AppMenu from '../../../../components/app-menu';
import Icon from '../../../../components/icon';
import { useAuth } from '../../../../../hooks/useAuth';
import { getInitials } from '../../../../../utils/getInitials';

import { DropDownHeaderContainer, ProfileBadge } from './StyledComponents';

const UserDropdown = () => {
  const { logout, user } = useAuth();

  const getProfileAvatar = useMemo(() => {
    const getUserNameInitials = getInitials(user?.userName ?? 'U C');

    return user?.photo && typeof user?.photo === 'string' ? (
      <Avatar
        alt="user-avatar"
        src={user?.photo}
        sx={{ width: '100%', height: '100%' }}
      />
    ) : (
      <Avatar sx={{ width: '100%', height: '100%' }}>
        {getUserNameInitials}
      </Avatar>
    );
  }, [user?.name, user?.photo]);

  const userDropdownHeader = (
    <DropDownHeaderContainer>
      <ProfileBadge>{getProfileAvatar}</ProfileBadge>
      <Box className="user-detail-wrapper">
        <Typography className="name-label">{user?.name ?? ''}</Typography>
        <Typography variant="body2" className="email-label">
          {user?.email ?? ''}
        </Typography>
      </Box>
    </DropDownHeaderContainer>
  );

  return (
    <AppMenu
      renderMenuIcon={<ProfileBadge>{getProfileAvatar}</ProfileBadge>}
      options={[
        { content: userDropdownHeader },
        { divider: true },
        {
          text: 'Sign out',
          icon: <Icon icon="bx:power-off" />,
          menuItemProps: { onClick: logout },
        },
      ]}
    />
  );
};

export default UserDropdown;
