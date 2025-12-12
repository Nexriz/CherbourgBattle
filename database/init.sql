CREATE DATABASE IF NOT EXISTS battle;
USE battle;
-- Table des joueurs 
CREATE TABLE IF NOT EXISTS joueurs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pseudo VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des parties jouées
CREATE TABLE IF NOT EXISTS parties (
    id INT AUTO_INCREMENT PRIMARY KEY,
    joueur_id INT NOT NULL,           
    resultat ENUM('VICTOIRE', 'DEFAITE') NOT NULL, -- Gagné ou Perdu
    coups_tires INT DEFAULT 0,         -- Nombre de tirs effectués
    coups_reussis INT DEFAULT 0,       -- Nombre de tirs réussis
    temps_secondes INT DEFAULT 0,      -- Durée de la partie en secondes
    date_partie TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (joueur_id) REFERENCES joueurs(id) ON DELETE CASCADE
);