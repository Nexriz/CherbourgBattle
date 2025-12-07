const express = require('express');
const cors = require('cors');
const WebSocket = require('ws');
const { pool } = require('./db');
const { parser } = require('./serial');

const app = express();
app.use(cors());
app.use(express.json());


// API REST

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


// Création du serveur WebSocket
const wss = new WebSocket.Server({ server });

// PARTIE 1 : Écoute de l'Arduino via le port série

parser.on('data', (line) => {
  // Debug dans le terminal Node
  console.log("Arduino envoie:", line);

  const parts = line.trim().split(",");
  const x = Number(parts[0]);
  const y = Number(parts[1]);
  const fire = Number(parts[2]);

  // Sécurité : si les données sont incomplètes
  if (parts.length !== 3 || Number.isNaN(x) || Number.isNaN(y) || Number.isNaN(fire)) {
    console.log("Données invalides ignorées:", line);
    return;
  }

  const data = JSON.stringify({ x, y, fire });

  // On envoie le message à tous les clients connectés 
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(data);
    }
  });
});


// PARTIE 2 : Gestion des connexions Clients 

wss.on('connection', (ws) => {
  console.log('Nouveau client WebSocket connecté (React)');

  ws.on('close', () => {
    console.log('Client déconnecté');
  });
});