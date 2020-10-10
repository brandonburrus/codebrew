import React from 'react';
import { Box } from '@chakra-ui/core';
import Navbar from './Navbar';
import PropTypes from 'prop-types';

/**
 * Main site layout that should wrap every page
 */
function Layout(props) {
  const { children } = props;

  return (
    <Box flexGrow={1} maxW='100vw'>
      <Navbar />
      {children}
    </Box>
  );
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
