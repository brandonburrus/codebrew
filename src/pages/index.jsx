import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import PodcastPlatforms from '../components/PodcastPlatforms';
import LatestEpisodes from '../components/LatestEpisodes';
import withFooter from '../layout/withFooter';

import 'tailwindcss/tailwind.css';

function HomePage() {
  return (
    <div className='bg-white'>
      <Header />
      <main>
        <Hero />
        <PodcastPlatforms />
        <LatestEpisodes />
      </main>
    </div>
  );
}

export default withFooter(HomePage);
