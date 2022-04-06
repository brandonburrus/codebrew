import { useState } from 'react';
import { useSpring, a, config } from 'react-spring';
import tailwindColors from 'tailwindcss/colors';
import Link from 'next/link';

export default function ServiceIcon({ Icon, color, href }) {
  const [hover, setHover] = useState(false);
  const hoverAnim = useSpring({
    transform: hover ? 'scale(1.30)' : 'scale(1.00)',
    color: hover ? tailwindColors[color]['500'] : 'gray',
    config: config.wobbly,
  });
  return (
    <Link href={href}>
      <a.div
        style={hoverAnim}
        className='h-12 w-12'
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <Icon className='w-full h-full' />
      </a.div>
    </Link>
  );
}
