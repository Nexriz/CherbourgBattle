const express = require('express');
const router = express.Router();
const { pool } = require('../db'); // On remonte d'un dossier pour trouver db.js

// Route: POST /api/login
router.post('/login', async (req, res) => {
    const { pseudo } = req.body;
    if (!pseudo) return res.status(400).json({ error: "Pseudo requis" });

    try {
        const existingUsers = await pool.query("SELECT * FROM joueurs WHERE pseudo = ?", [pseudo]);
        if (existingUsers.length > 0) {
            console.log(`Joueur connecté : ${pseudo}`);
            res.json(existingUsers[0]);
        } else {
            const result = await pool.query("INSERT INTO joueurs (pseudo) VALUES (?)", [pseudo]);
            const newId = Number(result.insertId); 
            
            console.log(`Nouveau joueur créé : ${pseudo} (ID: ${newId})`);
            res.json({ id: newId, pseudo: pseudo });
        }
    } catch (err) {
        console.error(err);
        res.status(500).send("Erreur serveur");
    }
});

// Route: GET /api/joueurs (Liste de tous les joueurs)
router.get('/joueurs', async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM joueurs");
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Erreur DB");
    }
});

module.exports = router;