

const Typography = () => {
  return {
    MuiTypography: {
      styleOverrides: {
        root: ({ ownerState, theme }) => ({
          fontWeight: 500,
          lineHeight: '24px',
          letterSpacing: '0.3px',
          textTransform: 'none',
          
          color: theme.palette.text.primary, // Default color
          
          ...(ownerState.variant === 'h1' && {
            color: theme.palette.secondary.main, // Change color for h1 variant
          }),

          ...(ownerState.variant === 'h2' && {
            color: theme.palette.secondary.main, // Change color for h2 variant
          }),

          ...(ownerState.variant === 'body1' && {
            color: theme.palette.secondary.main, // Change color for body1 variant
          }),

         

          '&.MuiTypography-gutterBottom': {
            marginBottom: theme.spacing(2),
          },

          '&.MuiTypography-paragraph': {
            marginBottom: theme.spacing(3),
          },
        }),
      },
    },
  };
};

export default Typography;
