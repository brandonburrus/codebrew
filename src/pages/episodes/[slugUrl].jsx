import React, { useMemo } from 'react';
import episodes from '../../lib/episodes.json';
import useEpisode from '../../lib/useEpisode';

/**
 * Page to display a single episodes content
 */
function SingleEpisodePage() {
  const episode = useEpisode();

  return episode ? (
    <div>
      {/* eslint-disable-next-line react/no-danger */}
      <div dangerouslySetInnerHTML={episode.markup} />
      {/* <audio controls> */}
      {/*   <source src={episode.audioUrl} type='audio/mpeg' /> */}
      {/* </audio> */}
    </div>
  ) : (
    <p>Episode doesn't exist!</p>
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
