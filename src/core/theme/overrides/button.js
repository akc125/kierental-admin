import hexToRGBA from "../../../utils/hexToRGBA";

const Button = () => {
  return {
    MuiButton: {
      styleOverrides: {
        root: ({ ownerState, theme }) => ({
          fontWeight: 500,
          lineHeight: '24px',
          letterSpacing: '0.3px',
          textTransform: 'none',

          ...(ownerState.size === 'medium' &&
            ownerState.variant === 'text' && {
              padding: theme.spacing(1.75, 5),
            }),
          '&:not(.MuiButtonGroup-grouped)': {
            transition: 'all 0.2s ease-in-out',
            '&:hover': {
              transform: 'translateY(-1px)',
            },
          },
        }),
        contained: ({ theme }) => ({
          boxShadow: theme.shadows[3],
          padding: theme.spacing(1.75, 5),
          color: theme.palette.common.white,
          backgroundColor: theme.palette.common.black,
        }),
        containedPrimary: ({ theme }) => ({
          '&:not(.Mui-disabled), &.MuiButtonGroup-grouped:not(.Mui-disabled)': {
            boxShadow: `0 2px 4px 0 ${hexToRGBA(theme.palette.secondary.main, 0.4)}`,
          },
        }),
        containedSecondary: ({ theme }) => ({
          '&:not(.Mui-disabled), &.MuiButtonGroup-grouped:not(.Mui-disabled)': {
            boxShadow: `0 2px 4px 0 ${hexToRGBA(theme.palette.secondary.main, 0.4)}`,
          },
        }),
        containedSuccess: ({ theme }) => ({
          '&:not(.Mui-disabled), &.MuiButtonGroup-grouped:not(.Mui-disabled)': {
            boxShadow: `0 2px 4px 0 ${hexToRGBA(theme.palette.success.main, 0.4)}`,
          },
        }),
        containedError: ({ theme }) => ({
          '&:not(.Mui-disabled), &.MuiButtonGroup-grouped:not(.Mui-disabled)': {
            boxShadow: `0 2px 4px 0 ${hexToRGBA(theme.palette.error.main, 0.4)}`,
          },
        }),
        containedWarning: ({ theme }) => ({
          '&:not(.Mui-disabled), &.MuiButtonGroup-grouped:not(.Mui-disabled)': {
            boxShadow: `0 2px 4px 0 ${hexToRGBA(theme.palette.warning.main, 0.4)}`,
          },
        }),
        containedInfo: ({ theme }) => ({
          '&:not(.Mui-disabled), &.MuiButtonGroup-grouped:not(.Mui-disabled)': {
            boxShadow: `0 2px 4px 0 ${hexToRGBA(theme.palette.info.main, 0.4)}`,
          },
        }),
        outlined: ({ theme }) => ({
          padding: theme.spacing(1.5, 4.75),
        }),
        sizeSmall: ({ theme, ownerState }) => ({
          borderRadius: 4,
          ...(ownerState.variant === 'text' && {
            padding: theme.spacing(1, 3.5),
          }),
          ...(ownerState.variant === 'contained' && {
            padding: theme.spacing(1, 3.5),
          }),
          ...(ownerState.variant === 'outlined' && {
            padding: theme.spacing(0.75, 3.25),
          }),
        }),
        sizeLarge: ({ theme, ownerState }) => ({
          borderRadius: 8,
          ...(ownerState.variant === 'text' && {
            padding: theme.spacing(2, 6.5),
          }),
          ...(ownerState.variant === 'contained' && {
            padding: theme.spacing(2, 6.5),
          }),
          ...(ownerState.variant === 'outlined' && {
            padding: theme.spacing(1.75, 6.25),
          }),
        }),
      },
    },
  };
};

export default Button;
