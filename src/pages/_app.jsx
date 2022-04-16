import '../styles/globals.css';
import 'tailwindcss/tailwind.css';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { recordPageView } from '../lib/googleAnalytics';

function MyApp({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    router.events.on('routeChangeComplete', recordPageView);

    return () => router.events.off('routeChangeComplete', recordPageView);
  }, [router.events]);

  return <Component {...pageProps} />;
}

export default MyApp;
