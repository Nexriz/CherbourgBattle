import React from "react";
import "../CSS/Grid.css";

export default function Grid({ shots, selectedCell, shownShips, board }) {
  const gridSize = 10;

  // 1. Sécurité : Si le plateau n'est pas encore généré, on affiche un message
  if (!board) return <div className="loading">Chargement de la flotte...</div>;

  const rows = [];

  for (let y = 0; y < gridSize; y++) {
    const cells = [];
    for (let x = 0; x < gridSize; x++) {
      
      // Récupération des données
      const ship = board[y][x];
      const isShip = ship !== null;
      
      // Est-ce que c'est la position de l'Arduino ?
      // On vérifie que selectedCell existe pour éviter le crash "undefined"
      const isCursor = selectedCell && selectedCell.x === x && selectedCell.y === y;
      
      // Est-ce qu'on a déjà tiré ici ?
      const shot = shots.find(s => s.x === x && s.y === y);

      // --- Construction des classes CSS ---
      let cellClass = "cell";
      let style = {};
      let icon = null;

      // A. Gestion des Bateaux (Couleur)
      // On montre le bateau si : on a demandé à tout voir (shownShips) OU il est touché
      if (isShip && (shownShips || (shot && shot.resultat === "touche"))) {
        cellClass += " ship";
        if (ship.color) {
          style.backgroundColor = ship.color;
          // style.opacity = 0.8; // Optionnel
        }
      }

      // B. Gestion du Curseur (Arduino)
      if (isCursor) {
        // IMPORTANT : On utilise la classe "cursor" pour faire le cadre jaune
        // (Assure-toi que ton CSS .cursor a bien border: yellow et z-index)
        cellClass += " cursor"; 
      }

      // C. Gestion des Tirs (Icônes)
      if (shot) {
        if (shot.resultat === "touche") {
          cellClass += " hit";
          icon = "💥"; // Boom
        } else {
          cellClass += " miss";
          icon = "❌"; // Raté
        }
      } 
      // Si c'est le curseur et qu'il n'y a pas de tir, on peut mettre un petit viseur (optionnel)
      else if (isCursor) {
        icon = "+"; 
      }

      cells.push(
        <div key={`${x}-${y}`} className={cellClass} style={style}>
          {icon}
        </div>
      );
    }
    
    // On pousse la ligne complète
    rows.push(
      <div key={y} className="row">
        {cells}
      </div>
    );
  }

  return <div className="grid">{rows}</div>;
}