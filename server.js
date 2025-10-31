const http = require('http');

const server = http.createServer((req, res) => {
  // Normalize path (ignore query params)
  const urlPath = req.url.split('?')[0];

  if (urlPath === '/pac') {
    const pacContent = `// PAC file: proxy with fallback to DIRECT
function FindProxyForURL(url, host) {
    var proxy = "PROXY 192.168.100.32:9094";
    return proxy;
}`;

    res.writeHead(200, {
      'Content-Type': 'application/x-ns-proxy-autoconfig',
      'Content-Length': Buffer.byteLength(pacContent),
    });
    res.end(pacContent);
  } else {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World\n');
  }
});

server.listen(1337, '127.0.0.1', () => {
  console.log('✅ Server running at http://127.0.0.1:1337/');
});
