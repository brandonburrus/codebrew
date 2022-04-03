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
      <div className='px-4 py-4 pb-12 mx-auto max-w-7xl sm:px-6 lg:px-8'>
        <div className='mt-6 grid grid-cols-5 gap-8'>
          <div className='flex justify-center col-span-1'>
            <a href='/'>
              <ServiceIcon Icon={ApplePodcastsIcon} color='blue' href='/' />
            </a>
          </div>
          <div className='flex justify-center col-span-1'>
            <a href='/'>
              <ServiceIcon Icon={SpotifyIcon} color='green' href='/' />
            </a>
          </div>
          <div className='flex justify-center col-span-1'>
            <a href='/'>
              <ServiceIcon Icon={GooglePodcastsIcon} color='blue' href='/' />
            </a>
          </div>
          <div className='flex justify-center col-span-1'>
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
      </div>
    </div>
  );
}
