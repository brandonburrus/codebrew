import React from 'react';
import dayjs from 'dayjs';
import episodes from '../lib/episodes.json';

const EPISODES = Object.entries(episodes).sort(([, episode]) => episode.episode);

export default function LatestEpisodes() {
  const NOW = new Date().getTime();
  return (
    <div className='px-4 bg-gray-900 sm:px-6 lg:px-8'>
      <div className='max-w-6xl pt-12 pb-10 mx-auto'>
        <h2 className='text-3xl font-bold text-indigo-500'>Latest Episodes</h2>
        <div className='pt-10 grid gap-16 lg:grid-cols-2 lg:gap-x-5 lg:gap-y-12'>
          {EPISODES.reverse()
            .slice(0, 5)
            .filter(([, episode]) => new Date(episode.date).getTime() < NOW)
            .map(([slug, episode]) => {
              const timestamp = new Date(episode.date);
              return (
                <div key={episode.title}>
                  <p className='text-sm text-gray-300'>
                    <time dateTime={timestamp}>{dayjs(timestamp).format('MMMM D, YYYY')}</time>
                  </p>
                  <a href={`/episodes/${slug}`} className='block mt-2'>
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
