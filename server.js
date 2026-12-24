const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const BLOCKED_PATHS = [
  '/node_modules',
  '/package.json',
  '/package-lock.json',
  '/server.js',
  '/metadata.json',
];

app.use((req, res, next) => {
  if (
    BLOCKED_PATHS.some(
      (blocked) => req.path === blocked || req.path.startsWith(`${blocked}/`)
    )
  ) {
    return res.status(404).send('Not found');
  }
  next();
});

app.use(
  express.static(__dirname, {
    dotfiles: 'ignore',
    index: 'index.html',
  })
);

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Static server listening on http://${HOST}:${PORT}`);
});
