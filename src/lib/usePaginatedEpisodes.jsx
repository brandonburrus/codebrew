import { useMemo } from 'react';
import episodes from './episodes.json';
import { chunk } from 'lodash';

/**
 * Hook to get a paginated list of podcast episodes
 *
 * @param {number} [page=0] The current page from the page list to return
 * @param {number} [pageSize=10] The number of episodes to include in each page
 * @param {'asc'|'desc'} [sort='asc'] The episode sorting
 *
 * @return {[object[], number]} Tuple of the current page, and the number of available pages
 */
function usePaginatedEpisodes(page = 0, pageSize = 10, sort = 'asc') {
  const episodeList = useMemo(() => {
    // Get episodes as an array, merging in the id as a property to each episode obj
    const list = Object.entries(episodes).reduce(
      (ls, [id, episode]) => [...ls, { ...episode, id }],
      []
    );

    if (sort === 'asc') {
      list.sort((episodeA, episodeB) => episodeA.episode - episodeB.episode);
    } else {
      list.sort((episodeA, episodeB) => episodeB.episode - episodeA.episode);
    }

    return list;
  }, [sort]);

  const episodePages = useMemo(() => {
    return chunk(episodeList, pageSize);
  }, [episodeList, pageSize]);

  return [episodePages[page], episodePages.length];
}

export default usePaginatedEpisodes;
