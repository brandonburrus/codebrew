import React from 'react';
import Layout from '../../components/Layout';
import episodes from '../../lib/episodes.json';
import useEpisode from '../../lib/useEpisode';
import { Box, Heading, Text } from '@chakra-ui/core';
import { CONTAINER_BREAKPOINTS } from '../../appConfig';
import dayjs from 'dayjs';
import css from '../../common/styles/episode-markup.module.css';
import EpisodeAudioControls from '../../components/EpisodeAudioControls';

/**
 * Page to display a single episodes content
 */
function SingleEpisodePage() {
  const episode = useEpisode();

  return (
    <Layout>
      <Box bg='gray.700' flexGrow={1}>
        <Box maxW={CONTAINER_BREAKPOINTS} mx='auto' p='2rem'>
          <Heading color='white' mb='0.4rem'>
            Episode {episode.episode}: {episode.title}
          </Heading>
          <Text color='white'>Posted on {dayjs(episode.date).format('dddd[, ]MMMM YYYY')}</Text>
          <Box bg='gray.800' borderRadius='0.6rem' mt='2rem' mb='1.6rem' p='1rem'>
            <EpisodeAudioControls episode={episode} />
          </Box>
          <Heading size='lg' color='white' mb='0.2rem'>
            Show Notes
          </Heading>
          <Box
            borderBottom='1px solid'
            borderColor='white'
            mt='0.6rem'
            mb='1rem'
            minW='20rem'
            w='33%'
          />
          {episode ? (
            // eslint-disable-next-line react/no-danger
            <div dangerouslySetInnerHTML={episode.markup} className={css.episodeMarkup} />
          ) : (
            <p>Episode doesn't exist!</p>
          )}
        </Box>
      </Box>
    </Layout>
  );
}

export async function getStaticProps() {
  return { props: {} };
}

export async function getStaticPaths() {
  return {
    paths: Object.keys(episodes).map(slugUrl => ({
      params: { slugUrl },
    })),
    fallback: false,
  };
}

export default SingleEpisodePage;
