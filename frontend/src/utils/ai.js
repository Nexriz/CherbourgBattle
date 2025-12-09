export function aiMove(prevShots, difficulty) {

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

    if(difficulty === "Facile"){
        return shootableCell[Math.floor(Math.random() * shootableCell.length)];

    };

    let potentialTarget = []; // Liste des cases voisines aux bateaux touchés

    const ShipsDamaged =  prevShots.filter(shot => shot.resultat === "touche"); // Liste des bateaux touchés
    
    if(difficulty === "Difficile" && ShipsDamaged.length >= 2){
        const aligned = AlignedTargets(ShipsDamaged, prevShots);
        if(aligned.length > 0){
            return aligned[Math.floor(Math.random() * aligned.length)];
        }
    }


    ShipsDamaged.forEach(element => {
        getBoatNeighbors(element.x, element.y, prevShots, potentialTarget); // Récupération des voisins des bateaux touchés
    });

    //Vérification si on a des cases à tirer en priorité
    if(potentialTarget.length > 0){
        return potentialTarget[Math.floor(Math.random() * potentialTarget.length)]; // On tire sur une case aléatoire dans la liste des priorités
    }

    if(difficulty === "Difficile"){
        const damier = shootableCell.filter(cell => (cell.x + cell.y) % 2 === 0); // On récupère en damier (augmente la chance de toucher un bateau)
        if(damier.length > 0){
            return damier[Math.floor(Math.random() * damier.length)];
        }
    }

    return shootableCell[Math.floor(Math.random() * shootableCell.length)]; // Sinon on tire aléatoirement

};

function getBoatNeighbors(x, y, alreadyShots, potentialTarget){
    const neighbors = [
        {x : x, y : y - 1}, //Haut
        {x : x, y : y + 1}, //Bas
        {x : x + 1, y : y}, //Droite
        {x : x - 1, y : y} //Gauche
    ]

    neighbors.forEach(n => {
        const InsideGrid = n.x >= 0 && n.x <= 9 && n.y >=0 && n.y <= 9; // On vérifie si le voisin est dans la grille
        if(InsideGrid){
            const AlreadyShot = alreadyShots.some(shot => shot.x === n.x && shot.y === n.y); // On vérifie si le voisin a déja été touché

            // On vérie si le voisin n'est pas déja dans la liste des priorités
            const AlreadyPotentialTarget = potentialTarget.some(target => target.x === n.x && target.y === n.y); 

            //On ajoute à la liste des priorités
            if(!AlreadyShot && !AlreadyPotentialTarget){
                potentialTarget.push(n);
            };
        };
    })
};

function AlignedTargets(CellHit, prevShots){
    let targets = [];

    //Vérification Horizontale si 2 cellules touchés sont en forme de ligne
    const cellX = [...CellHit];
    const sortX = cellX.sort((a, b) => a.x - b.x);
    for(let i = 0 ; i < sortX.length-1; i++){
        if(sortX[i].y === sortX[i+1].y && sortX[i+1].x === sortX[i].x + 1){
            targets.push({x : sortX[i].x - 1, y : sortX[i].y});
            targets.push({x : sortX[i+1].x + 1, y : sortX[i].y});
        }
    }

    //Vérification Verticale si 2 cellules sont touchés sont en forme de colonne
    const cellY = [...CellHit];
    const sortY = cellY.sort((a, b) => a.y - b.y);
    for(let i = 0 ; i < sortY.length-1; i++){
        if(sortY[i].x === sortY[i+1].x && sortY[i+1].y === sortY[i].y + 1){
            targets.push({x : sortY[i].x, y : sortY[i].y - 1});
            targets.push({x : sortY[i].x, y : sortY[i+1].y + 1});
        }
    }

    //Nettoyage pour garder que ceux dans la grille et non déjà tirer
    return targets.filter(t => {
        const InsideGrid = t.x >= 0 && t.x <= 9 && t.y >= 0 && t.y <= 9;
        const AlreadyShot = !(prevShots.some(shot => shot.x === t.x && shot.y === t.y));
        
        return InsideGrid && AlreadyShot;
    });
};

