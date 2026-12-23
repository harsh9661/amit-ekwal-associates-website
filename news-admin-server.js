const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const exec = promisify(execFile);
const root = __dirname;
const newsFile = path.join(root, 'news.md');
const files = {
  '/': ['news-admin.html', 'text/html; charset=utf-8'],
  '/admin.js': ['news-admin.js', 'text/javascript; charset=utf-8'],
  '/admin.css': ['news-admin.css', 'text/css; charset=utf-8']
};
const git = async (...args) => (await exec('git', args, { cwd: root, timeout: 60000 })).stdout.trim();
function reply(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}
let publishing = false;

async function publish(entries) {
  if (!Array.isArray(entries) || entries.length > 100) throw new Error('Invalid update list.');
  const clean = entries.map(e => {
    const line = v => String(v || '').replace(/[\r\n]+/g, ' ').trim();
    const title = line(e.title), date = line(e.date), category = line(e.category), source = line(e.source);
    const body = String(e.body || '').trim();
    if (!title || !body || title.length > 180 || body.length > 20000 || category.length > 80 ||
        (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) || (source && !/^https?:\/\//i.test(source))) {
      throw new Error('Each update needs a title and text. Check the date and source link.');
    }
    return { title, date, category, source, body };
  });
  if (await git('branch', '--show-current') !== 'main') throw new Error('Publishing requires the main branch.');
  await git('fetch', 'origin', 'main');
  if (await git('rev-parse', 'HEAD') !== await git('rev-parse', 'origin/main')) {
    throw new Error('Local and GitHub versions differ. Sync the repository before publishing.');
  }
  const blocks = clean.map(e => [
    '## ' + e.title,
    e.date && 'Date: ' + e.date,
    e.category && 'Category: ' + e.category,
    e.source && 'Source: ' + e.source
  ].filter(Boolean).join('\n') + '\n\n' + e.body);
  const content = '# News & Events\n\n' + blocks.join('\n\n') + '\n';
  await fs.writeFile(newsFile, content, 'utf8');
  if (!await git('status', '--porcelain', '--', 'news.md')) return 'No changes to publish.';
  await git('add', '--', 'news.md');
  await git('commit', '--only', '-m', 'Update news and events', '--', 'news.md');
  await git('push', 'origin', 'main');
  return 'Published to GitHub. Pages may take a few minutes to update.';
}

http.createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (req.method === 'GET' && files[pathname]) {
      const [file, type] = files[pathname];
      res.writeHead(200, { 'Content-Type': type });
      return res.end(await fs.readFile(path.join(root, file)));
    }
    if (req.method === 'GET' && pathname === '/api/news') {
      return reply(res, 200, { text: await fs.readFile(newsFile, 'utf8') });
    }
    if (req.method === 'POST' && pathname === '/api/publish') {
      if (!req.headers['content-type']?.startsWith('application/json')) return reply(res, 415, { error: 'JSON required.' });
      if (publishing) return reply(res, 409, { error: 'Publishing is already in progress.' });
      let body = '';
      for await (const chunk of req) {
        body += chunk.toString();
        if (body.length > 250000) return reply(res, 413, { error: 'Update list is too large.' });
      }
      const data = JSON.parse(body);
      publishing = true;
      try { return reply(res, 200, { message: await publish(data.entries) }); }
      finally { publishing = false; }
    }
    reply(res, 404, { error: 'Not found.' });
  } catch (error) {
    reply(res, 400, { error: error.message || 'Unable to publish.' });
  }
}).listen(Number(process.env.ADMIN_PORT || 3001), '127.0.0.1', function () {
  console.log('News Admin Panel: http://127.0.0.1:' + this.address().port);
});
