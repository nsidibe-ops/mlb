// server.js
require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const path = require('path');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// Rate limiting: 100 requests per 15 mins per IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests. Try again later.'
});
app.use('/api', limiter);

// Serve static frontend
app.use(express.static(path.join(__dirname, 'public')));

// Proxy endpoint
app.get('/api/scores', async (req, res) => {
  try {
    const date = req.query.date || new Date().toISOString().split('T')[0];
    const url = `https://api.sportsdata.io/v3/mlb/scores/json/ScoresByDate/${date}`;
    const response = await fetch(url, {
      headers: { 'Ocp-Apim-Subscription-Key': process.env.SPORTSDATA_KEY }
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('Proxy error:', err);
    res.status(500).json({ error: 'Failed to fetch scores' });
  }
});

app.get('/api/teams', async (req, res) => {
  try {
    const url = 'https://api.sportsdata.io/v3/mlb/scores/json/Teams';
    const response = await fetch(url, {
      headers: { 'Ocp-Apim-Subscription-Key': process.env.SPORTSDATA_KEY }
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch teams' });
  }
});

app.get('/api/players', async (req, res) => {
  try {
    const url = 'https://api.sportsdata.io/v3/mlb/stats/json/Players';
    const response = await fetch(url, {
      headers: { 'Ocp-Apim-Subscription-Key': process.env.SPORTSDATA_KEY }
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch players' });
  }
});

// Fallback: serve index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
});