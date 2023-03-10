import '../styles/globals.css';
import 'tailwindcss/tailwind.css';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { recordPageView } from '../lib/googleAnalytics';
import { Azeret_Mono } from 'next/font/google';

const fragment_mono = Azeret_Mono({
  variable: '--font-azeret-mono',
  display: 'swap',
  subsets: ['latin'],
});

function MyApp({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    router.events.on('routeChangeComplete', recordPageView);

    return () => router.events.off('routeChangeComplete', recordPageView);
  }, [router.events]);

  return (
    <main className={`${fragment_mono.variable}`}>
      <Component {...pageProps} />
    </main>
  );
}

export default MyApp;
