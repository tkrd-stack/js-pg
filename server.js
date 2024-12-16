const http = require('http');
const fs = require('fs');
const PORT = 8000;
const html = fs.readFileSync('./fetch.html');

const server = http.createServer((req, res) => {
  const header = {
    'Access-Control-Allow-Origin': '*' /* @dev First, read about security */,
    'Access-Control-Allow-Methods': 'OPTIONS, POST, GET',
    'Access-Control-Max-Age': 2592000, // 30 days
  };
  if (req.method === 'GET') {
    res.writeHead(200, header);

    res.end(req.url);
  } else if (req.method === 'POST') {
    let data = '';
    req
      .on('data', (chunk) => {
        data += chunk;
      })
      .on('end', () => {
        console.log('data', data);
      });
    res.setHeaders(header);
    res.end(data);
  }
});

// サーバーを指定したポートで起動
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
