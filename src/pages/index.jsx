import React from 'react';
import Layout from '../components/Layout';
import LandingHero from '../components/LandingHero';

/**
 * Home page of the website
 */
function HomePage() {
  return (
    <Layout>
      {/* Home page landing hero */}
      <LandingHero />
    </Layout>
  );
}

export default HomePage;
