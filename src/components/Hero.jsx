import React from 'react';

export default function Hero() {
  return (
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
              <span className='text-white'>The Code Brew Podcast</span>
            </h1>
            <h2 className='mt-6 max-w-lg mx-auto text-center text-md md:text-lg lg:text-2xl text-gray-50 sm:max-w-3xl px-2'>
              Join Andrew, Brandon, Dane, Jake, and Joseph each week as they talk about all things
              tech and software development
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
