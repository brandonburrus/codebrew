import React from 'react';
import Hero from '../components/Hero';
import LatestEpisodes from '../components/LatestEpisodes';
import PodcastPlatforms from '../components/PodcastPlatforms';
import withLayout from '../layout/withLayout';

function HomePage() {
  return (
    <div className='bg-white'>
      <main>
        <Hero />
        <PodcastPlatforms />
        <LatestEpisodes />
      </main>
    </div>
  );
}
const pageType = 'Home';
export default withLayout(HomePage, pageType);
