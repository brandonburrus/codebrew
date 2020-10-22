import React from 'react';
import { Flex } from '@chakra-ui/core';
import Navbar from './Navbar';
import Footer from './Footer';
import PropTypes from 'prop-types';

/**
 * Main site layout that should wrap every page
 */
function Layout(props) {
  const { children } = props;

  return (
    <Flex direction='column' w='100vw'>
      <Flex direction='column' flexGrow={1}>
        <Navbar />
        {children}
      </Flex>
      <Footer />
    </Flex>
  );
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
