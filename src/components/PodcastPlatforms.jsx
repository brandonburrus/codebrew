import React from 'react';
import { FaSpotify as SpotifyIcon, FaPodcast as ApplePodcastsIcon } from 'react-icons/fa';
import {
  SiGooglepodcasts as GooglePodcastsIcon,
  SiStitcher as StitcherIcon,
  SiTunein as TuneInIcon,
} from 'react-icons/si';

export default function PodcastPlatforms() {
  return (
    <div className='bg-gray-100'>
      <div className='max-w-7xl mx-auto py-4 pb-12 px-4 sm:px-6 lg:px-8'>
        <div className='mt-6 grid grid-cols-2 gap-8 md:grid-cols-6 lg:grid-cols-5'>
          <div className='col-span-1 flex justify-center md:col-span-2 lg:col-span-1'>
            <a href='/'>
              <ApplePodcastsIcon className='h-12 w-auto text-gray-500 hover:text-purple-400' />
            </a>
          </div>
          <div className='col-span-1 flex justify-center md:col-span-2 lg:col-span-1'>
            <a href='/'>
              <SpotifyIcon className='h-12 w-auto text-gray-500 hover:text-green-400' />
            </a>
          </div>
          <div className='col-span-1 flex justify-center md:col-span-2 lg:col-span-1'>
            <a href='/'>
              <GooglePodcastsIcon className='h-12 w-auto text-gray-500 hover:text-blue-500' />
            </a>
          </div>
          <div className='col-span-1 flex justify-center md:col-span-2 md:col-start-2 lg:col-span-1'>
            <a href='/'>
              <StitcherIcon className='h-12 w-auto text-gray-500 hover:text-yellow-500' />
            </a>
          </div>
          <div className='col-span-2 flex justify-center md:col-span-2 md:col-start-4 lg:col-span-1'>
            <a href='/'>
              <TuneInIcon className='h-12 w-auto text-gray-500 hover:text-blue-800' />
            </a>
          </div>
        </div>
        <p className='text-center text-sm font-semibold uppercase text-gray-500 tracking-wide pt-10'>
          Listen now on your favorite podcast platform
        </p>
      </div>
    </div>
  );
}
