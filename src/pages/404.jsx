import React from 'react';
import Navbar from '../components/Navbar';
import withFooter from '../layout/withFooter';

function Custom404() {
  return (
    <div className='bg-white'>
      <Navbar />
      <div className='flex flex-col justify-center items-center px-4 md:px-8 text-center h-full mt-24'>
        <h1 className='text-2xl'>
          {' '}
          Oops, our bad. Looks like you found a page that doesn't exist (yet).
        </h1>

        <div className='w-full h-full flex justify-center my-8'>
          <iframe
            title='404: Page Not Found'
            src='https://giphy.com/embed/5wWf7GMbT1ZUGTDdTqM'
            width='480'
            height='351'
            frameBorder='0'
            className='giphy-embed aspect-ratio'
            allowFullScreen
          />
        </div>
        <h1 className='text-2xl'>Try one of the links above to find your way back. </h1>
      </div>
    </div>
  );
}

export default withFooter(Custom404);
