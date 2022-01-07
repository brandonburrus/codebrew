import {
  FaRedditAlien as Reddit,
  FaFacebook as Facebook,
  FaInstagram as Instagram,
  FaTwitter as Twitter,
  FaGithub as GitHub,
} from 'react-icons/fa';

const navigation = {
  social: [
    {
      name: 'Facebook',
      href: '#',
      icon: Facebook,
    },
    {
      name: 'Instagram',
      href: '#',
      icon: Instagram,
    },
    {
      name: 'Twitter',
      href: '#',
      icon: Twitter,
    },
    {
      name: 'GitHub',
      href: '#',
      icon: GitHub,
    },
    {
      name: 'Reddit',
      href: '#',
      icon: Reddit,
    },
  ],
};

export default function Footer() {
  return (
    <footer className='bg-gray-800'>
      <div className='max-w-7xl mx-auto py-12 px-4 overflow-hidden sm:px-6 lg:px-8'>
        <div className='flex justify-center space-x-6'>
          {navigation.social.map(item => (
            <a key={item.name} href={item.href} className='text-gray-400 hover:text-indigo-500'>
              <span className='sr-only'>{item.name}</span>
              <item.icon className='h-6 w-6' aria-hidden='true' />
            </a>
          ))}
        </div>
        <p className='mt-8 text-center text-base text-gray-400'>
          &copy; {new Date().getFullYear()} Code Brew. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
