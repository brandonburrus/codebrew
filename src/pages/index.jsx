import React from 'react';
import Hero from '../components/Hero';
import LatestEpisodes from '../components/LatestEpisodes';
import Navbar from '../components/Navbar';
import PodcastPlatforms from '../components/PodcastPlatforms';
import withFooter from '../layout/withFooter';

function HomePage() {
  return (
    <div className='bg-white'>
      <Navbar />
      <main>
        <Hero />
        <PodcastPlatforms />
        <LatestEpisodes />
      </main>
    </div>
  );
}

export default withFooter(HomePage);
