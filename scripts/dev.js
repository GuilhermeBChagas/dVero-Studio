import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const PORT = Number(process.env.PORT || 3000);
const ROOT = process.cwd();

function serveFile(res, filePath, contentType = null) {
  fs.promises
    .readFile(filePath)
    .then((content) => {
      const ext = path.extname(filePath).toLowerCase();
      const types = {
        '.html': 'text/html; charset=utf-8',
        '.css': 'text/css',
        '.js': 'application/javascript',
        '.json': 'application/json',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.png': 'image/png',
        '.webp': 'image/webp',
        '.gif': 'image/gif',
        '.avif': 'image/avif',
        '.svg': 'image/svg+xml',
        '.ico': 'image/x-icon',
      };
      res.writeHead(200, { 'content-type': contentType || types[ext] || 'application/octet-stream' });
      res.end(content);
    })
    .catch(() => {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Não encontrado');
    });
}

function resolveFile(requestUrl) {
  // Se começa com /blog/, serve de blog/dist/
  if (requestUrl.startsWith('/blog/') || requestUrl === '/blog') {
    const blogPath = requestUrl === '/blog' ? '/index.html' : requestUrl.slice('/blog'.length);
    const filePath = path.join(ROOT, 'blog', 'dist', blogPath);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) return filePath;
    const dirIndexPath = path.join(filePath, 'index.html');
    if (fs.existsSync(dirIndexPath) && fs.statSync(dirIndexPath).isFile()) return dirIndexPath;
    // Fallback para index.html (SPA / rotas do Astro)
    const indexPath = path.join(ROOT, 'blog', 'dist', 'index.html');
    if (fs.existsSync(indexPath)) return indexPath;
    return null;
  }

  // Site principal: serve da raiz
  const filePath = path.join(ROOT, requestUrl === '/' ? 'index.html' : requestUrl);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) return filePath;

  // Fallback: tenta index.html da raiz (rotas do site principal)
  const rootIndex = path.join(ROOT, 'index.html');
  if (fs.existsSync(rootIndex)) return rootIndex;

  return null;
}

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url);
  let requestUrl = parsedUrl.pathname || '/';

  // Remove query string para resolução de arquivo
  const filePath = resolveFile(requestUrl);

  if (!filePath) {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Não encontrado');
    return;
  }

  serveFile(res, filePath);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\nServidor rodando em:\n  - Local:   http://localhost:${PORT}\n  - Blog:    http://localhost:${PORT}/blog/\n  - Site:    http://localhost:${PORT}/\n`);
});
