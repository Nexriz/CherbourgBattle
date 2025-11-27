const express = require('express');
const cors = require('cors');
const WebSocket = require('ws');
const { pool } = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// ---------------------------
// API REST minimal
// ---------------------------

// Test DB
app.get('/api/test', async (req, res) => {
  try {
    const rows = await pool.query("SELECT 1 AS test");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur DB");
  }
});

// Récupérer tous les joueurs
app.get('/api/joueurs', async (req, res) => {
  try {
    const rows = await pool.query("SELECT * FROM joueurs");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur DB");
  }
});

// Ajouter un joueur
app.post('/api/joueurs', async (req, res) => {
  const { pseudo } = req.body;
  try {
    const result = await pool.query("INSERT INTO joueurs (pseudo) VALUES (?)", [pseudo]);
    res.json({ id: result.insertId, pseudo });
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur DB");
  }
});

// Serveur HTTP + WebSocket

const PORT = 3001;
const server = app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});

// WebSocket pour envoyer des coordonnées (simule de Arduino mais rien pour l instant)
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
  console.log('Client WebSocket connecté');

  // juste un exemple : envoyer des coordonnées aléatoires toutes les 2 sec
  const interval = setInterval(() => {
    const x = Math.floor(Math.random() * 10);
    const y = Math.floor(Math.random() * 10);
    ws.send(JSON.stringify({ x, y }));
  }, 2000);

  ws.on('close', () => {
    clearInterval(interval);
    console.log('Client déconnecté');
  });
});
