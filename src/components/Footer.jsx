import React from 'react';
import { Box, Text } from '@chakra-ui/core';

function Footer() {
  return (
    <Box as='footer' bg='gray.900' p='1rem'>
      <Text textAlign='center' color='white'>
        Copyright &copy; {new Date().getFullYear()} The Codebrew Podcast
      </Text>
    </Box>
  );
}

export default Footer;
