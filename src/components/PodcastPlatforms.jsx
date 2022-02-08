import React from 'react';
import { FaSpotify as SpotifyIcon, FaPodcast as ApplePodcastsIcon } from 'react-icons/fa';
import {
  SiGooglepodcasts as GooglePodcastsIcon,
  SiStitcher as StitcherIcon,
  SiTunein as TuneInIcon,
} from 'react-icons/si';
import ServiceIcon from './ServiceIcon';

export default function PodcastPlatforms() {
  return (
    <div className='bg-gray-100'>
      <div className='max-w-7xl mx-auto py-4 pb-12 px-4 sm:px-6 lg:px-8'>
        <div className='mt-6 grid grid-cols-5 gap-8'>
          <div className='col-span-1 flex justify-center'>
            <a href='/'>
              <ServiceIcon Icon={ApplePodcastsIcon} color='blue' href='/' />
            </a>
          </div>
          <div className='col-span-1 flex justify-center'>
            <a href='/'>
              <ServiceIcon Icon={SpotifyIcon} color='green' href='/' />
            </a>
          </div>
          <div className='col-span-1 flex justify-center'>
            <a href='/'>
              <ServiceIcon Icon={GooglePodcastsIcon} color='blue' href='/' />
            </a>
          </div>
          <div className='col-span-1 flex justify-center'>
            <a href='/'>
              <ServiceIcon Icon={StitcherIcon} color='yellow' href='/' />
            </a>
          </div>
          <div className='col-span-1 flex justify-center'>
            <a href='/'>
              <ServiceIcon Icon={TuneInIcon} color='blue' href='/' />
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
