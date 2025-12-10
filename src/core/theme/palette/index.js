import colors from '../../../utils/colors';
import hexToRGBA from '../../../utils/hexToRGBA';

const   DefaultPalette = (mode) => {
  const { primary, secondary, dander, text, lightShades, common } = colors;

  return {
    mode: mode,

    primary: {
      light: hexToRGBA(primary.white, 0.5),
      main: primary.white,
      dark: primary.obsidianViolet,
      contrastText: common.white,
    },

    secondary: {
      light: hexToRGBA(secondary.Black, 0.5),
      main: secondary.Black,
      dark: secondary.meadowGreen,
      contrastText: common.white,
    },

    error: {
      light: dander.coralRed,
      main: dander.rubyRed,
      dark: dander.cherryWoodRed,
      contrastText: common.white,
    },

    warning: {
      light: '#FFB826',
      main: '#E89C00',
      dark: '#E89C00',
      contrastText: common.white,
    },

    info: {
      light: '#29CCEF',
      main: '#03C3EC',
      dark: '#03B1D7',
      contrastText: '',
    },

    success: {
      light: '#86E255',
      main: '#67C932',
      dark: '#67C932',
      contrastText: common.white,
    },

    grey: {
      50: '#FAFAFA',
      100: '#F5F5F5',
      200: '#EEEEEE',
      300: '#E0E0E0',
      400: '#BDBDBD',
      500: '#9E9E9E',
      600: '#757575',
      700: '#616161',
      800: '#424242',
      900: '#212121',
      A100: '#F5F5F5',
      A200: '#EEEEEE',
      A400: '#BDBDBD',
      A700: '#616161',
    },

    text: {
      primary: text.twilightViolet,
      secondary: text.harborGray,
      disabled: '',
    },

    background: {
      paper: common.white,
      default: lightShades.silverCloud,
    },
  };
};

export default DefaultPalette;
