const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { openStore } = require('./enquiry-store');

const db = openStore();
const insert = db.prepare('INSERT INTO enquiries (created_at, name, email, interest, message) VALUES (?, ?, ?, ?, ?)');
const root = __dirname;
const pages = new Set(['index.html', 'privacy.html', 'terms.html', 'styles.css', 'script.js', 'news.js', 'ticker.js', 'news.md']);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.md': 'text/plain; charset=utf-8',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon'
};

function json(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(value));
}

async function receiveEnquiry(req, res) {
  let body = '';
  for await (const chunk of req) {
    body += chunk.toString();
    if (Buffer.byteLength(body) > 20000) return json(res, 413, { error: 'Enquiry is too long.' });
  }
  let data;
  try { data = JSON.parse(body); } catch { return json(res, 400, { error: 'Invalid enquiry.' }); }
  const field = key => typeof data?.[key] === 'string' ? data[key].trim() : '';
  const name = field('name'), email = field('email'), interest = field('interest'), message = field('message');
  if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254 || interest.length > 160 || !message || message.length > 5000) {
    return json(res, 400, { error: 'Please check your enquiry details.' });
  }
  insert.run(new Date().toISOString(), name, email, interest, message);
  return json(res, 201, { received: true });
}

const server = http.createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (pathname === '/api/enquiries' && req.method === 'POST') return await receiveEnquiry(req, res);
    if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Method not allowed.' });
    const name = pathname === '/' ? 'index.html' : decodeURIComponent(pathname.slice(1));
    const asset = /^assets\/[a-zA-Z0-9_-]+\.(webp|png|jpg|jpeg|svg|ico)$/i.test(name);
    if (!pages.has(name) && !asset) return json(res, 404, { error: 'Page not found.' });
    const file = path.join(root, name);
    const type = types[path.extname(file).toLowerCase()];
    const content = await fs.promises.readFile(file).catch(() => null);
    if (!content || !type) return json(res, 404, { error: 'Page not found.' });
    res.writeHead(200, { 'Content-Type': type });
    res.end(req.method === 'HEAD' ? undefined : content);
  } catch {
    if (!res.headersSent) json(res, 500, { error: 'Unable to complete the request.' });
    else res.end();
  }
});

const port = Number(process.env.PORT || 3000);
server.listen(port, '0.0.0.0', () => console.log('Website listening on port ' + server.address().port));
