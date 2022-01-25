import React from 'react';
import withLayout from '../layout/withLayout';

function Custom404() {
  return (
    <div className='bg-white h-screen'>
      <div className='flex flex-col justify-center items-center px-4 md:px-8 text-center h-full my-2 md:my-24'>
        <h1 className='text-2xl'>
          Oops, our bad. Looks like you found a page that doesn't exist (yet).
        </h1>

        <div className='w-full h-full flex justify-center md:my-8'>
          <iframe
            title='404: Page Not Found'
            src='https://giphy.com/embed/5wWf7GMbT1ZUGTDdTqM'
            width='480'
            height='351'
            frameBorder='0'
            className='giphy-embed aspect-auto'
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
const pageType = 'Not Found';
export default withLayout(Custom404, pageType);
