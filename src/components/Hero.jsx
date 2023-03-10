import React from 'react';
import CoffeeScene from './3D/CoffeeScene';

export default function Hero() {
  return (
    <div className='relative h-[70vh] bg-gradient-to-b to-[#494bb8] from-indigo-500'>
      <CoffeeScene />
    </div>
  );
}
