import React from 'react';
import Head from 'next/head';

export default function HeadComponent({ pageType }) {
  return (
    <Head>
      <title>Code Brew Podcast</title>
      <meta charset='utf-8' />
      <meta property='og:title' content='Code Brew Podcast' />
      <meta property='og:type' content='website' />
      <meta property='og:url' content='https://www.codebrew.fm' />
      <meta property='og:image' content='' />
      <meta property='og:image:alt' content='The Code Brew Podcast Icon' />
      <meta name='twitter:card' content='summary' />
      <meta name='twitter:site' content='@codebrewpodcast' />
      <meta name='twitter:title' content='The Code Brew Podcast' />
      <meta name='twitter:image' content='' />
      <meta name='twitter:image:alt' content='The Code Brew Podcast Icon' />
      <meta name='twitter:description' content='A podcast about all things coding.' />
      <link rel='icon' href='/images/favicon.png' />
    </Head>
  );
}
