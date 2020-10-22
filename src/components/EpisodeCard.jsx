import React from 'react';
import { Box, Heading, Text, Button } from '@chakra-ui/core';
import { useRouter } from 'next/router';
import { ROUTES } from '../appConfig';
import EpisodeAudioControls from './EpisodeAudioControls';

/**
 * Card that displays episode details and an audio player
 */
function EpisodeCard(props) {
  const { episode, ...boxProps } = props;

  const { push } = useRouter();

  return (
    <Box
      bg='gray.800'
      borderLeft='0.5rem solid'
      borderLeftColor='primary'
      p='1.6rem'
      px='2rem'
      borderRadius='0.4rem'
      {...boxProps}
    >
      <Button
        variant='link'
        onClick={() => push(ROUTES.episodes + '/' + episode.id)}
        _focus={{ outline: 'none' }}
      >
        <Heading as='h4' color='white' fontSize='1.4rem' mb='0.5rem'>
          Episode {episode.episode}: {episode.title}
        </Heading>
      </Button>
      <Text color='white' mb='0.5rem'>
        {episode.description}{' '}
        <Button
          variant='link'
          onClick={() => push(ROUTES.episodes + '/' + episode.id)}
          color='primary'
          display='inline'
          pb='4px'
        >
          Read More
        </Button>
      </Text>
      <EpisodeAudioControls episode={episode} mt='1rem' />
    </Box>
  );
}

EpisodeCard.propTypes = {};

export default EpisodeCard;
