import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';

// slug not available to router when building canonical, SSR workaround
const getFormattedPath = (pathname, query) => {
  if (pathname.includes('[slugUrl]') && query.slugUrl) {
    return pathname.split('[slugUrl]').join('').concat(query.slugUrl);
  }
  return pathname;
};

export default function HeadComponent({ pageType }) {
  const router = useRouter();
  const { pathname = '/', query = '' } = router;

  const formattedPath = getFormattedPath(pathname, query);
  return (
    <Head>
      <title>{`Code Brew Podcast${pageType ? ` - ${pageType}` : ''}`}</title>
      <link
        type='application/rss+xml'
        rel='alternate'
        title='Code Brew'
        href='https://codebrew.fm/rss.xml'
      />
      <meta
        name='description'
        content='Code Brew is a coding podcast for beginners and seasoned developers alike, where we discuss coding concepts, technologies, and software development.'
      />
      <link rel='shortcut icon' href='/icon.png' />
      <link rel='canonical' href={`https://www.codebrew.fm${formattedPath}`} />
      <meta charset='utf-8' />
      <meta property='og:title' content='Code Brew Podcast' />
      <meta
        property='og:description'
        content='Code Brew is a coding podcast for beginners and seasoned developers alike, where we discuss coding concepts, technologies, and software development.'
      />
      <meta property='og:type' content='website' />
      <meta property='og:url' content={`https://www.codebrew.fm${formattedPath}`} />
      <meta
        property='og:image'
        content='https://images.unsplash.com/photo-1508739826987-b79cd8b7da12'
      />
      <meta property='og:image:alt' content='The Code Brew Podcast Icon' />
      <link rel='apple-touch-icon' sizes='180x180' href='/apple-touch-icon.png' />
      <link rel='icon' type='image/png' sizes='32x32' href='/favicon-32x32.png' />
      <link rel='icon' type='image/png' sizes='16x16' href='/favicon-16x16.png' />
      <link rel='manifest' href='/site.webmanifest' />
      <link rel='mask-icon' href='/safari-pinned-tab.svg' color='#5bbad5' />
      <meta name='msapplication-TileColor' content='#da532c' />
      <meta name='theme-color' content='#ffffff' />
      <meta name='twitter:card' content='summary' />
      <meta name='twitter:site' content='@codebrewpodcast' />
      <meta name='twitter:title' content='The Code Brew Podcast' />
      <meta
        name='twitter:image'
        content='https://images.unsplash.com/photo-1508739826987-b79cd8b7da12'
      />
      <meta name='twitter:image:alt' content='The Code Brew Podcast Icon' />
      <meta name='twitter:description' content='A podcast about all things coding.' />
    </Head>
  );
}
