import React, { useState } from 'react';
import { ThemeProvider, CSSReset } from '@chakra-ui/core';
import { THEME } from '../appConfig';
import { VolumeContext } from '../lib/service/VolumeService';

import '../common/styles/app.css';

/**
 * Next.js root app component in the component tree
 */
function App(props) {
  const { Component: Page, pageProps } = props;
  const volumeState = useState(1.0);

  return (
    <ThemeProvider theme={THEME}>
      <CSSReset />
      <VolumeContext.Provider value={volumeState}>
        <Page {...pageProps} />
      </VolumeContext.Provider>
    </ThemeProvider>
  );
}

export default App;
