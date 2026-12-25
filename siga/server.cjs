const http = require('node:http');
const contactHandler = require('./api/contact.js');

const PORT = 3000;

const server = http.createServer(async (req, res) => {
  const pathname = new URL(
    req.url,
    'http://localhost'
  ).pathname;

  if (pathname === '/health') {
    res.writeHead(200, {
      'Content-Type': 'application/json'
    });

    return res.end(JSON.stringify({
      status: 'ok'
    }));
  }

  if (pathname === '/api/contact') {
    try {
      return await contactHandler(req, res);
    } catch (error) {
      console.error(error);

      if (!res.headersSent) {
        res.writeHead(500, {
          'Content-Type': 'application/json'
        });
      }

      return res.end(JSON.stringify({
        ok: false
      }));
    }
  }

  res.writeHead(404, {
    'Content-Type': 'application/json'
  });

  res.end(JSON.stringify({
    message: 'Not found'
  }));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`SIGA API running on port ${PORT}`);
});