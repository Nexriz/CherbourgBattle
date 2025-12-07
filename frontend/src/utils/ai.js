export function aiMove(prevShots) {

    const shootableCell = [];
    for(let y = 0; y<10; y++){
        for(let x = 0; x<10; x++){
            const shotsCell = prevShots.some( shots => shots.x === x && shots.y === y);
            if(!shotsCell){
                shootableCell.push({x: x, y: y});
            }; 
        };
    };

    if(shootableCell.length === 0){
        return null; //Plus aucune case de libre
    };
    return shootableCell[Math.floor(Math.random() * shootableCell.length)];
}