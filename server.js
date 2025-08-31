const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ro_machines';
mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.log('MongoDB connection error:', err));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'RO Machine Server API is running!' });
});

// API endpoint for machine sync
app.post('/api/sync', (req, res) => {
  const { machineId, balance, tdsValue, apiKey } = req.body;
  
  // Simple API key validation
  if (apiKey !== process.env.API_KEY) {
    return res.status(401).json({ status: 'error', message: 'Invalid API key' });
  }
  
  console.log('Received data:', { machineId, balance, tdsValue });
  
  res.json({
    status: 'success',
    message: 'Data received successfully',
    receivedData: { machineId, balance, tdsValue }
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});