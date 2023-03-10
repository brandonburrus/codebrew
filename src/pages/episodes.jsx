import React from 'react';
import episodes from '../lib/episodes.json';
import withLayout from '../layout/withLayout';
import { PageSchema } from '../components/Schemas';

const EPISODES = Object.entries(episodes).sort((a, b) => {
  if (a[1].episode < b[1].episode) {
    return 1;
  }
  return -1;
});
const SCHEMA_VALUES = [...Object.values(episodes)];

/**
 * Page to display a list of all the podcast episodes
 */
function AllEpisodesPage() {
  const NOW = new Date().getTime();
  return (
    <>
      <PageSchema episodes={SCHEMA_VALUES} namePostfix='Episodes' />
      <div className='min-h-screen py-8 bg-gray-900'>
        <div className='max-w-4xl mx-auto'>
          <div className='px-4 grid grid-cols-1 gap-4'>
            <h1 className='text-3xl font-bold text-indigo-500'>Latest Episodes</h1>

            {EPISODES.filter(([, episode]) => new Date(episode.date).getTime() < NOW).map(
              ([slug, episode]) => (
                <div
                  key={episode.episode}
                  className='relative flex items-center p-4 border border-gray-300 rounded-lg bg-gray-50 shadow-sm hover:border-indigo-400 focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500'
                >
                  <div className='relative flex-shrink-0 hidden sm:block'>
                    <a href={`/episodes/${slug}`}>
                      <img
                        className='w-32 h-32 md:h-44 md:w-44 rounded-md'
                        src='/podcast-artwork.jpg'
                        alt='Podcast Artwork'
                      />
                    </a>
                  </div>
                  <div className='flex flex-col h-full px-1 sm:ml-3'>
                    <div className='flex-grow'>
                      <a href={`/episodes/${slug}`} className='focus:outline-none grow'>
                        <h2 className='font-medium text-indigo-600 text-md sm:text-lg'>
                          {episode.title}
                        </h2>
                        <p className='text-base text-gray-600 truncate pb-2 whitespace-normal'>
                          {episode.description}
                        </p>
                      </a>
                    </div>
                    <div className='w-full'>
                      <audio controls className='w-full rounded'>
                        <source src={episode.audioUrl} type='audio/mpeg' />
                      </audio>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
}
const pageType = 'Episodes';
export default withLayout(AllEpisodesPage, pageType);
