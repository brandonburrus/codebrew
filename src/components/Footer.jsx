import {
  FaRedditAlien as Reddit,
  FaFacebook as Facebook,
  FaInstagram as Instagram,
  FaTwitter as Twitter,
} from 'react-icons/fa';

const navigation = {
  social: [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/Codebrew-Podcast-103359838776064',
      icon: Facebook,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/codebrew_podcast/',
      icon: Instagram,
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com/codebrewpodcast',
      icon: Twitter,
    },
    {
      name: 'Reddit',
      href: 'https://www.reddit.com/r/codebrew/',
      icon: Reddit,
    },
  ],
};

export default function Footer() {
  return (
    <footer className='bg-gray-800'>
      <div className='px-4 py-12 mx-auto overflow-hidden max-w-7xl sm:px-6 lg:px-8'>
        <div className='flex justify-center space-x-6'>
          {navigation.social.map(item => (
            <a key={item.name} href={item.href} className='text-gray-400 hover:text-indigo-500'>
              <span className='sr-only'>{item.name}</span>
              <item.icon className='w-6 h-6' aria-hidden='true' />
            </a>
          ))}
        </div>
        <p className='mt-8 text-center text-base text-gray-400'>
          &copy; {new Date().getFullYear()} Code Brew Podcast. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
