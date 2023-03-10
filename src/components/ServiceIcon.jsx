import { useState } from 'react';
import { useSpring, animated, config } from 'react-spring';
import tailwindColors from 'tailwindcss/colors';
import Link from 'next/link';

export default function ServiceIcon({ Icon, color, href }) {
  const [hover, setHover] = useState(false);
  const hoverAnim = useSpring({
    transform: hover ? 'scale(1.30)' : 'scale(1.00)',
    color: hover ? tailwindColors[color]['500'] : 'white',
    config: config.wobbly,
  });
  return (
    <animated.div
      style={hoverAnim}
      className='h-12 w-12'
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Link href={href}>
        <Icon className='w-full h-full' />
      </Link>{' '}
    </animated.div>
  );
}
