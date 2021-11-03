import React from 'react';
import withLayout from '../layout/withLayout';

import 'tailwindcss/tailwind.css';

/**
 * Home page of the website
 */
function HomePage() {
  return (
    <>
      <h1 className='text-5xl text-red-500 font-black'>Hello World! This is </h1>
      <h1 className='text-7xl bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-green-500 font-black'>
        Tailwind CSS
      </h1>
    </>
  );
}

export default withLayout(HomePage);
