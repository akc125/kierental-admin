'use client';

import MuiAppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import MuiToolbar from '@mui/material/Toolbar';

import hexToRGBA from '../../../../../utils/hexToRGBA';

export const AppBar = styled(MuiAppBar)(({ theme }) => ({
  borderRadius: 0,
  height: '100%',
  transition: 'none',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'transparent',
  color: theme.palette.text.primary,
}));

export const Toolbar = styled(MuiToolbar)(({ theme }) => ({
  width: '100%',
  height: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderRadius: 0,
  backdropFilter: 'saturate(200%) blur(6px)',
  padding: `${theme.spacing(0, 6)} !important`,
  backgroundColor: hexToRGBA(theme.palette.background.paper, 0.95),
  boxShadow: theme.shadows[4],
}));

export const ProfileBadge = styled('div')(({ theme }) => ({
  width: 45,
  height: 45,
  borderRadius: 50,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: theme.typography.fontWeightBold,
  color: theme.palette.common.white,
  backgroundColor: theme.palette.primary.main,
  overflow: 'hidden',
}));

export const DropDownHeaderContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2, 4),
  display: 'flex',
  alignItems: 'center',

  '& .user-detail-wrapper': {
    marginLeft: theme.spacing(3),
    display: 'flex',
    alignItems: 'flex-start',
    flexDirection: 'column',
  },

  '& .name-label': {
    fontWeigth: theme.typography.fontWeightMedium,
  },

  '& .email-label': {
    color: 'text.primary',
  },
}));

export const ToggleButtonWrapper = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  marginRight: 2,
}));

export const TranslateBox = styled(Box)(({ theme }) => ({
  border:`1px solid ${theme.palette.grey[300]}`,
  padding:theme.spacing(1,2),
  borderRadius:theme.shape.borderRadius
}))
