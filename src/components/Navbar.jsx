import { Fragment } from 'react';
import { Popover, Transition } from '@headlessui/react';
import { MenuIcon, XIcon } from '@heroicons/react/outline';
import { BiCoffee as CoffeeIcon } from 'react-icons/bi';
import Link from 'next/link';

const navigation = [
  { name: 'Episodes', href: '/episodes' },
  { name: 'About Us', href: '/about' },
  { name: 'Home', href: '/' },
];

function Navbar({ pageType }) {
  return (
    <Popover className='relative bg-white'>
      <div className='flex flex-row-reverse items-center max-w-7xl mx-auto px-4 py-6 sm:px-6 md:justify-start md:space-x-10 lg:px-8'>
        <span className='sr-only'>Code Brew</span>
        <div className='mr-2 my-2 md:hidden'>
          <Popover.Button className='bg-white rounded-md p-2 inline-flex items-center justify-center text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500'>
            <span className='sr-only'>Open menu</span>
            <MenuIcon className='h-6 w-6' aria-hidden='true' />
          </Popover.Button>
        </div>
        <div className='hidden md:flex items-center justify-center md:flex-1 lg:w-0'>
          {navigation.map(item =>
            item.name !== pageType ? (
              <Link href={item.href}>
                <a
                  key={item.name}
                  href={item.href}
                  className='text-base font-medium text-gray-500 hover:text-indigo-600 mr-4'
                >
                  {item.name}
                </a>
              </Link>
            ) : (
              <Link href={item.href}>
                <a
                  key={item.name}
                  href={item.href}
                  className='text-base font-medium text-indigo-600 hover:text-indigo-600 mr-4'
                >
                  {item.name}
                </a>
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
          className='absolute z-30 top-0 inset-x-0 p-2 transition transform origin-top-right md:hidden'
        >
          <div className='rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 bg-white divide-y-2 divide-gray-50'>
            <div className='pt-5 pb-6 px-5'>
              <div className='flex items-center justify-between'>
                <div>
                  <Link href='/'>
                    <a href='/'>
                      <CoffeeIcon className='h-8 w-auto text-indigo-500' />
                    </a>
                  </Link>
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
                {navigation.map(item =>
                  item.name !== pageType ? (
                    <Link href={item.href}>
                      <a
                        key={item.name}
                        href={item.href}
                        className='text-base font-medium text-gray-900 hover:text-gray-700'
                      >
                        {item.name}
                      </a>
                    </Link>
                  ) : (
                    <Link href={item.href}>
                      <a
                        key={item.name}
                        href={item.href}
                        className='text-base font-medium text-gray-700 hover:text-gray-700'
                      >
                        {item.name}
                      </a>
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
