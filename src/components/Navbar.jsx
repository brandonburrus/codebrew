import React from 'react';
import { Box, Heading, Flex, Button, Link } from '@chakra-ui/core';
import { useRouter } from 'next/router';
import { ROUTES, CONTAINER_BREAKPOINTS, THEME } from '../appConfig';
import { CgCoffee as CoffeeIcon } from 'react-icons/cg';
import { GiHamburgerMenu as HamburgerIcon } from 'react-icons/gi';
import { capitalize } from 'lodash';

/**
 * Site top navigation bar
 */
function Navbar() {
  const { asPath: currentHref } = useRouter();

  return (
    <Box bg='primaryBg' w='100%' maxW='100vw' minW={CONTAINER_BREAKPOINTS[0]}>
      <Flex
        as='header'
        flexDir='row'
        alignItems='center'
        bg='primaryBg'
        maxW={CONTAINER_BREAKPOINTS}
        m='auto'
        pl='2.2rem'
        pr={['1.4rem', '1.4rem', '2.2rem']}
      >
        {/* Main Header Text */}
        <a
          href={ROUTES.home}
          style={{ display: 'flex', flexDirection: 'row', padding: '1.2rem 0' }}
        >
          <Box as={CoffeeIcon} color='primaryFg' w='2.4rem' h='2.4rem' mr='0.75rem' />
          <Heading color='primaryFg' fontSize='2rem' flexGrow={1}>
            The Codebrew Podcast
          </Heading>
        </a>
        <Box flexGrow={1} />

        {/* Site navigation items */}
        <Box as='nav' display={['none', 'none', 'flex']} flexDir='row'>
          {Object.entries(ROUTES).map(([routeName, routeHref]) => (
            <Link
              href={routeHref}
              key={routeHref}
              bg='none'
              color='white'
              fontSize='1.3rem'
              mx='1.2rem'
              py='1.12rem'
              display='block'
              borderBottom={
                routeHref === currentHref ? '5px solid ' + THEME.colors.primaryFg : undefined
              }
              borderTop='5px solid #fff0'
              textDecoration='none'
              _hover={{ color: 'primaryFg' }}
              _focus={{ outline: 0 }}
            >
              {capitalize(routeName)}
            </Link>
          ))}
        </Box>

        {/* Mobile navigation hamburger btn */}
        <Button
          bg='none'
          p='0'
          display={['block', 'block', 'none']}
          _hover={{ bg: 'none' }}
          _active={{ bg: 'none' }}
          _focus={{ bg: 'none' }}
          outline='none'
        >
          <Box as={HamburgerIcon} color='white' w='2.1rem' h='2.1rem' />
        </Button>

        {/* TODO: Mobile navigation drawer */}
      </Flex>
    </Box>
  );
}

export default Navbar;
