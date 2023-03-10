import resolveConfig from 'tailwindcss/resolveConfig';
import tailwindConfig from '../../tailwind.config';
import { useEffect, useState } from 'react';

const useBreakpoint = () => {
  const fullConfig = resolveConfig(tailwindConfig);
  const [breakpoint, setBreakpoint] = useState(null);

  useEffect(() => {
    const getCurrentBreakpoint = () => {
      const getBreakpointValue = value =>
        fullConfig.theme.screens[value].slice(0, fullConfig.theme.screens[value].indexOf('px'));
      let currentBreakpoint = 'sm';
      let biggestBreakpointValue = 0;
      for (const breakpoint of Object.keys(fullConfig.theme.screens)) {
        const breakpointValue = getBreakpointValue(breakpoint);
        if (breakpointValue > biggestBreakpointValue && window.innerWidth >= breakpointValue) {
          biggestBreakpointValue = breakpointValue;
          currentBreakpoint = breakpoint;
        }
      }
      setBreakpoint(currentBreakpoint);
      return currentBreakpoint;
    };
    setBreakpoint(getCurrentBreakpoint());
    window.addEventListener('resize', getCurrentBreakpoint);
    return () => window.removeEventListener('resize', getCurrentBreakpoint);
  }, []);

  return breakpoint;
};

export default useBreakpoint;
