const WebSocket = require('ws');
const express = require('express');
const cors = require('cors');

const { parser } = require('./serial');

// 1. import des modules

const joueursRoutes = require('./api/joueurs');
const partiesRoutes = require('./api/parties');

const app = express();
app.use(cors());
app.use(express.json());

// 2. montage des routes
// Tout ce qui est dans joueurs.js et parties.js sont accessibles via /api/...
app.use('/api', joueursRoutes);

app.use('/api', partiesRoutes);


// 3. lancement du serveur HTTP
const PORT = 3001;
const server = app.listen(PORT, () => {
  console.log(` Backend running on port ${PORT}`);
});

// 4. creation du serveur WebSocket
const wss = new WebSocket.Server({ server });

// 5. gestion des données Arduino via WebSocket

// Écoute des données venant de l'USB (Arduino)
parser.on('data', (line) => {
  // Affiche dans la console pour debug
  console.log("Arduino envoie:", line);

  // Découpage des données "x,y,tir"
  const parts = line.trim().split(",");
  const x = Number(parts[0]);
  const y = Number(parts[1]);
  const fire = Number(parts[2]);

  // Si les données sont incomplètes, on ignore
  if (parts.length !== 3 || Number.isNaN(x) || Number.isNaN(y) || Number.isNaN(fire)) {
    return;
  }

  // Création du paquet JSON
  const data = JSON.stringify({ x, y, fire });

  // Diffusion à tous les clients React connectés
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(data);
    }
  });
});

// Gestion des connexions clients
wss.on('connection', (ws) => {
  console.log('Client React connecté au WebSocket');

  ws.on('close', () => {
    console.log('Client déconnecté');
  });
});