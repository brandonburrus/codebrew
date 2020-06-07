import React from 'react';
import { useRouter } from 'next/router';

/**
 * Page to display a single episodes content
 */
function SingleEpisodePage() {
  const { query } = useRouter();
  return <h1>Episode Page for {query.slugUrl}</h1>;
}

export default SingleEpisodePage;
