import React, { useMemo, useState } from 'react';
import { Box, Button, Slider, SliderTrack, SliderFilledTrack, SliderThumb } from '@chakra-ui/core';
import { useVolume } from '../lib/service/VolumeService';
import {
  ImVolumeHigh as HighVolume,
  ImVolumeMedium as MedVolume,
  ImVolumeLow as LowVolume,
  ImVolumeMute2 as MuteVolume,
} from 'react-icons/im';

function VolumeControl() {
  const [volume, setVolume] = useVolume();
  const [showControl, setShowControl] = useState(false);

  const VolumeIcon = useMemo(() => {
    if (volume > 0.66) {
      // High volume
      return HighVolume;
    } else if (volume > 0.33) {
      // Med volume
      return MedVolume;
    } else if (volume > 0.01) {
      // Low volume
      return LowVolume;
    } else {
      // Muted
      return MuteVolume;
    }
  }, [volume]);

  return (
    <Button
      bg='none'
      color='white'
      onMouseEnter={() => setShowControl(true)}
      _hover={{ bg: 'none', color: 'primary' }}
      _focus={{ outline: 0 }}
      _active={{ bg: 'none' }}
      p='0'
      position='relative'
      display={['none', 'none', 'inline-flex']}
    >
      <Box as={VolumeIcon} w='1.2rem' h='1.2rem' />
      <Box
        onMouseLeave={() => setShowControl(false)}
        position='absolute'
        bottom='0'
        display={showControl ? 'block' : 'none'}
        py='2.2rem'
        px='4rem'
        zIndex={20}
      >
        <Box width='8rem' bg='gray.900' px='0.8rem' pt='0.25rem' pb='0.05rem' borderRadius='0.5rem'>
          <Slider min={0} max={1} step={0.01} value={volume} onChange={setVolume}>
            <SliderTrack />
            <SliderFilledTrack bg='primary' />
            <SliderThumb zIndex={10} />
          </Slider>
        </Box>
      </Box>
    </Button>
  );
}

export default VolumeControl;
