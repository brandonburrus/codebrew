import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import EpisodeCard from '../components/EpisodeCard';
import PaginationControl from '../components/PaginationControl';
import useCycle from '../lib/useCycle';
import usePaginatedEpisodes from '../lib/usePaginatedEpisodes';
import { CONTAINER_BREAKPOINTS } from '../appConfig';
import { Box, Heading, Flex, Button } from '@chakra-ui/core';
import { FaSortAlphaUp as AscendingIcon, FaSortAlphaDown as DescendingIcon } from 'react-icons/fa';

const NUM_OF_EPISODES_PER_PAGE = 5;

/**
 * Page to display a list of all the podcast episodes
 */
function AllEpisodesPage() {
  const [page, setPage] = useState(0);
  const [sort, toggleSort] = useCycle('desc', 'asc');
  const [latestEpisodes, numOfPages] = usePaginatedEpisodes(page, NUM_OF_EPISODES_PER_PAGE, sort);

  useEffect(() => {
    setPage(0);
  }, [sort]);

  return (
    <Layout>
      <Box bg='gray.700' flexGrow={1} pt='2rem'>
        <Box maxW={CONTAINER_BREAKPOINTS} mx='auto' px='2rem'>
          <Flex mb='1.6rem'>
            <Heading fontSize='2rem' color='white' flexGrow={1}>
              Episodes
            </Heading>
            {(numOfPages > 1 || latestEpisodes.length > 1) && (
              <Button
                bg='none'
                color='white'
                p={0}
                mt='3px'
                onClick={toggleSort}
                _hover={{ bg: 'none' }}
                _active={{ bg: 'none' }}
                aria-label={
                  sort === 'desc' ? 'sort episodes by descending' : 'sort episodes by ascending'
                }
              >
                <Box as={sort === 'desc' ? DescendingIcon : AscendingIcon} w='1.5rem' h='1.5rem' />
              </Button>
            )}
          </Flex>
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
