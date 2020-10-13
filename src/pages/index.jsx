import React from 'react';
import Layout from '../components/Layout';
import LandingHero from '../components/LandingHero';
import LatestEpisodes from '../components/home/LatestEpisodes';

/**
 * Home page of the website
 */
function HomePage() {
  return (
    <Layout>
      <LandingHero />
      <LatestEpisodes />
    </Layout>
  );
}

export default HomePage;
