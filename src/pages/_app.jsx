import React from 'react';
import { ThemeProvider, CSSReset } from '@chakra-ui/core';
import theme from '../lib/theme';

/**
 * Next.js root app component in the component tree
 */
function App(props) {
  const { Component: Page, pageProps } = props;

  return (
    <ThemeProvider theme={theme}>
      <CSSReset />
      <Page {...pageProps} />
    </ThemeProvider>
  );
}

export default App;
