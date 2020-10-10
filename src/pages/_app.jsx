import React from 'react';
import { ThemeProvider, CSSReset } from '@chakra-ui/core';
import { THEME } from '../appConfig';

import '../common/styles/app.css';

/**
 * Next.js root app component in the component tree
 */
function App(props) {
  const { Component: Page, pageProps } = props;

  return (
    <ThemeProvider theme={THEME}>
      <CSSReset />
      <Page {...pageProps} />
    </ThemeProvider>
  );
}

export default App;
