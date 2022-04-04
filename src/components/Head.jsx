import React from 'react';
import Head from 'next/head';

export default function HeadComponent({ pageType }) {
  return (
    <Head>
      <title>Code Brew Podcast</title>
      <link
        type='application/rss+xml'
        rel='alternate'
        title='Code Brew'
        href='https://codebrew.fm/rss.xml'
      />
      <meta charset='utf-8' />
      <meta property='og:title' content='Code Brew Podcast' />
      <meta property='og:type' content='website' />
      <meta property='og:url' content='https://www.codebrew.fm' />
      <meta property='og:image' content='' />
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
      <meta name='twitter:image' content='' />
      <meta name='twitter:image:alt' content='The Code Brew Podcast Icon' />
      <meta name='twitter:description' content='A podcast about all things coding.' />
    </Head>
  );
}
