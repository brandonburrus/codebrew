import React from 'react';
import { Box, Heading, Flex, Text, Button } from '@chakra-ui/core';
import { CONTAINER_BREAKPOINTS, THEME, ROUTES } from '../appConfig';
import { useRouter } from 'next/router';

/**
 * Home page hero section
 */
function LandingHero() {
  const { push } = useRouter();

  return (
    <Flex
      backgroundImage='url(https://images.unsplash.com/photo-1568790309276-16462ea4161d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1050&q=80)'
      backgroundRepeat='no-repeat'
      backgroundSize='cover'
      backgroundPosition='center'
      backgroundColor='secondary'
      position='relative'
      alignItems='center'
    >
      {/* Background Gradient */}
      <Box
        background={`linear-gradient(115deg, ${THEME.colors.secondary}F2 5%,  ${THEME.colors.secondary}CD 95%)`}
        position='absolute'
        top='0'
        bottom='0'
        left='0'
        right='0'
      />

      {/* Hero content */}
      <Box
        w={CONTAINER_BREAKPOINTS}
        mx='auto'
        mb='3rem'
        px='2.2rem'
        py={['6rem', '6rem', '8rem', '10rem', '12rem']}
        position='relative'
      >
        <Heading color='white' mb='1.2rem' fontSize='3rem'>
          The Podcast all about Coding Bootcamps
        </Heading>
        <Text color='white' maxW='48em' fontSize='1.4rem'>
          Join Alex, Brandon, and Juan as they talk about how to break into the tech industry
          through the non-traditional route of attending a Coding Bootcamp!
        </Text>
        <Box mt='2rem'>
          <Button
            onClick={() => push(ROUTES.episodes)}
            mr='1rem'
            bg='primary'
            color='white'
            fontSize='1.2rem'
            p='1.6rem'
            mb='1rem'
            border='1px solid'
            borderColor='primary'
            _hover={{ bg: '#fff0' }}
          >
            Listen Now!
          </Button>
        </Box>
      </Box>
    </Flex>
  );
}

export default LandingHero;
