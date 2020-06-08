import { useRouter } from 'next/router';
import episodes from './episodes.json';

/**
 * Gets the episode for the current route slug url
 */
function useEpisode() {
  const { query } = useRouter();
  return episodes[query.slugUrl];
}

export default useEpisode;
