import Box from '@mui/material/Box';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';

export const SideDrawer = styled(Paper)(({ theme }) => ({
  overflow: 'hidden',
  borderRadius: 0,
  minWidth: 270,
  height: '100%',
  backgroundColor: theme.palette.primary.main,
  transition: 'margin-left .35s ease-in-out, box-shadow .25s ease-in-out',

  '&.sidebar-hide': {
    marginLeft: -300,
    position: 'fixed',
    top: 0,
    zIndex: theme.zIndex.drawer,
  },

  '&.responsive-sidebar': {
    position: 'fixed',
    top: 0,
    zIndex: theme.zIndex.drawer,
    transition: 'margin-left .35s ease-in-out, box-shadow .25s ease-in-out',
  },

  '& ul': {
    listStyle: 'none',
  },
}));

export const SidebarListItem = styled(ListItem)(({ theme }) => ({
  '& .list-item-button': {
    borderRadius: theme.shape.borderRadius,
    width: '100%',
    transition: 'padding .25s ease-in-out',
    padding: theme.spacing(2.5),

    '& .MuiTypography-root, & svg': {
      color: theme.palette.common.black,
      fontWeight: theme.typography.fontWeightMedium,
    },
  },

  '&.Mui-selected': {
    '&, &:hover': {
      backgroundColor: theme.palette.common.black,
    },

    '& .MuiTypography-root, & svg': {
      color: theme.palette.primary.main,
    },

    '& + .MuiCollapse-root .Mui-selected': {
      '&, &:hover': {
        backgroundColor: theme.palette.common.black,
      },

      '& .MuiTypography-root, & svg': { color: theme.palette.primary.main },
    },
  },

  '& .active-group': {
    backgroundColor: theme.palette.common.white,

    '& .MuiTypography-root': {
      color: theme.palette.common.black,
    },
  },

  '& .link-active': {
    backgroundColor: theme.palette.common.black,

    ':hover': {
      backgroundColor: theme.palette.common.black,
    },

    '& .MuiTypography-root, & svg': {
      color: theme.palette.primary.main,
      fontWeight: theme.typography.fontWeightMedium,
    },
  },

  '& .link-active-parent': {
    backgroundColor: theme.palette.common.black,

    ':hover': {
      backgroundColor: theme.palette.common.black,
    },

    '& .MuiTypography-root': {
      fontWeight: theme.typography.fontWeightMedium,
      color: theme.palette.common.white,
    },

    '& svg': {
      color: theme.palette.common.white,
      transform: 'scale(1.35)',
      filter: `drop-shadow(0 0 2px ${theme.palette.common.white})`,
    },
  },
}));

export const MenuItemTextWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  justifyContent: 'space-between',
  transition: 'opacity .25s ease-in-out',
  overflow: 'hidden',
}));

export const MenuNavLink = styled(ListItemButton)(({ theme }) => ({
  width: '100%',
  margin: theme.spacing(0, 4),
  transition: 'padding .25s ease-in-out',
  borderRadius: theme.shape.borderRadius,
}));
