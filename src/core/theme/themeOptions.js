import deepmerge from 'deepmerge';

import breakpoints from './breakpoints';
import overrides from './overrides';
import palette from './palette';
import shadows from './shadows';
import spacing from './spacing';
import typography from './typography';

const themeOptions = () => {
  const mergedThemeConfig = deepmerge(
    {
      breakpoints: breakpoints(),
      palette: palette('light'),
      components: overrides(),
      ...spacing,
      typography: typography,
      shadows: shadows(),
    },
    {}
  );

  return mergedThemeConfig;
};

export default themeOptions;
