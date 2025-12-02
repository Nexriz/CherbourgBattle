import React, { useState, useEffect } from "react";
import "../CSS/Grid.css";
import { generateBoard } from "../utils";

export default function Grid({ shots, selectedCell}) {
  const gridSize = 10;
  const [board, setBoard] = useState(generateBoard());
  
  const rows = [];
  for (let y = 0; y < gridSize; y++) {
    const cells = [];
    for (let x = 0; x < gridSize; x++) {
      const isSelected = selectedCell.x === x && selectedCell.y === y;
      const shot = shots.find(s => s.x === x && s.y === y);
      const cellStyle = {
        backgroundColor: shot ? (shot.resultat === "touche" ? "red" : "lightgray") : board[y][x]?.color || "",
      };

      cells.push(
        <div key={`${x}-${y}`} className={`cell ${isSelected ? "selected" : ""}`} style={cellStyle}>
          {x},{y}
        </div>
      );
    }
    rows.push(
      <div key={y} className="row">
        {cells}
      </div>
    );
  }

  return (
    <div className="grid">
        {rows}    
    </div>
  
  );
}
