import React from 'react';
import { Box, Heading, Button } from '@chakra-ui/core';
import Layout from '../components/Layout';
import LandingHero from '../components/LandingHero';
import usePaginatedEpisodes from '../lib/usePaginatedEpisodes';
import { CONTAINER_BREAKPOINTS, ROUTES } from '../appConfig';
import EpisodeCard from '../components/EpisodeCard';
import { useRouter } from 'next/router';

/**
 * Home page of the website
 */
function HomePage() {
  const { push } = useRouter();
  const [latestEpisodes] = usePaginatedEpisodes(0, 3, 'desc');

  return (
    <Layout>
      {/* Home page landing hero */}
      <LandingHero />

      {/* Latest Episodes */}
      <Box bg='gray.700'>
        <Box maxW={CONTAINER_BREAKPOINTS} mx='auto' p='2rem' py='4rem'>
          <Heading as='h3' fontSize='1.8rem' color='white' mb='2rem'>
            Latest Episodes
          </Heading>
          {latestEpisodes.map(episode => (
            <EpisodeCard episode={episode} key={episode.id} mb='2rem' />
          ))}
          <Button
            onClick={() => push(ROUTES.episodes)}
            variant='outline'
            borderColor='primary'
            color='white'
            fontSize='1.2rem'
            mt='1rem'
            p='1.6rem'
            _hover={{ bg: 'primary' }}
          >
            View More Episodes
          </Button>
        </Box>
      </Box>
    </Layout>
  );
}

export default HomePage;
