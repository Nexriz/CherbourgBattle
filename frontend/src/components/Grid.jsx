import React from "react";
import "../CSS/Grid.css";

export default function Grid({ shots, selectedCell, shownShips, board }) {
  const gridSize = 10;

  // Sécurité chargement
  if (!board) return <div className="loading">INITIALISATION RADAR...</div>;

  const cells = []; // On stocke tout ici, à plat

  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      
      const ship = board[y][x];
      const isShip = ship !== null;
      
      // Sécurité : on vérifie que selectedCell existe avant de lire x/y
      const isCursor = selectedCell && selectedCell.x === x && selectedCell.y === y;
      
      const shot = shots.find(s => s.x === x && s.y === y);

      let cellClass = "cell";
      let style = {};
      let icon = null;

      // A. Bateaux (Si demandé OU si touché)
      if (isShip && (shownShips || (shot && shot.resultat === "touche"))) {
        cellClass += " ship";
        if (ship.color) {
          style.backgroundColor = ship.color;
          style.opacity = 0.8; // Transparence pour garder le style "Ecran"
        }
      }

      // B. Curseur (Arduino)
      if (isCursor) {
        cellClass += " cursor"; 
      }

      // C. Tirs
      if (shot) {
        if (shot.resultat === "touche") {
          cellClass += " hit";
          icon = "💥";
        } else {
          cellClass += " miss";
          icon = "❌";
        }
      } else if (isCursor) {
        icon = "+";
      }

      cells.push(
        <div key={`${x}-${y}`} className={cellClass} style={style}>
          {icon}
        </div>
      );
    }
  }

  return <div className="grid">{cells}</div>;
}