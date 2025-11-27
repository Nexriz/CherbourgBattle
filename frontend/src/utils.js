// src/utils.js
export const BOAT_COLORS = ["#e74c3c", "#3498db", "#2ecc71", "#f1c40f", "#9b59b6"];

export function generateBoard() {
  const SIZE = 10;
  const boats = [
    { id: 1, size: 5 },
    { id: 2, size: 4 },
    { id: 3, size: 3 },
    { id: 4, size: 2 },
    { id: 5, size: 1 },
  ];

  const board = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));

  boats.forEach((boat, index) => {
    let placed = false;
    while (!placed) {
      const vertical = Math.random() < 0.5;
      const x = Math.floor(Math.random() * SIZE);
      const y = Math.floor(Math.random() * SIZE);

      // Vérifier si le bateau rentre dans le plateau
      if (vertical) {
        if (y + boat.size > SIZE) continue;
        // Vérifier collision
        if (board.slice(y, y + boat.size).some(row => row[x] !== null)) continue;
        // Placer le bateau
        for (let i = 0; i < boat.size; i++) {
          board[y + i][x] = { id: boat.id, color: BOAT_COLORS[index] };
        }
        placed = true;
      } else {
        if (x + boat.size > SIZE) continue;
        if (board[y].slice(x, x + boat.size).some(cell => cell !== null)) continue;
        for (let i = 0; i < boat.size; i++) {
          board[y][x + i] = { id: boat.id, color: BOAT_COLORS[index] };
        }
        placed = true;
      }
    }
  });

  return board;
}
