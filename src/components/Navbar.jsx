import { Fragment } from 'react';
import { Popover, Transition } from '@headlessui/react';
import { MenuIcon, XIcon } from '@heroicons/react/outline';
import { BiCoffee as CoffeeIcon } from 'react-icons/bi';
import Link from 'next/link';
import useBreakpoint from '../hooks/useBreakpoint';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Episodes', href: '/episodes' },
  { name: 'About Us', href: '/about' },
];

function Navbar({ pageType }) {
  const breakpoint = useBreakpoint();
  return (
    <Popover
      className={
        pageType === 'Home' && breakpoint !== 'sm'
          ? 'relative md:absolute top-0  left-1/2 z-20'
          : 'relative bg-white'
      }
      style={pageType === 'Home' && breakpoint !== 'sm' ? { transform: 'translateX(-69%)' } : {}}
    >
      <div className='flex flex-row-reverse items-center px-4 py-6 mx-auto max-w-7xl sm:px-6 md:justify-start md:space-x-10 lg:px-8'>
        <span className='sr-only'>Code Brew</span>
        <div className='my-2 mr-2 md:hidden'>
          <Popover.Button className='inline-flex items-center justify-center p-2 text-gray-400 bg-white rounded-md hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500'>
            <span className='sr-only'>Open menu</span>
            <MenuIcon className='w-6 h-6' aria-hidden='true' />
          </Popover.Button>
        </div>
        <div className='items-center justify-center hidden md:flex md:flex-1 lg:w-0'>
          {navigation.map(item =>
            item.name !== pageType ? (
              <Link href={item.href} key={item.href}>
                <div
                  key={item.name}
                  href={item.href}
                  className={`mr-4 text-base font-medium  ${
                    pageType === 'Home'
                      ? 'text-indigo-100 hover:text-white'
                      : 'text-gray-500 hover:text-indigo-600'
                  } whitespace-nowrap`}
                >
                  {item.name}
                </div>
              </Link>
            ) : (
              <Link href={item.href} key={item.href}>
                <div
                  key={item.name}
                  href={item.href}
                  className={`mr-4 text-base font-medium text-indigo-600 hover:text-indigo-600 whitespace-nowrap`}
                >
                  {item.name}
                </div>
              </Link>
            )
          )}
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
          className='absolute inset-x-0 top-0 z-30 p-2 transition transform origin-top-right md:hidden'
        >
          <div className='bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 divide-y-2 divide-gray-50'>
            <div className='px-5 pt-5 pb-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <Link href='/'>
                    <CoffeeIcon className='w-auto h-8 text-indigo-500' />
                  </Link>
                </div>
                <div className='-mr-2'>
                  <Popover.Button className='inline-flex items-center justify-center p-2 text-gray-400 bg-white rounded-md hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500'>
                    <span className='sr-only'>Close menu</span>
                    <XIcon className='w-6 h-6' aria-hidden='true' />
                  </Popover.Button>
                </div>
              </div>
            </div>
            <div className='py-6 px-5'>
              <div className='grid grid-cols-2 gap-4'>
                {navigation.map(item =>
                  item.name !== pageType ? (
                    <Link href={item.href} key={item.href}>
                      <span
                        key={item.name}
                        href={item.href}
                        className='text-base font-medium text-gray-900 hover:text-gray-700'
                      >
                        {item.name}
                      </span>
                    </Link>
                  ) : (
                    <Link href={item.href} key={item.href}>
                      <span
                        key={item.name}
                        href={item.href}
                        className='text-base font-medium text-gray-700 hover:text-gray-700'
                      >
                        {item.name}
                      </span>
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </Popover.Panel>
      </Transition>
    </Popover>
  );
}

export default Navbar;
