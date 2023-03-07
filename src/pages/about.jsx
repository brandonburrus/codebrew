import { useState, useRef, Fragment } from 'react';
import withLayout from '../layout/withLayout';
import {
  FaLinkedin as LinkedIn,
  FaTwitter as Twitter,
  FaGithub as GitHub,
  FaBriefcase as Portfolio,
} from 'react-icons/fa';
import { Dialog, Transition } from '@headlessui/react';

const people = [
  {
    name: 'Andrew Moses',
    role: 'Software Engineer',
    imageUrl: '/assets/img/andrew.jpg',
    imageAlt: 'Andrew Moses',
    bio: "Hey there! I'm a Software Engineer currently focused on front-end experimentation, a tutor for full-stack boot camp students, and an avid JavaScript enthusiast.",
    longBio: [
      'Software Engineer currently focused on front-end experimentation, a tutor for full-stack boot camp students, and an avid JavaScript enthusiast.',
      'I made the decision to dive into software development in 2020 after a lengthy career in healthcare by enrolling in a coding bootcamp and quickly fell in love.',
      'Since my completion of the program, I landed a position as Software Engineer at an organization I could not be happier to be a part of, and have never looked back.',
      "While my focus these days is front end development and experimentation, I'm constantly seeking to expand my coding horizons across the stack and across languages.",
    ],
    portfolio: 'https://www.andrewmoses.dev',
    linkedin: 'https://www.linkedin.com/in/andrewjmoses',
    github: 'https://github.com/andrewmosesdrive',
  },
  {
    name: 'Brandon Burrus',
    role: 'Senior DevOps Engineer',
    imageUrl: '/assets/img/brandon.jpg',
    imageAlt: 'Brandon Burrus',
    bio: "Hello! I'm a developer specializing in Cloud DevOps who's passionate about creating user experiences, building products, and solving real-world problems!",
    longBio: [
      'Software Engineer with a focus on Cloud DevOps - passionate about creating user experiences, building products, and solving real-world problems. Skilled in Application/Product Development, Cloud Native Software Architecture, DevOps, Site Reliability Engineering, Infrastructure as Code, and Security.',
      "I graduated a coding bootcamp in 2019, and since then have collected several certifications relating to Cloud and DevOps! I've worked at a variety of places since then, ranging from large Fintech enterprises to small startup-scale companies.",
      'My hobbies (aside from coding) include cooking, playing guitar, reading, and playing video games!',
    ],
    portfolio: '',
    linkedin: 'https://www.linkedin.com/in/brandon-burrus',
    github: 'https://github.com/brandonburrus',
  },
  {
    name: 'Dane Burns',
    role: 'Full-stack Engineer',
    imageUrl: '/assets/img/dane.jpg',
    imageAlt: 'Dane Burns',
    bio: "Brandon put this placeholder here because I haven't filled my bio out yet",
    portfolio: '',
    linkedin: 'https://www.linkedin.com/in/dane-burns-06b0b634',
    github: 'https://github.com/daneburns',
  },
  {
    name: 'Jake Kile',
    role: 'Back-end Engineer',
    imageUrl: '/assets/img/jake.jpg',
    imageAlt: 'Jake Kile',
    bio: "Brandon put this placeholder here because I haven't filled my bio out yet",
    portfolio: '',
    linkedin: 'https://www.linkedin.com/in/jakekile',
    github: 'https://github.com/jkile',
  },
  {
    name: 'Joseph Jepson',
    role: 'Front-end Engineer',
    imageUrl: '/assets/img/joseph.jpg',
    imageAlt: 'Joseph Jepson',
    bio: "Howdy! I'm currently working as a front-end developer with a background in the non-profit industry.",
    longBio: [
      'Full-Stack Developer with experience in solving real-world problems by building scalable solutions and user-friendly applications. I consider myself a lifelong student and am on a journey of constantly seeking growth opportunities.',
      'I recently earned my certificate from the University of Arizona Coding Bootcamp in Full-Stack Web Development. Experienced in creating responsive web applications utilizing HTML, CSS, JavaScript, React, Express, Node.js, MySQL, and MongoDB. I am working on learning Go currently!',
      'In my free time I enjoy watching (good and bad) movies, and mostly garbage-tier tv. I like to play video games occasionally, and cozying up to a good book. If I make it outside during the week, I might be hiking and trying to snap some photos!',
    ],
    portfolio: '',
    linkedin: 'https://www.linkedin.com/in/josephjepson',
    github: 'https://github.com/alligatormonday',
  },
];

function AboutPage() {
  const [activePerson, setActivePerson] = useState(null);
  const [open, setOpen] = useState(false);
  const cancelButtonRef = useRef(null);

  return (
    <div className='mx-auto bg-white max-w-7xl'>
      <Transition.Root show={open} as={Fragment}>
        <Dialog
          as='div'
          className='fixed inset-0 z-10 overflow-y-auto'
          initialFocus={cancelButtonRef}
          onClose={setOpen}
        >
          <div className='flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0'>
            <Transition.Child
              as={Fragment}
              enter='ease-out duration-300'
              enterFrom='opacity-0'
              enterTo='opacity-100'
              leave='ease-in duration-200'
              leaveFrom='opacity-100'
              leaveTo='opacity-0'
            >
              <Dialog.Overlay className='fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity' />
            </Transition.Child>

            {/* This element is to trick the browser into centering the modal contents. */}
            <span className='hidden sm:inline-block sm:align-middle sm:h-screen' aria-hidden='true'>
              &#8203;
            </span>
            <Transition.Child
              as={Fragment}
              enter='ease-out duration-300'
              enterFrom='opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95'
              enterTo='opacity-100 translate-y-0 sm:scale-100'
              leave='ease-in duration-200'
              leaveFrom='opacity-100 translate-y-0 sm:scale-100'
              leaveTo='opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95'
            >
              <div className='inline-block px-4 pt-5 pb-4 overflow-hidden text-left align-middle bg-white rounded-lg shadow-xl transform transition-all sm:my-8 sm:max-w-lg sm:w-full sm:p-6 lg:max-w-3xl'>
                <div className='sm:flex sm:items-start'>
                  <div className='mt-3 text-left sm:mt-0 sm:ml-4 sm:text-left'>
                    <Dialog.Title as='h3' className='text-lg font-medium text-gray-900 leading-6'>
                      <p className='text-2xl'>{activePerson?.name}</p>
                      <p className='text-lg text-indigo-600'>{activePerson?.role}</p>
                    </Dialog.Title>
                    <div className='mt-2'>
                      {activePerson?.longBio?.map(bio => (
                        <p key={activePerson.name} className='mb-4 text-sm text-gray-500'>
                          {bio}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
                <div className='mt-5 sm:mt-4 sm:flex sm:flex-row-reverse'>
                  <button
                    type='button'
                    className='inline-flex justify-center w-full px-4 py-2 mt-3 text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 sm:mt-0 sm:w-auto sm:text-sm'
                    onClick={() => setOpen(false)}
                    ref={cancelButtonRef}
                  >
                    Close
                  </button>
                </div>
              </div>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>
      <div className='px-4 pt-6 pb-20 mx-auto max-w-7xl sm:px-6 lg:px-8'>
        <div className='space-y-12'>
          <h1 className='text-3xl font-extrabold tracking-tight sm:text-4xl'>About Us</h1>
          <ul className='space-y-12 lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8 lg:gap-y-12 lg:space-y-0'>
            {people.map(person => (
              <li key={person.name}>
                <div className='space-y-4 sm:grid sm:grid-cols-3 sm:gap-6 sm:space-y-0 lg:gap-8'>
                  <div className='h-0 aspect-w-3 aspect-h-2 sm:aspect-w-3 sm:aspect-h-4'>
                    <img
                      className='object-cover rounded-lg shadow-lg'
                      src={person.imageUrl}
                      alt={person.imageAlt}
                    />
                  </div>
                  <div className='sm:col-span-2'>
                    <div className='space-y-4'>
                      <div className='font-medium leading-6 space-y-1'>
                        <h2 className='text-2xl'>{person.name}</h2>
                        <h3 className='text-lg text-indigo-600'>{person.role}</h3>
                      </div>
                      <div className='text-lg'>
                        <p className='mb-1 text-gray-500'>{person.bio}</p>
                        {person.longBio && (
                          <button
                            onClick={() => {
                              setActivePerson(person);
                              setOpen(true);
                            }}
                            type='button'
                            className='text-indigo-600 text-sm'
                          >
                            Read More
                          </button>
                        )}
                      </div>
                      <div className='flex flex-row items-center space-x-4'>
                        {Boolean(person.portfolio) && (
                          <a
                            className='text-gray-400 hover:text-indigo-600'
                            href={person.portfolio}
                            aria-label='Portfolio Site'
                          >
                            <Portfolio className='w-6 h-6' />
                          </a>
                        )}
                        <a
                          aria-label='LinkedIn'
                          className='text-gray-400 hover:text-indigo-600'
                          href={person.linkedin}
                        >
                          <LinkedIn className='w-6 h-6' />
                        </a>
                        <a
                          aria-label='GitHub'
                          className='text-gray-400 hover:text-indigo-600'
                          href={person.github}
                        >
                          <GitHub className='w-5 h-5' />
                        </a>
                        {person.twitter && (
                          <a
                            aria-label='Twitter'
                            className='text-gray-400 hover:text-indigo-600'
                            href={person.twitter}
                          >
                            <Twitter className='w-5 h-5' />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
const pageType = 'About Us';
export default withLayout(AboutPage, pageType);
