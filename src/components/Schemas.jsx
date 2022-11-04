/* eslint-disable react-perf/jsx-no-new-object-as-prop */
import Script from 'next/script';

const EpisodeSchema = episode => (
  <Script
    type='application/ld+json'
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org/',
        '@type': 'PodcastEpisode',
        url: `https://www.codebrew.fm/episodes/${episode.guid}`,
        name: `${episode.title}`,
        datePublished: `${episode.date}`,
        timeRequired: `PT${Math.ceil(episode.duration / 60)}M`,
        description: `${episode.description}`,
        associatedMedia: {
          '@type': 'MediaObject',
          contentUrl: `${episode.audioUrl}`,
        },
        partOfSeries: {
          '@type': 'PodcastSeries',
          name: 'Latest Episodes',
          url: 'http://www.codebrew.fm/episodes',
        },
      }),
    }}
  />
);

const PageSchema = ({
  episodes,
  namePostfix = '',
  pageDescription = 'Code Brew is a coding podcast for beginners and seasoned developers alike, where we discuss coding concepts, technologies, and software development.',
}) => (
  <Script
    name='schema:podcast-show'
    type='application/ld+json'
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'http://schema.org',
        '@type': 'CreativeWork',
        name: `The Code Brew Podcast${namePostfix ? ` - ${namePostfix}` : ''}`,
        author: 'Andrew Moses, Brandon Burrus, Dane Burns, Jake Kile, Joseph Jepson',
        description: `${pageDescription}`,
        datePublished: 'Aug 12, 2022',
        offers: [{ '@type': 'Offer', price: 'Free' }],
        review: [],
        workExample: episodes.map(episode => {
          return JSON.stringify({
            '@type': 'AudioObject',
            name: `${episode.title}`,
            datePublished: `${episode.date}`,
            description: `${episode.description}`,
            duration: `PT${Math.ceil(episode.duration / 60)}M`,
            requiresSubscription: 'no',
          });
        }),
      }),
    }}
  />
);

export { EpisodeSchema, PageSchema };
