import React from 'react';
import EpisodeCard from '../EpisodeCard';
import usePaginatedEpisodes from '../../lib/usePaginatedEpisodes';
import { Box, Heading, Button, Flex } from '@chakra-ui/core';
import { CONTAINER_BREAKPOINTS, ROUTES } from '../../appConfig';
import { useRouter } from 'next/router';

/**
 * Home page 'latest episodes' section
 */
function LatestEpisodes() {
  const { push } = useRouter();
  const [latestEpisodes] = usePaginatedEpisodes(0, 3, 'desc');

  return (
    <Box bg='gray.700'>
      <Box maxW={CONTAINER_BREAKPOINTS} mx='auto' p='2rem' py='3rem'>
        <Heading as='h3' fontSize='1.8rem' color='white' mb='2rem'>
          Latest Episodes
        </Heading>
        {latestEpisodes.map(episode => (
          <EpisodeCard episode={episode} key={episode.id} mb='2rem' />
        ))}
        <Flex>
          <Button
            onClick={() => push(ROUTES.episodes)}
            variant='outline'
            borderColor='primary'
            color='white'
            fontSize='1rem'
            mt='0.5rem'
            mx='auto'
            p='1.4rem'
            _hover={{ bg: 'primary' }}
          >
            View More Episodes
          </Button>
        </Flex>
      </Box>
    </Box>
  );
}

export default LatestEpisodes;
