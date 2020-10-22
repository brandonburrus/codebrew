import React from 'react';
import PropTypes from 'prop-types';
import { Box, Stack, Button } from '@chakra-ui/core';
import { RiArrowLeftSFill as LeftArrow, RiArrowRightSFill as RightArrow } from 'react-icons/ri';
import { range } from 'lodash';

/**
 * TODO: Add documentation
 */
function PaginationControl(props) {
  const {
    currentPage = 0,
    numPages = 3,
    onPageChange,
    buttonRenderer = (pageNum, onClick, isActivePage) => (
      <Button
        bg={isActivePage ? 'primary' : 'none'}
        color='white'
        onClick={onClick}
        _hover={{ bg: 'none' }}
        _active={{ bg: 'none' }}
      >
        {pageNum}
      </Button>
    ),
    ...boxProps
  } = props;

  return (
    <Box mb='2rem' {...boxProps}>
      <Stack direction='row' spacing={2} justifyContent='center'>
        <Button
          bg='none'
          color='white'
          onClick={() => onPageChange(currentPage - 1)}
          isDisabled={currentPage === 0}
          _hover={{ bg: 'none' }}
          _active={{ bg: 'none' }}
        >
          <Box as={LeftArrow} />
        </Button>
        {range(0, numPages).map(pageNum =>
          buttonRenderer(pageNum + 1, () => onPageChange(pageNum), pageNum === currentPage)
        )}
        <Button
          bg='none'
          color='white'
          onClick={() => onPageChange(currentPage + 1)}
          isDisabled={currentPage === numPages - 1}
          _hover={{ bg: 'none' }}
          _active={{ bg: 'none' }}
        >
          <Box as={RightArrow} />
        </Button>
      </Stack>
    </Box>
  );
}

PaginationControl.propTypes = {
  currentPage: PropTypes.number.isRequired,
  numPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  buttonRenderer: PropTypes.func,
};

export default PaginationControl;
