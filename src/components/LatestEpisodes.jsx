import React from 'react';
import dayjs from 'dayjs';
import episodes from '../lib/episodes.json';

export default function LatestEpisodes() {
  return (
    <div className='bg-gray-900 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-6xl mx-auto pt-12 pb-10'>
        <h2 className='text-3xl text-indigo-500 font-bold'>Latest Episodes</h2>
        <div className='pt-10 grid gap-16 lg:grid-cols-2 lg:gap-x-5 lg:gap-y-12'>
          {Object.entries(episodes)
            .reverse()
            .slice(0, 5)
            .map(([slug, episode]) => {
              const timestamp = new Date(episode.date);
              return (
                <div key={episode.title}>
                  <p className='text-sm text-gray-300'>
                    <time dateTime={timestamp}>{dayjs(timestamp).format('MMMM D, YYYY')}</time>
                  </p>
                  <a href={`/episodes/${slug}`} className='mt-2 block'>
                    <p className='text-xl font-semibold text-gray-100'>{episode.title}</p>
                    <p className='mt-3 text-base text-gray-300'>{episode.description}</p>
                  </a>
                </div>
              );
            })}
        </div>
        <a href='/episodes' className='mt-8 text-indigo-500 font-bold text-center w-full block'>
          See All Episodes
        </a>
      </div>
    </div>
  );
}
