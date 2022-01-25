import React from 'react';
import episodes from '../lib/episodes.json';
import withLayout from '../layout/withLayout';

/**
 * Page to display a list of all the podcast episodes
 */
function AllEpisodesPage() {
  return (
    <div className='bg-gray-900 py-8 min-h-screen'>
      <div className='max-w-4xl mx-auto'>
        <div className='grid grid-cols-1 gap-4 px-4'>
          {Object.entries(episodes).map(([slug, episode]) => (
            <div
              key={episode.episode}
              className='relative rounded-lg border border-gray-300 bg-gray-50 p-4 shadow-sm flex items-center hover:border-indigo-400 focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500'
            >
              <div className='flex-shrink-0 relative hidden sm:block'>
                <a href={`/episodes/${slug}`}>
                  <img
                    className='h-32 w-32 md:h-44 md:w-44 rounded-md'
                    src='/podcast-artwork.jpg'
                    alt='Podcast Artwork'
                  />
                  <div className='absolute inset-0 bg-indigo-800 mix-blend-overlay rounded-md' />
                </a>
              </div>
              <div className='flex flex-col w-full h-full px-1 sm:ml-3'>
                <div className='flex-grow'>
                  <a href={`/episodes/${slug}`} className='focus:outline-none grow'>
                    <p className='text-md sm:text-lg font-medium text-indigo-600'>
                      {episode.title}
                    </p>
                    <p className='text-base text-gray-600 truncate pb-2'>{episode.description}</p>
                  </a>
                </div>
                <div className='w-full'>
                  <audio controls className='w-full rounded'>
                    <source src={episode.audioUrl} type='audio/mpeg' />
                  </audio>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
const pageType = 'Episodes';
export default withLayout(AllEpisodesPage, pageType);
