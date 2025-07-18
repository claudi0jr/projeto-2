const rssService = require('../services/rss.service');
const s3Service = require('../services/s3.service');

exports.getFeed = async (req, res) => {
  try {
    const feed = await rssService.parseFeed();
    res.json(feed);
  } catch (error) {
    console.error('Erro ao obter feed:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.saveToS3 = async (req, res) => {
  try {
    const feed = await rssService.parseFeed();
    const result = await s3Service.uploadToS3(feed);
    res.json(result);
  } catch (error) {
    console.error('Erro ao salvar no S3:', error);
    res.status(500).json({
      error: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined,
    });
  }
};
