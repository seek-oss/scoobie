import { style } from '@vanilla-extract/css';
import { colorModeStyle, vars } from 'braid-design-system/css';

export const divider = style([
  {
    display: 'block',
    height: '100%',
    width: vars.borderWidth.standard,
  },
  colorModeStyle({
    darkMode: {
      backgroundColor: vars.borderColor.field,
    },
    lightMode: {
      backgroundColor: vars.borderColor.neutralLight,
    },
  }),
]);
