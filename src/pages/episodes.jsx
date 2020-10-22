import React, { useState } from 'react';
import Layout from '../components/Layout';
import EpisodeCard from '../components/EpisodeCard';
import PaginationControl from '../components/PaginationControl';
import usePaginatedEpisodes from '../lib/usePaginatedEpisodes';
import { CONTAINER_BREAKPOINTS } from '../appConfig';
import { Box, Heading } from '@chakra-ui/core';

/**
 * Page to display a list of all the podcast episodes
 */
function AllEpisodesPage() {
  const [page, setPage] = useState(0);
  const [latestEpisodes, numOfPages] = usePaginatedEpisodes(page, 5, 'desc');

  console.log(page);

  return (
    <Layout>
      <Box bg='gray.700' flexGrow={1} pt='2rem'>
        <Box maxW={CONTAINER_BREAKPOINTS} mx='auto' px='2rem'>
          <Heading fontSize='2rem' color='white' mb='1.6rem'>
            Episodes
          </Heading>
          {latestEpisodes.map(episode => (
            <EpisodeCard episode={episode} key={episode.id} mb='2rem' />
          ))}
          {numOfPages > 1 && (
            <PaginationControl currentPage={page} numPages={numOfPages} onPageChange={setPage} />
          )}
        </Box>
      </Box>
    </Layout>
  );
}

export default AllEpisodesPage;
