/**
 * Script that takes episode markdown files with episode metadata
 * and outputs rss xml feed file as well as episodes json file
 * for the website to render
 */

const util = require('util');
const fs = require('fs');
const path = require('path');
const RSS = require('rss');
const md = require('meta-marked');
const globCb = require('glob');
const slugify = require('url-slug');
const estimator = require('mp3-duration-estimate');
const fetch = require('isomorphic-fetch');
const numeral = require('numeral');
const dayjs = require('dayjs');

const glob = util.promisify(globCb);
const readFile = util.promisify(fs.readFile);
const writeFile = util.promisify(fs.writeFile);

const inputEpisodesGlobPath = path.join(__dirname, '../episodes/*.md');
const outputRssXmlFilePath = path.join(__dirname, '../public/rss.xml');
const outputEpisodesJsonFilePath = path.join(__dirname, '../src/lib/episodes.json');

const feedMetadata = require('./feedMetadata.json');
const feed = new RSS(feedMetadata);
const durationEstimator = estimator.default(new estimator.FetchDataReader(fetch));

/**
 * Takes feed object and writes the xml data to rss file
 */
function writeFeedToXml(filePath) {
  const feedXml = feed.xml({ indent: true });
  return writeFile(filePath, feedXml);
}

/**
 * Reads raw markdown files from the specified file path
 * and returns parsed json content
 */
async function getEpisodeJson(filePath) {
  const renderer = new md.Renderer();
  const episodeFilePaths = await glob(filePath);
  const rawEpisodeMarkdown = await Promise.all(
    episodeFilePaths.map(filePath => readFile(filePath, 'utf-8'))
  );
  return rawEpisodeMarkdown.map(rawMarkdown => md(rawMarkdown, { renderer }));
}

/**
 * Takes episode data object from meta-marked and
 * outputs a flattened format with additional info
 */
async function convertEpisodeToExpectedFormat(episode) {
  const estimatedDuration = await durationEstimator(episode.meta.audioUrl);
  return {
    slugUrl: slugify(episode.meta.title),
    ...episode.meta,
    guid: slugify(`${episode.meta.title} ${episode.meta.episode}`),
    duration: estimatedDuration,
    markup: {
      __html: episode.html,
    },
  };
}

/**
 * Maps an array of episodes into a object indexed by
 * the episode slug url
 */
function mapEpisodeArrayToSlugUrlHash(episodeList) {
  let episodes = {};
  for (const { slugUrl, ...episode } of episodeList) {
    episodes[slugUrl] = episode;
  }
  return episodes;
}

/**
 * Adds specified episode to the RSS feed, adding any
 * necessary item metadata at the same time
 */
function addEpisodeToFeed(episode) {
  feed.item({
    title: episode.title,
    description: episode.description,
    url: episode.slugUrl,
    guid: episode.guid,
    date: dayjs(episode.date).hour(6).minute(30).second(0).millisecond(0).toISOString(),
    enclosure: {
      url: episode.audioUrl,
      type: 'audio/mpeg',
    },
    custom_elements: [
      { 'itunes:episode': episode.episode },
      { 'itunes:title': episode.title },
      { 'itunes:subtitle': episode.description },
      { 'itunes:duration': numeral(episode.duration).format('00:00:00') },
      { 'itunes:explicit': 'yes' },
      { 'itunes:episodeType': 'full' },
      {
        'itunes:image': {
          _attr: {
            href: feedMetadata.image_url,
          },
        },
      },
    ],
  });
}

/**
 * Writes the given object to the specified file path
 * (This is the file used by the site to render episodes)
 */
async function writeEpisodesToJson(filePath, episodeJson) {
  return writeFile(filePath, JSON.stringify(episodeJson, null, 2));
}

getEpisodeJson(inputEpisodesGlobPath)
  .then(episodes => Promise.all(episodes.map(convertEpisodeToExpectedFormat)))
  .then(episodes => {
    writeEpisodesToJson(outputEpisodesJsonFilePath, mapEpisodeArrayToSlugUrlHash(episodes));
    episodes.forEach(addEpisodeToFeed);
    writeFeedToXml(outputRssXmlFilePath);
  });
