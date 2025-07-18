const express = require('express');
const path = require('path');
const rssController = require('./src/api/controllers/rss.controller');
const port = 3000;
const app = express();

// Middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname, 'src/views')));

// Rotas
app.get('/api/feed', rssController.getFeed);
app.post('/api/feed/save', rssController.saveToS3);

// Rota de teste
app.get('/api/test', (req, res) => {
  res.json({ status: 'API funcionando' });
});

// Frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/views/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
