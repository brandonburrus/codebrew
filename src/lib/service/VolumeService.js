import { createContext, useContext } from 'react';

/**
 * Context conatiner for a global value that represents the users volume
 */
export const VolumeContext = createContext([0.5, () => null]);

/**
 * Hook to access the volume service via the React context
 *
 * @return {[number, (newVolume: number) => void]} Current volumne value and function to adjust the volume
 */
export function useVolume() {
  return useContext(VolumeContext);
}
