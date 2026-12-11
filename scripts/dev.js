// Máy chủ tĩnh cho dist/, build lại mỗi lần tải trang. Không cần thư viện ngoài.
const http = require('http'), fs = require('fs'), path = require('path');
const build = require('./build.js');
const dist = path.join(__dirname, '..', 'dist'), port = +process.env.PORT || 5173;
const MIME = { '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.js': 'text/javascript' };

http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') { try { build(); } catch (e) { res.writeHead(500); return res.end(String(e)); } p = '/index.html'; }
  const f = path.join(dist, path.normalize(p).replace(/^([/\\])+/, ''));
  if (!f.startsWith(dist)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (err, buf) => {
    if (err) { res.writeHead(404); return res.end('Không tìm thấy'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(buf);
  });
}).listen(port, () => console.log(`Mở http://localhost:${port}`));
