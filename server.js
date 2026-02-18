const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

let monitoringConfig = null;
let isMonitoring = false;

app.get('/api/monitoring/config', (req, res) => {
  if (monitoringConfig) {
    res.json({ success: true, data: { ...monitoringConfig, isMonitoring } });
  } else {
    res.json({ success: false, message: 'No config found' });
  }
});

app.post('/api/monitoring/config', (req, res) => {
  monitoringConfig = req.body;
  res.json({ success: true, data: monitoringConfig });
});

app.put('/api/monitoring/config', (req, res) => {
  monitoringConfig = req.body;
  res.json({ success: true, data: monitoringConfig });
});

app.post('/api/monitoring/start', (req, res) => {
  if (!monitoringConfig) return res.json({ success: false, message: 'No config set' });
  isMonitoring = true;
  res.json({ success: true });
});

app.post('/api/monitoring/stop', (req, res) => {
  isMonitoring = false;
  res.json({ success: true });
});

app.get('/', (req, res) => {
  res.send('TLS Monitor Server is running!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
