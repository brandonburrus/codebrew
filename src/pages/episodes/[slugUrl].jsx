import React, { useMemo } from 'react';
import episodes from '../../lib/episodes.json';
import useEpisode from '../../lib/useEpisode';
import EpisodeDescription from '../../components/EpisodeDescription';
import withLayout from '../../layout/withLayout';

/**
 * Page to display a single episodes content
 */
function SingleEpisodePage() {
  const episode = useEpisode();

  return episode ? <EpisodeDescription episode={episode} /> : <p>Episode doesn't exist!</p>;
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

export default withLayout(SingleEpisodePage);
