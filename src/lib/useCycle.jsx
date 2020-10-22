import { useState, useMemo, useCallback, useEffect } from 'react';

/**
 * TODO: Add documentation
 */
function* cycler(lastNum) {
  let idx = 0;
  while (true) {
    yield idx;
    idx++;
    if (idx >= lastNum) {
      idx = 0;
    }
  }
}

/**
 * TODO: Add documentation
 */
function useCycle(...cycleItems) {
  const items = useMemo(() => [...cycleItems], [cycleItems]);

  if (!Array.isArray(items)) {
    throw new Error('Invalid parameter: useCycle must use an array');
  }
  if (items.length < 2) {
    throw new Error('Invalid parameter: useCycle array param must have more than one item');
  }

  const [index, setIndex] = useState(0);

  const cycleIdx = useMemo(() => {
    return cycler(items.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    cycleIdx.next();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cycle = useCallback(() => {
    setIndex(cycleIdx.next().value);
  }, [cycleIdx, setIndex]);

  return [items[index], cycle];
}

export default useCycle;
