import { theme } from '@chakra-ui/core';

/**
 * Global-level general app configuration constants
 */

export const ROUTES = {
  home: '/',
  episodes: '/episodes',
};

export const CONTAINER_BREAKPOINTS = ['480px', '768px', '1024px', '1200px'];

export const THEME = {
  ...theme,
  colors: {
    ...theme.colors,
    primaryFg: '#709FEB',
    primaryBg: '#1C1826',
  },
};
