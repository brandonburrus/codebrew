import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Text3D, Backdrop, Float, PerspectiveCamera, SoftShadows } from '@react-three/drei';
import { TextureLoader } from 'three';
import resolveConfig from 'tailwindcss/resolveConfig';
import tailwindConfig from '../../../tailwind.config.js';
import Coffee from './Coffee';
import { Physics, useBox } from '@react-three/cannon';
import useBreakpoint from '../../hooks/useBreakpoint';

const fullConfig = resolveConfig(tailwindConfig);

const people = [
  '/assets/img/dane.jpg',
  '/assets/img/joseph.jpg',
  '/assets/img/andrew.jpg',
  '/assets/img/brandon.jpg',
];
const Person = ({ url, position }) => {
  const ref = useRef();
  useFrame(({ clock }) => {
    const a = clock.getElapsedTime();
    ref.current.rotation.y = a;
    ref.current.rotation.x = Math.sin(a);
  });
  const texture = useLoader(TextureLoader, url);
  return (
    <Float>
      <mesh position={position} ref={ref}>
        <sphereBufferGeometry attach='geometry' args={[0.25, 32, 16]} />
        <meshBasicMaterial attach='material' map={texture} />
      </mesh>
    </Float>
  );
};
const CoffeeScene = () => {
  const breakpoint = useBreakpoint();
  return (
    <Canvas shadows>
      <Physics>
        <PerspectiveCamera
          makeDefault
          position={breakpoint !== 'sm' ? [0.25, 1, 5.5] : [0.5, 0.8, 5.5]}
          rotation={[0, 0, 0]}
        />
        <SoftShadows />
        <ambientLight intensity={0.5} />
        <directionalLight
          intensity={0.4}
          position={[-5, 2, 5]}
          castShadow
          shadow-mapSize-height={512}
          shadow-mapSize-width={512}
        />
        {/*
        ---- cursed, do not enable ;) --- 
        people.map((person, index) => (
        <Person url={person} position={[Math.random() * -2, Math.random() * (index * 1), 0]} />
        ))
        */}
        <Suspense fallback={null}>
          <Backdrop receiveShadow scale={[40, 10, 5]} floor={1} position={[0, 0, 0]}>
            <meshStandardMaterial receiveShadow color={fullConfig.theme.colors.indigo[500]} />
          </Backdrop>{' '}
          <group
            position={[0.4, 0, 2.5]}
            scale={breakpoint !== 'sm' ? 0.2 : 0.15}
            castShadow
            receiveShadow
          >
            <Coffee />
            <Float>
              <Text3D
                scale={1.5}
                position={[-3.5, 5, 5]}
                font={'/assets/3d/COWBOY.json'}
                castShadow
              >
                Code
                <meshNormalMaterial color={fullConfig.theme.colors.indigo[400]} />
              </Text3D>
            </Float>
            <Float floatIntensity={0.5}>
              <Text3D
                scale={1.5}
                position={[-3.5, 3, 5]}
                font={'/assets/3d/COWBOY.json'}
                castShadow
              >
                Brew
                <meshNormalMaterial color={fullConfig.theme.colors.indigo[400]} />
              </Text3D>
            </Float>
          </group>
        </Suspense>
      </Physics>
    </Canvas>
  );
};

export default CoffeeScene;
