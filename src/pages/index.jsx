import React, { Fragment } from 'react';
import withFooter from '../layout/withFooter';
import { Popover, Transition } from '@headlessui/react';
import { MenuIcon, XIcon } from '@heroicons/react/outline';
import { BiCoffee as CoffeeIcon } from 'react-icons/bi';
import { FaSpotify as SpotifyIcon, FaPodcast as ApplePodcastsIcon } from 'react-icons/fa';
import {
  SiGooglepodcasts as GooglePodcastsIcon,
  SiStitcher as StitcherIcon,
  SiTunein as TuneInIcon,
} from 'react-icons/si';

import 'tailwindcss/tailwind.css';

const posts = [
  {
    title: 'Our Coding Bootcamp Experience',
    href: '#',
    description:
      'Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel. Iusto corrupti dicta.',
    date: 'Mar 16, 2020',
    datetime: '2020-03-16',
  },
  {
    title: 'Advice for New Developers',
    href: '#',
    description:
      'Optio cum necessitatibus dolor voluptatum provident commodi et. Qui aperiam fugiat nemo cumque.',
    date: 'Mar 10, 2020',
    datetime: '2020-03-10',
  },
  {
    title: 'All about React',
    href: '#',
    description:
      'Cupiditate maiores ullam eveniet adipisci in doloribus nulla minus. Voluptas iusto libero adipisci rem et corporis.',
    date: 'Feb 12, 2020',
    datetime: '2020-02-12',
  },
  {
    title: 'Writing a Technical Resume - Tips & Tricks',
    href: '#',
    description:
      'Ipsum voluptates quia doloremque culpa qui eius. Id qui id officia molestias quaerat deleniti. Qui facere numquam autem libero quae cupiditate asperiores vitae cupiditate. Cumque id deleniti explicabo.',
    date: 'Jan 29, 2020',
    datetime: '2020-01-29',
  },
];

const navigation = [
  { name: 'Episodes', href: '/episodes' },
  { name: 'About Us', href: '/about' },
];

function HomePage() {
  return (
    <div className='bg-white'>
      <header>
        <Popover className='relative bg-white'>
          <div className='flex flex-row-reverse items-center max-w-7xl mx-auto px-4 py-6 sm:px-6 md:justify-start md:space-x-10 lg:px-8'>
            <span className='sr-only'>Codebrew</span>
            <div className='-mr-2 -my-2 md:hidden'>
              <Popover.Button className='bg-white rounded-md p-2 inline-flex items-center justify-center text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500'>
                <span className='sr-only'>Open menu</span>
                <MenuIcon className='h-6 w-6' aria-hidden='true' />
              </Popover.Button>
            </div>
            <div className='hidden md:flex items-center justify-center md:flex-1 lg:w-0'>
              {navigation.map(item => (
                <a
                  key={item.name}
                  href={item.href}
                  className='text-base font-medium text-gray-500 hover:text-indigo-600 mr-4'
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          <Transition
            as={Fragment}
            enter='duration-200 ease-out'
            enterFrom='opacity-0 scale-95'
            enterTo='opacity-100 scale-100'
            leave='duration-100 ease-in'
            leaveFrom='opacity-100 scale-100'
            leaveTo='opacity-0 scale-95'
          >
            <Popover.Panel
              focus
              className='absolute z-30 top-0 inset-x-0 p-2 transition transform origin-top-right md:hidden'
            >
              <div className='rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 bg-white divide-y-2 divide-gray-50'>
                <div className='pt-5 pb-6 px-5'>
                  <div className='flex items-center justify-between'>
                    <div>
                      <a href='/'>
                        <CoffeeIcon className='h-8 w-auto text-indigo-500' />
                      </a>
                    </div>
                    <div className='-mr-2'>
                      <Popover.Button className='bg-white rounded-md p-2 inline-flex items-center justify-center text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500'>
                        <span className='sr-only'>Close menu</span>
                        <XIcon className='h-6 w-6' aria-hidden='true' />
                      </Popover.Button>
                    </div>
                  </div>
                </div>
                <div className='py-6 px-5'>
                  <div className='grid grid-cols-2 gap-4'>
                    {navigation.map(item => (
                      <a
                        key={item.name}
                        href={item.href}
                        className='text-base font-medium text-gray-900 hover:text-gray-700'
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Popover.Panel>
          </Transition>
        </Popover>
      </header>
      <main>
        <div>
          <div className='relative'>
            <div className='absolute inset-x-0 bottom-0 h-1/2 bg-gray-100' />
            <div className='max-w-7xl mx-auto sm:px-6 lg:px-8'>
              <div className='relative shadow-xl sm:rounded-2xl sm:overflow-hidden'>
                <div className='absolute inset-0'>
                  <img
                    className='h-full w-full object-cover'
                    src='https://images.unsplash.com/photo-1508739826987-b79cd8b7da12'
                    alt='People working on laptops'
                  />
                  <div className='absolute inset-0 bg-indigo-800 mix-blend-multiply' />
                </div>
                <div className='relative px-4 py-16 sm:px-6 sm:py-24 lg:py-32 lg:px-8'>
                  <h1 className='text-center text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl'>
                    <span className='text-white'>The Codebrew Podcast</span>
                  </h1>
                  <p className='mt-6 max-w-lg mx-auto text-center text-md md:text-lg lg:text-2xl text-gray-50 sm:max-w-3xl px-2'>
                    Join Andrew, Brandon, Dane, Jake, and Joseph each week as they talk about all
                    things tech and software development
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Podcast Platforms */}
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

          {/* Latest Episodes */}
          <div className='bg-gray-900'>
            <div className='max-w-6xl mx-auto pt-12 pb-10'>
              <h2 className='text-3xl text-indigo-500 font-bold'>Latest Episodes</h2>
              <div className='pt-10 grid gap-16 lg:grid-cols-2 lg:gap-x-5 lg:gap-y-12'>
                {posts.map(post => (
                  <div key={post.title}>
                    <p className='text-sm text-gray-300'>
                      <time dateTime={post.datetime}>{post.date}</time>
                    </p>
                    <a href='/' className='mt-2 block'>
                      <p className='text-xl font-semibold text-gray-100'>{post.title}</p>
                      <p className='mt-3 text-base text-gray-300'>{post.description}</p>
                    </a>
                  </div>
                ))}
              </div>
              <a href='/' className='mt-8 text-indigo-500 font-bold text-center w-full block'>
                See All Episodes
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default withFooter(HomePage);
