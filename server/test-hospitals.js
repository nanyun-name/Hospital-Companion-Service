const http = require('http');

const options = {
  hostname: 'localhost',
  port: 3002,
  path: '/api/hospitals',
  method: 'GET'
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log('状态码:', res.statusCode);
    const data = JSON.parse(body);
    console.log('响应:', JSON.stringify(data, null, 2));
  });
});

req.on('error', (e) => {
  console.error('请求错误:', e.message);
});

req.end();