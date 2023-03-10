import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import episodes from '../lib/episodes.json';
import { PageSchema } from './Schemas';
import Link from 'next/link';

const EPISODES = Object.entries(episodes).sort((a, b) => {
  if (a[1].episode < b[1].episode) {
    return 1;
  }
  return -1;
});
const SCHEMA_VALUES = [...Object.values(episodes).slice(0, 4)];
export default function LatestEpisodes() {
  // Using a variable here ends up throwing a hydration error, keep it wrapped in state
  const [NOW, setNOW] = useState();
  useEffect(() => setNOW(new Date().getTime()), []);
  return (
    <>
      <PageSchema episodes={SCHEMA_VALUES} namePostfix='Home' />
      <div className='px-4 bg-gray-900 sm:px-6 lg:px-8'>
        <div className='max-w-6xl pt-12 pb-10 mx-auto'>
          <h3 className='text-3xl font-bold text-indigo-500'>Latest Episodes</h3>
          <div className='pt-10 grid gap-16 lg:grid-cols-2 lg:gap-x-5 lg:gap-y-12'>
            {EPISODES.slice(0, 4)
              .filter(([, episode]) => new Date(episode.date).getTime() < NOW)
              .map(([slug, episode]) => {
                const timestamp = new Date(episode.date);
                return (
                  <div key={episode.title}>
                    <p className='text-sm text-gray-300'>
                      <time dateTime={timestamp}>{dayjs(timestamp).format('MMMM D, YYYY')}</time>
                    </p>
                    <Link href={`/episodes/${slug}`} className='block mt-2'>
                      <h4 className='text-xl font-semibold text-gray-100'>{episode.title}</h4>
                      <p className='mt-3 text-base text-gray-300'>{episode.description}</p>
                    </Link>
                  </div>
                );
              })}
          </div>
          <div className='w-full flex justify-center'>
            <a
              href='/episodes'
              className='mt-8 text-indigo-500 font-bold text-lg text-center block w-44'
            >
              See All Episodes
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
