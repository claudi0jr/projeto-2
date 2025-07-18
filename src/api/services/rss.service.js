const RSSParser = require('rss-parser');
const parser = new RSSParser();

module.exports = {
  parseFeed: async () => {
    const feedUrl = process.env.RSS_FEED_URL || 'https://diolinux.com.br/feed';
    return parser.parseURL(feedUrl);
  },
};
