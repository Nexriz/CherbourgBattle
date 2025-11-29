import React, { useState, useEffect } from "react";
import "../CSS/Grid.css";
import { generateBoard } from "../utils";

export default function Grid({ ws }) {
  const gridSize = 10;
  const [board, setBoard] = useState(generateBoard());
  const [selectedCell, setSelectedCell] = useState({ x: -1, y: -1 });
  const [shots, setShots] = useState([]); // cases tirées

  // Reception WebSocket
  useEffect(() => {
    if (!ws) return;
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.action === "move") {
        setSelectedCell({ x: data.x, y: data.y });
      } else if (data.action === "tir") {
        setShots((prev) => [...prev, { x: data.x, y: data.y, resultat: data.resultat }]);
      }
    };
  }, [ws]);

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
