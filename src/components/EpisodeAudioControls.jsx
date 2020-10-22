import React, { useRef, useState, useMemo } from 'react';
import {
  Box,
  Text,
  Button,
  Flex,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
} from '@chakra-ui/core';
import dayjs from 'dayjs';
import VolumeControl from './VolumeControl';
import Audio from 'react-audio-player';
import { AiFillPlayCircle as PlayIcon, AiFillPauseCircle as PauseIcon } from 'react-icons/ai';
import { useVolume } from '../lib/service/VolumeService';

const MILLISECONDS = 1000;
const LISTEN_INTERVAL = 50;

function EpisodeAudioControls(props) {
  const { episode, ...boxProps } = props;

  const audio = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playPosition, setPlayPosition] = useState(0);

  const [volume] = useVolume();

  function onPlayPause() {
    try {
      if (isPlaying) {
        audio.current.pause();
      } else {
        audio.current.play();
      }
      setIsPlaying(!isPlaying);
    } catch (err) {
      console.error(err);
    }
  }

  function seek(toPosition) {
    if (audio.current) {
      audio.current.currentTime = toPosition;
      if (!isPlaying) {
        onPlayPause();
      }
    }
    setPlayPosition(toPosition);
  }

  const timeFormat = useMemo(() => {
    if (episode.duration >= 3600) {
      // >= 1 hour
      return 'h:mm:ss';
    } else if (episode.duration >= 600) {
      // >= 10 minutes
      return 'mm:ss';
    } else {
      // < 10 minutes
      return 'm:ss';
    }
  }, [episode.duration]);

  return (
    <>
      <Flex direction='row' alignItems='center' {...boxProps}>
        <Button
          onClick={onPlayPause}
          bg='none'
          color='white'
          _hover={{ bg: 'none', color: 'primary' }}
          _focus={{ outline: 0 }}
          _active={{ bg: 'none' }}
          p='0'
        >
          <Box as={isPlaying ? PauseIcon : PlayIcon} w='3.4rem' h='3.4rem' />
        </Button>
        <Text color='white' px='1rem'>
          {dayjs(playPosition * MILLISECONDS).format(timeFormat)}
        </Text>
        <Slider
          min={0}
          max={episode.duration}
          value={playPosition}
          onChange={seek}
          defaultValue={0}
          step={0.1}
          size='md'
        >
          <SliderTrack />
          <SliderFilledTrack bg='primary' />
          <SliderThumb />
        </Slider>
        <Text color='white' px='1rem'>
          {dayjs(episode.duration * MILLISECONDS).format(timeFormat)}
        </Text>
        <VolumeControl />
      </Flex>

      <Audio
        src={episode.audioUrl}
        volume={volume}
        listenInterval={LISTEN_INTERVAL}
        onListen={setPlayPosition}
        onEnded={() => setIsPlaying(false)}
        ref={ref => (audio.current = ref?.audioEl.current)}
      />
    </>
  );
}

export default EpisodeAudioControls;
