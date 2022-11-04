/* eslint-disable react-perf/jsx-no-new-object-as-prop */
import React from 'react';
import { EpisodeSchema } from './Schemas';

function EpisodeDescription(props) {
  return (
    <>
      <EpisodeSchema episode={props.episode} />
      <div className='relative w-full py-16 overflow-hidden bg-white'>
        <div className='hidden lg:block lg:absolute lg:inset-y-0 lg:h-full lg:w-full'>
          <div className='relative h-full mx-auto text-lg max-w-prose' aria-hidden='true'>
            <svg
              className='absolute top-12 left-full transform translate-x-32'
              width={404}
              height={384}
              fill='none'
              viewBox='0 0 404 384'
            >
              <defs>
                <pattern
                  id='74b3fd99-0a6f-4271-bef2-e80eeafdf357'
                  x={0}
                  y={0}
                  width={20}
                  height={20}
                  patternUnits='userSpaceOnUse'
                >
                  <rect
                    x={0}
                    y={0}
                    width={4}
                    height={4}
                    className='text-gray-200'
                    fill='currentColor'
                  />
                </pattern>
              </defs>
              <rect width={404} height={384} fill='url(#74b3fd99-0a6f-4271-bef2-e80eeafdf357)' />
            </svg>
            <svg
              className='absolute top-1/2 right-full transform -translate-y-1/2 -translate-x-32'
              width={404}
              height={384}
              fill='none'
              viewBox='0 0 404 384'
            >
              <defs>
                <pattern
                  id='f210dbf6-a58d-4871-961e-36d5016a0f49'
                  x={0}
                  y={0}
                  width={20}
                  height={20}
                  patternUnits='userSpaceOnUse'
                >
                  <rect
                    x={0}
                    y={0}
                    width={4}
                    height={4}
                    className='text-gray-200'
                    fill='currentColor'
                  />
                </pattern>
              </defs>
              <rect width={404} height={384} fill='url(#f210dbf6-a58d-4871-961e-36d5016a0f49)' />
            </svg>
            <svg
              className='absolute bottom-12 left-full transform translate-x-32'
              width={404}
              height={384}
              fill='none'
              viewBox='0 0 404 384'
            >
              <defs>
                <pattern
                  id='d3eb07ae-5182-43e6-857d-35c643af9034'
                  x={0}
                  y={0}
                  width={20}
                  height={20}
                  patternUnits='userSpaceOnUse'
                >
                  <rect
                    x={0}
                    y={0}
                    width={4}
                    height={4}
                    className='text-gray-200'
                    fill='currentColor'
                  />
                </pattern>
              </defs>
              <rect width={404} height={384} fill='url(#d3eb07ae-5182-43e6-857d-35c643af9034)' />
            </svg>
          </div>
        </div>
        <div className='relative px-4 sm:px-6 lg:px-8'>
          <div className='mx-auto text-lg max-w-prose'>
            <h1>
              <span className='block text-base font-semibold tracking-wide text-center text-indigo-600 uppercase'>
                Episode {props.episode.episode}
              </span>
              <span className='block mt-3 text-3xl font-extrabold tracking-tight text-center text-gray-900 leading-8 sm:text-4xl'>
                {props.episode.title}
              </span>
              <span className='block mt-5 text-sm text-center text-gray-600'>
                {props.episode.date}
              </span>
            </h1>
            <p className='mt-8 text-xl text-center text-gray-500 leading-8'>
              {props.episode.description}
            </p>
          </div>
          <div className='mx-auto mt-6 text-gray-500 prose prose-indigo prose-lg'>
            <div className='mx-auto'>
              <audio className='w-full rounded' controls>
                <source src={props.episode.audioUrl} type='audio/mpeg' />
              </audio>
            </div>
            <h2 className='font-bold text-xl'>Show Notes</h2>
            <div className='text'>
              {/* eslint-disable-next-line react/no-danger */}
              <div dangerouslySetInnerHTML={props.episode.markup} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default EpisodeDescription;
