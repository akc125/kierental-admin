import MuiButton from './button';
import MuiList from './list';
import Typography from './typography';

const Overrides = () => {
  const list = MuiList();
  const button = MuiButton();
  const typography = Typography();

  return Object.assign(list, button, typography);
};

export default Overrides;
