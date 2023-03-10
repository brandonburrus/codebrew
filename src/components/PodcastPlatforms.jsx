import React from 'react';
import { FaSpotify as SpotifyIcon, FaPodcast as ApplePodcastsIcon } from 'react-icons/fa';
import { BiRss as RSSIcon } from 'react-icons/bi';
import {
  SiGooglepodcasts as GooglePodcastsIcon,
  SiStitcher as StitcherIcon,
  SiTunein as TuneInIcon,
} from 'react-icons/si';
import ServiceIcon from './ServiceIcon';

export default function PodcastPlatforms() {
  return (
    <div className='bg-gradient-to-b from-[#4C4DBA] via-[#494bb8] to-indigo-500'>
      <div className='px-4 py-4 pb-12 mx-auto max-w-7xl sm:px-6 lg:px-8'>
        <div className='mt-6 grid grid-cols-6 gap-8'>
          <div className='flex justify-center col-span-1'>
            <ServiceIcon
              Icon={ApplePodcastsIcon}
              color='purple'
              href='https://podcasts.apple.com/us/podcast/code-brew/id1617547977'
            />
          </div>
          <div className='flex justify-center col-span-1'>
            <ServiceIcon
              Icon={SpotifyIcon}
              color='green'
              href='https://open.spotify.com/show/6A8DSXIi0zYT9sZKJHNRna'
            />
          </div>
          <div className='flex justify-center col-span-1'>
            <ServiceIcon
              Icon={GooglePodcastsIcon}
              color='yellow'
              href='https://podcasts.google.com/feed/aHR0cHM6Ly9jb2RlYnJldy5mbS9yc3MueG1s'
            />
          </div>
          <div className='flex justify-center col-span-1'>
            <ServiceIcon
              Icon={StitcherIcon}
              color='blue'
              href='https://www.stitcher.com/show/code-brew'
            />
          </div>
          <div className='flex justify-center'>
            <ServiceIcon
              Icon={TuneInIcon}
              color='cyan'
              href='https://tunein.com/podcasts/Technology-Podcasts/Code-Brew-p1658087/'
            />
          </div>
          <div className='flex justify-center col-span-1'>
            <ServiceIcon Icon={RSSIcon} color='yellow' href='/rss.xml' />
          </div>
        </div>
      </div>
    </div>
  );
}
