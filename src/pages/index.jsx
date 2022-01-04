import React, { Fragment } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import PodcastPlatforms from '../components/PodcastPlatforms';
import withFooter from '../layout/withFooter';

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

function HomePage() {
  return (
    <div className='bg-white'>
      <Header />
      <main>
        <div>
          <Hero />
          <PodcastPlatforms />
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
