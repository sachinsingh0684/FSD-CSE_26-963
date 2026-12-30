const http = require('http');
const PORT = process.env.PORT || 3000;

function send(res, status, type, body, extra = {}) {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', ...extra });
  res.end(body);
}
const json = (res, status, data) => send(res, status, 'application/json', JSON.stringify(data, null, 2));

const server = http.createServer((req, res) => {
  const path = req.url.split('?')[0];

  if (req.method === 'GET' && path === '/') {
    return send(res, 200, 'text/plain', 'Hello! Welcome to the Node.js server.');
  }
  if (req.method === 'GET' && path === '/about') {
    return send(res, 200, 'text/html',
      '<!DOCTYPE html><html><body><h1>About</h1><p>A server built with the http module.</p></body></html>',
      { 'Cache-Control': 'public, max-age=3600', 'X-Powered-By': 'Node.js', 'X-Assignment': '3' });
  }
  if (path === '/info' && (req.method === 'GET' || req.method === 'POST')) {
    // POST demonstrates the 201 status code listed in the requirements
    return json(res, req.method === 'POST' ? 201 : 200, {
      server: { nodeVersion: process.version, platform: process.platform, uptime: process.uptime() },
      request: { method: req.method, url: req.url, headers: req.headers }
    });
  }
  json(res, 404, { error: '404 Not Found', message: `No route for ${req.method} ${path}` });
});

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
