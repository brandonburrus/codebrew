import episodes from '../episodes';
export default function handler(req, res) {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/xml');

  res.setHeader('Cache-control', 'stale-while-revalidate, s-maxage=3600');

  const episodesXml = Object.entries(episodes)
    .map(([key, val]) => {
      const date = new Date(val.date);
      const stringified = date.toISOString();
      const formatted = stringified.slice(0, formatted.indexOf('T'));

      return `
    <url>
      <loc>https://www.codebrew.fm/episodes/${key}</loc>
      <lastmod>${formatted}</lastmod>
    </url>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"> 
    <url>
      <loc>https://www.codebrew.fm/</loc>
    </url>
    <url>
      <loc>https://www.codebrew.fm/episodes</loc>
    </url>
    <url>
      <loc>https://www.codebrew.fm/about</loc>
    </url>
    ${episodesXml}
    </urlset>`;

  res.end(xml);
}
