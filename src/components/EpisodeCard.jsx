import React, { useRef, useState, useMemo } from 'react';
import {
  Box,
  Heading,
  Text,
  Button,
  Flex,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
} from '@chakra-ui/core';
import { useVolume } from '../lib/service/VolumeService';
import { AiFillPlayCircle as PlayIcon, AiFillPauseCircle as PauseIcon } from 'react-icons/ai';
import Audio from 'react-audio-player';
import dayjs from 'dayjs';
import VolumeControl from './VolumeControl';

const MILLISECONDS = 1000;

/**
 * Card that displays episode details and an audio player
 */
function EpisodeCard(props) {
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
    <Box
      bg='gray.800'
      borderLeft='0.5rem solid'
      borderLeftColor='primary'
      p='1.6rem'
      px='2rem'
      borderRadius='0.4rem'
      {...boxProps}
    >
      <Heading as='h4' color='white' fontSize='1.4rem' mb='0.5rem'>
        Episode {episode.episode}: {episode.title}
      </Heading>
      <Text color='white'>{episode.description}</Text>

      {/* Audio Controls */}
      <Audio
        src={episode.audioUrl}
        volume={volume}
        listenInterval={50}
        onListen={setPlayPosition}
        onEnded={() => setIsPlaying(false)}
        ref={ref => (audio.current = ref?.audioEl.current)}
      />
      <Flex direction='row' alignItems='center' mt='1.4rem'>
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
    </Box>
  );
}

EpisodeCard.propTypes = {};

export default EpisodeCard;
