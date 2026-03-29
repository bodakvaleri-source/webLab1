const express = require('express');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Server is working');
});

app.get('/api/status', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Server is running'
  });
});

app.listen(PORT, () => {
  console.log(`Server started successfully`);
  console.log(`Local host: http://localhost:${PORT}/`);
  console.log(`API status: http://localhost:${PORT}/api/status`);
});