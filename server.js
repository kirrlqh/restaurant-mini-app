const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8080;

console.log(`🔄 MINI APP: Starting on port ${PORT}`);

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json'
};

const server = http.createServer((req, res) => {
  console.log(`📨 Request: ${req.url}`);

  let filePath = req.url === '/' ? '/index.html' : req.url;
  filePath = path.join(__dirname, 'static', filePath);

  const ext = path.extname(filePath).toLowerCase();
  const mimeType = MIME_TYPES[ext] || 'text/plain';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      console.log(`❌ File not found: ${filePath}`);
      // Возвращаем index.html для SPA
      fs.readFile(path.join(__dirname, 'static', 'index.html'), (err, data) => {
        if (err) {
          res.writeHead(404);
          res.end('File not found');
        } else {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(data);
        }
      });
    } else {
      console.log(`✅ Serving: ${filePath}`);
      res.writeHead(200, { 'Content-Type': mimeType });
      res.end(data);
    }
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ MINI APP: Running on port ${PORT}`);
  console.log(`📱 Mini App is READY!`);
  console.log(`🌐 Access via: https://restaurant-mini-app.up.railway.app`);
});