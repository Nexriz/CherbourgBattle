const express = require('express');
const router = express.Router();
const { pool } = require('../db');

// Route: POST /api/parties (Sauvegarde fin de partie)
router.post('/parties', async (req, res) => {
    const { joueur_id, resultat, coups, hits, temps } = req.body;
    try {

        if (!joueur_id || !resultat) {
            return res.status(400).json({ error: "Données manquantes" });
        }
        const result = await pool.query(
        "INSERT INTO parties (joueur_id, resultat, coups_tires,coups_reussis, temps_secondes) VALUES (?, ?, ?, ?, ?)",
         [joueur_id, resultat, coups, hits, temps]
            )

        res.json({ success: true, message: "Partie sauvegardée !" });
    } catch (err) {
        res.status(500).send("Erreur serveur");
    }
});

// Route: GET /api/historique/:id
router.get('/historique/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        const sql = `SELECT id, resultat, coups_tires, temps_secondes, date_partie FROM parties WHERE joueur_id = ?`;
        
        const rows = await pool.query(sql, [userId]);
        res.json(rows || []);
        
    } catch (err) {
        res.status(500).send("Erreur DB");
    }
});

// Route: GET /api/stats/:id
router.get('/stats/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        
        const sql = `
            SELECT 
                COUNT(*) as total_parties,
                SUM(CASE WHEN resultat = 'VICTOIRE' THEN 1 ELSE 0 END) as victoires,
                SUM(CASE WHEN resultat = 'DEFAITE' THEN 1 ELSE 0 END) as defaites,
                AVG(temps_secondes) as moy_temps,
                MIN(CASE WHEN resultat = 'VICTOIRE' THEN temps_secondes END) as meilleur_temps,
                MAX(temps_secondes) as pire_temps,
                SUM(coups_tires) as total_tirs,
                SUM(coups_reussis) as total_hits
            FROM parties WHERE joueur_id = ?`;
        
        const [rows] = await pool.query(sql, [userId]);
        const data = rows[0];

        const stats = {
            victory: Number(data.victoires) || 0,
            defeat: Number(data.defaites) || 0,
            avgTime: Math.round(Number(data.moy_temps)) || 0,
            totalShots: Number(data.total_tirs) || 0,
            hits: Number(data.total_hits) || 0,
            fastestWin: Number(data.meilleur_temps) || 0,
            longestGame: Number(data.pire_temps) || 0
        };
        res.json(stats);
    } catch (err) {
        res.status(500).send("Erreur calcul statistiques");
    }
});

module.exports = router;