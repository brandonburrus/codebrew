import { useState, useRef, Fragment } from 'react';
import withLayout from '../layout/withLayout';
import { FaLinkedin as LinkedIn, FaTwitter as Twitter, FaGithub as GitHub } from 'react-icons/fa';
import { Dialog, Transition } from '@headlessui/react';

const people = [
  {
    name: 'Andrew Moses',
    role: 'Front-end Engineer',
    imageUrl: '/assets/img/andrew.jpg',
    bio: 'Ultricies massa malesuada viverra cras lobortis. Tempor orci hac ligula dapibus mauris sit ut eu. Eget turpis urna maecenas cras. Nisl dictum.',
    linkedin: 'https://www.linkedin.com/in/andrewjmoses',
    github: 'https://github.com/andrewmosesdrive',
  },
  {
    name: 'Brandon Burrus',
    role: 'DevOps Engineer',
    imageUrl: '/assets/img/brandon.jpg',
    bio: "Hello! I'm a developer specializing in Cloud DevOps who's passionate about creating user experiences, building products, and solving real-world problems!",
    longBio: [
      'Software Developer and DevOps Engineer passionate about creating user experiences, building products, and solving real-world problems. Aspiring Software Solutions and DevOps Architect and currently a highly skilled Full-Stack Software Developer and DevOps Engineer using JavaScript/TypeScript, Python, and Java with Kubernetes, AWS, and GCP.',
      'In 2019 I made the decision to attend a Coding Bootcamp instead of going down the traditional College education route. I was 18 at the time, and was feeling a tremendous amount of pressure to "Do what everyone else does!" But I\'ve never been one to do something just because of tradition, and have always considered myself an out-of-the-box thinker.',
      "While it was difficult and challenging at every turn, I can now look back and say that this was one of the best decision's I've ever made. I quickly launched my career as a developer in the software development industry afterwards, and have been working hard ever since to continue to grow my skillset as an engineer!",
      'Currently working as a Platform Engineer with a focus on mastering AWS and GCP Cloud Native-driven solutions and architecture whilst continuing to deepen my existing skillset as a Software Developer and DevOps Engineer.',
    ],
    linkedin: 'https://www.linkedin.com/in/brandon-burrus',
    github: 'https://github.com/brandonburrus',
  },
  {
    name: 'Dane Burns',
    role: 'Full-stack Engineer',
    imageUrl: '/assets/img/dane.jpg',
    bio: 'Ultricies massa malesuada viverra cras lobortis. Tempor orci hac ligula dapibus mauris sit ut eu. Eget turpis urna maecenas cras. Nisl dictum.',
    linkedin: 'https://www.linkedin.com/in/dane-burns-06b0b634',
    github: 'https://github.com/daneburns',
  },
  {
    name: 'Jake Kile',
    role: 'Back-end Engineer',
    imageUrl: '/assets/img/jake.jpg',
    bio: 'Ultricies massa malesuada viverra cras lobortis. Tempor orci hac ligula dapibus mauris sit ut eu. Eget turpis urna maecenas cras. Nisl dictum.',
    linkedin: 'https://www.linkedin.com/in/jakekile',
    github: 'https://github.com/jkile',
  },
  {
    name: 'Joseph Jepson',
    role: 'Front-end Engineer',
    imageUrl: '/assets/img/joseph.jpg',
    bio: "Howdy! I'm currently working as a front-end developer with a background in the non-profit industry.",
    longBio: [
      'Full-Stack Developer with experience in solving real-world problems by building scalable solutions and user-friendly applications. I consider myself a lifelong student and am on a journey of constantly seeking growth opportunities.',
      'I recently earned my certificate from the University of Arizona Coding Bootcamp in Full-Stack Web Development. Experienced in creating responsive web applications utilizing HTML, CSS, JavaScript, React, Express, Node.js, MySQL, and MongoDB. I am working on learning Go currently!',
      'In my free time I enjoy watching (good and bad) movies, and mostly garbage-tier tv. I like to play video games occasionally, and cozying up to a good book. If I make it outside during the week, I might be hiking and trying to snap some photos!',
    ],
    linkedin: 'https://www.linkedin.com/in/josephjepson',
    github: 'https://github.com/alligatormonday',
  },
];

function AboutPage() {
  const [activePerson, setActivePerson] = useState(null);
  const [open, setOpen] = useState(false);
  const cancelButtonRef = useRef(null);

  return (
    <div className='bg-white max-w-7xl mx-auto'>
      <Transition.Root show={open} as={Fragment}>
        <Dialog
          as='div'
          className='fixed z-10 inset-0 overflow-y-auto'
          initialFocus={cancelButtonRef}
          onClose={setOpen}
        >
          <div className='flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0'>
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
              <div className='inline-block align-middle bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:max-w-lg sm:w-full sm:p-6 lg:max-w-3xl'>
                <div className='sm:flex sm:items-start'>
                  <div className='mt-3 text-left sm:mt-0 sm:ml-4 sm:text-left'>
                    <Dialog.Title as='h3' className='text-lg leading-6 font-medium text-gray-900'>
                      <p className='text-2xl'>{activePerson?.name}</p>
                      <p className='text-lg text-indigo-600'>{activePerson?.role}</p>
                    </Dialog.Title>
                    <div className='mt-2'>
                      {activePerson?.longBio?.map((bio, idx) => (
                        <p key={String(idx)} className='text-sm text-gray-500 mb-4'>
                          {bio}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
                <div className='mt-5 sm:mt-4 sm:flex sm:flex-row-reverse'>
                  <button
                    type='button'
                    className='mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 sm:mt-0 sm:w-auto sm:text-sm'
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
      <div className='mx-auto pt-6 pb-20 px-4 max-w-7xl sm:px-6 lg:px-8'>
        <div className='space-y-12'>
          <h2 className='text-3xl font-extrabold tracking-tight sm:text-4xl'>Meet the Gang!</h2>
          <ul className='space-y-12 lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8 lg:gap-y-12 lg:space-y-0'>
            {people.map(person => (
              <li key={person.name}>
                <div className='space-y-4 sm:grid sm:grid-cols-3 sm:gap-6 sm:space-y-0 lg:gap-8'>
                  <div className='h-0 aspect-w-3 aspect-h-2 sm:aspect-w-3 sm:aspect-h-4'>
                    <img
                      className='object-cover shadow-lg rounded-lg'
                      src={person.imageUrl}
                      alt=''
                    />
                  </div>
                  <div className='sm:col-span-2'>
                    <div className='space-y-4'>
                      <div className='leading-6 font-medium space-y-1'>
                        <h3 className='text-2xl'>{person.name}</h3>
                        <p className='text-indigo-600 text-lg'>{person.role}</p>
                      </div>
                      <div className='text-lg'>
                        <p className='text-gray-500 mb-1'>{person.bio}</p>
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
                      </div>
                      <div className='flex flex-row items-center space-x-4'>
                        <a className='text-gray-400 hover:text-indigo-600' href={person.linkedin}>
                          <LinkedIn className='w-6 h-6' />
                        </a>
                        <a className='text-gray-400 hover:text-indigo-600' href={person.github}>
                          <GitHub className='w-5 h-5' />
                        </a>
                        {person.twitter && (
                          <a className='text-gray-400 hover:text-indigo-600' href={person.twitter}>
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

export default withLayout(AboutPage);
