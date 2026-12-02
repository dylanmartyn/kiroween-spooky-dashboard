// Tiny CORS proxy for the AWS Health currentevents endpoint.
// Run: node server.js
// Then open index.html via: open http://localhost:3001
const http  = require('http');
const https = require('https');

const PORT         = 3001;
const HEALTH_URL   = 'https://health.aws.amazon.com/public/currentevents';

const server = http.createServer((req, res) => {
  // Serve index.html at /
  if (req.url === '/' || req.url === '/index.html') {
    const fs   = require('fs');
    const path = require('path');
    const file = path.join(__dirname, 'index.html');
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); res.end('Not found'); return; }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return;
  }

  // Proxy endpoint: GET /health
  if (req.url === '/health' && req.method === 'GET') {
    https.get(HEALTH_URL, (upstream) => {
      const chunks = [];
      upstream.on('data', c => chunks.push(c));
      upstream.on('end', () => {
        const buf  = Buffer.concat(chunks);
        // AWS returns UTF-16 BE with BOM 0xFE 0xFF.
        // Node has no native utf16be decoder, so swap every byte pair after the BOM.
        const start  = (buf[0] === 0xFE && buf[1] === 0xFF) ? 2 : 0;
        const src    = buf.slice(start);
        const swapped = Buffer.allocUnsafe(src.length);
        for (let i = 0; i + 1 < src.length; i += 2) {
          swapped[i]   = src[i + 1];
          swapped[i+1] = src[i];
        }
        const text = swapped.toString('utf16le');
        let parsed;
        try { parsed = JSON.parse(text); }
        catch (e) {
          res.writeHead(502, corsHeaders({ 'Content-Type': 'text/plain' }));
          res.end('Bad upstream JSON: ' + e.message);
          return;
        }
        const out = JSON.stringify(parsed);
        res.writeHead(200, corsHeaders({
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(out),
        }));
        res.end(out);
      });
    }).on('error', (e) => {
      res.writeHead(502, corsHeaders({ 'Content-Type': 'text/plain' }));
      res.end('Upstream error: ' + e.message);
    });
    return;
  }

  // Everything else
  res.writeHead(404, corsHeaders({ 'Content-Type': 'text/plain' }));
  res.end('Not found');
});

function corsHeaders(extra = {}) {
  return Object.assign({
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET',
  }, extra);
}

server.listen(PORT, '127.0.0.1', () => {
  console.log(`DEAD ZONE proxy running → http://localhost:${PORT}`);
  console.log('Open http://localhost:3001 in your browser.');
});
