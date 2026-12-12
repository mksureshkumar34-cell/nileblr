require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const http = require('http');
const mod = require('./dist/index.js');
const handler = typeof mod === 'function' ? mod : mod.default;
const port = Number(process.env.PORT) || 4000;
http.createServer((req, res) => {
  Promise.resolve(handler(req, res)).catch((err) => {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ success: false, message: err.message }));
  });
}).listen(port, () => console.log('Nile API listening on http://localhost:' + port));
