import { useState } from "react";
import "../CSS/Grid.css";
import { generateBoard } from "../utils";

export default function Grid({ shots, selectedCell, shownShips}) {
  const gridSize = 10;

  const [board, setBoard] =useState(generateBoard());
  const cells = [];

  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      let icon = "";
      let shipNotNull = false;
      let cellClass = "cell";
      let style = {};

      const isSelected = selectedCell.x === x && selectedCell.y === y;
      const shot = shots.find(s => s.x === x && s.y === y);


      const ship = board[y][x];
      if(ship !== null){
        shipNotNull = true;
      };

      
      if(shipNotNull && shownShips){
        cellClass += " ship";
        if (ship.color !== null){
          style.backgroundColor = ship.color;
          style.opacity = 0.8;
        }
      }


      if(isSelected){
        cellClass += " selected";
        icon = <div className="cross">+</div>
      };

      if(shot){
        if(shipNotNull){
          cellClass += " hit";
          icon = "💥";
        } else {
          cellClass += " miss";
          icon = "❌";
        };
      };

      cells.push(
        <div key={`${x}-${y}`} className={cellClass} style={style} >
            {icon}
        </div>
      );
    }
  }

  return (
    <div className="grid">
      {cells}    
    </div>
  
  );
}
