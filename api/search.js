const TorrentSearchApi = require('torrent-search-api');

export default async function handler(req, res) {
  // 1. Get the search term from the URL (e.g., /api/search?q=dune)
  const query = req.query.q;

  if (!query) {
    return res.status(400).json({ error: 'Query parameter "q" is required' });
  }

  try {
    // 2. ONLY enable fast/reliable providers to avoid timeouts
    TorrentSearchApi.enableProvider('1337x');
    TorrentSearchApi.enableProvider('ThePirateBay');

    // 3. Perform the search (limiting to 10 results for speed)
    const results = await TorrentSearchApi.search(query, 'All', 10);

    // 4. Send results back to your website
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ error: 'Search failed or timed out' });
  }
}
