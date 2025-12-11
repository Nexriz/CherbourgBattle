const ShipsSize = [2, 3, 3, 4, 5]; // Taille des bateaux

export function aiMove(prevShots, targetBoard, difficulty) {
    const shootableCell = [];
    //Permet de récupérer les cases non tirer
    for(let y = 0; y<10; y++){
        for(let x = 0; x<10; x++){
            const shotsCell = prevShots.some(s => s.x === x && s.y === y);
            if(!shotsCell){
                shootableCell.push({x: x, y: y});
            }; 
        };
    };

    //Vérifie qu'il reste encore des cases libres
    if(shootableCell.length === 0){ 
        return null;
    };

    if(difficulty === "Impossible"){
        //Permet de garder seulement les bateaux vivants
        const activeHits = prevShots.filter(s => 
            s.resultat === "touche" && 
            !isShipSunk(s.x, s.y, targetBoard, prevShots)
        );

        //Focus des bateaux touchés et encore vivants
        if (activeHits.length > 0) {
            
            //On fait fonctionner l'alignement des targets
            if (activeHits.length >= 2) {
                const aligned = AlignedTargets(activeHits, prevShots);
                //Si on a au moins un alignement on touche sur un des 2 cotés
                if(aligned.length > 0){
                     return aligned[Math.floor(Math.random() * aligned.length)];
                };
            }

            // Vérification des voisins des bateaux "touchés"
            let ShipToTarget = [];
            activeHits.forEach(element => {
                getBoatNeighbors(element.x, element.y, prevShots, ShipToTarget); 
            });
            
            // On tape sur un des voisins
            if (ShipToTarget.length > 0) {
                return ShipToTarget[Math.floor(Math.random() * ShipToTarget.length)];
            }
        }

        //Passage à l'algo Berry si aucun bateau "touchés"
        const berry = getProbaBerry(shootableCell, prevShots);
        return berry;
    };

    //Tire aléatoire (Niveau facile )
    if(difficulty === "Facile"){
        return shootableCell[Math.floor(Math.random() * shootableCell.length)];
    };

    //Récupération des bateaux "touchés" et encore vivant
    let potentialTarget = []; 
    const ShipsDamaged = prevShots.filter(shot => 
        shot.resultat === "touche" && 
        !isShipSunk(shot.x, shot.y, targetBoard, prevShots)
    );
    
    //On fait fonctionner l'alignement des targets seulement si l'utilisateur à choisi le niveau Difficile pour l'IA et qu'on a au moins 2 "touchés"
    if(difficulty === "Difficile" && ShipsDamaged.length >= 2){
        const aligned = AlignedTargets(ShipsDamaged, prevShots);
        if(aligned.length > 0){
            return aligned[Math.floor(Math.random() * aligned.length)];
        }
    }

    //Cherche les voisins pour chaque bateau "touchés" et encore vivant
    ShipsDamaged.forEach(element => {
        getBoatNeighbors(element.x, element.y, prevShots, potentialTarget); 
    });

    //Si il reste encore des voisins on tire dans la liste
    if(potentialTarget.length > 0){
        return potentialTarget[Math.floor(Math.random() * potentialTarget.length)];
    }

    //Tire en dammier (enlève la moitié des cases à tester) seulement pour le niveau Difficile (et Impossible plus tard dans le code)
     if(difficulty === "Difficile"){
        const damier = shootableCell.filter(cell => (cell.x + cell.y) % 2 === 0);
        if(damier.length > 0){
            return damier[Math.floor(Math.random() * damier.length)];
        };
    };

    //Tire aléatoire si rien de ce qui est au dessus n'est valide 
    return shootableCell[Math.floor(Math.random() * shootableCell.length)];
};


function isShipSunk(x, y, board, prevShots) {
    //Vérifie qu'on a bien une grille
    if (!board){
        return false;
    };
    //Vérifie qu'on a un bateau sur la case
    const cellData = board[y][x];
    if (!cellData){
         return false;
    }; 

    const shipId = cellData.id;

    //Trouve toutes les cases du bateau sur la grille
    let shipCells = [];
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            if (board[i][j] && board[i][j].id === shipId) {
                shipCells.push({x: j, y: i});
            }
        }
    }

    //Vérifie si elles ont toutes été touchés
    const allHit = shipCells.every(cell => 
        prevShots.some(s => s.x === cell.x && s.y === cell.y)
    );

    return allHit; // Renvoie True si le bateau est coulé
}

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

function getProbaBerry(shootableCell, prevShots){
    //Créer une grille de 10 x 10 vide
    let probaMap = Array.from({ length: 10 }, () => Array(10).fill(0));

    ShipsSize.forEach(ships => {
        for(let y = 0; y<10; y++){
            for(let x= 0; x<10; x++){
                //Vérification si le bateau est placable
                if(PlaceShip(x, y, ships, true, prevShots)){
                    for(let i =0; i<ships;i++){
                        // On augmente la proba sur les cases horizontales car le bateau est placable
                        probaMap[y][x+i] += 1;
                    };
                };

                if(PlaceShip(x, y, ships, false, prevShots)){
                    for(let i =0; i<ships;i++){
                        //On augmente la proba sur les cases verticales car le bateau est placable
                        probaMap[y + i][x] += 1;
                    };
                }
            };
        };
    });

    const List_touche = prevShots.filter(shot => shot.resultat === "touche");
    //Ajoute une plus grande probabilité pour les voisins des bateaux "touchés"
    List_touche.forEach(touche => {
        const neighbors = [
            {x : touche.x, y : touche.y - 1}, //Haut
            {x : touche.x, y : touche.y + 1}, //Bas
            {x : touche.x + 1, y : touche.y}, //Droite
            {x : touche.x - 1, y : touche.y} //Gauche
        ]  

        neighbors.forEach(n => {
            const InsideGrid = n.x >= 0 && n.x <= 9 && n.y >=0 && n.y <= 9; // On vérifie si le voisin est dans la grille
            if(InsideGrid){
                const AlreadyShot = prevShots.some(shot => shot.x === n.x && shot.y === n.y); // On vérifie si le voisin a déja été touché

                if(!AlreadyShot){
                    probaMap[n.y][n.x] += 15; //Ajoute la probabilité à la case
                };
            };
        });
    });


    let bestCase = null; // Meilleur case
    let maxScore = -1;
    //Récupère la case avec la meilleur probabilité
    shootableCell.forEach(cell => {
        let score = probaMap[cell.y][cell.x];

        //Ajoute un petit score pour avoir une meilleur chance de tirer en dammier
        if ((cell.x + cell.y) % 2 === 0) {
            score += 2; 
        };

        //Remplace la meilleur case et le meilleur score
        if(score > maxScore){
            maxScore = score;
            bestCase = cell;
        };
    });

    return bestCase;
};

function PlaceShip(x, y, ships, isHorizontal, prevShots){
    //Calcul possible des emplacements possibles du bateau
    for(let i = 0; i<ships;i++){
        const shipX = isHorizontal ? x + i : x;
        const shipY = isHorizontal ? y : y + i;

        //Vérification si c'est dans la grille
        if(shipX >= 0 && shipX <= 9 && shipY >= 0 && shipY <= 9){            
            const AlreadyShot = prevShots.find(shot => shot.x === shipX && shot.y === shipY);

            if(AlreadyShot && AlreadyShot.resultat === "rate"){
                return false; //Inutile de place si un tir est raté sur l'emplacement potentiel du bateau 
            };

        } else {
            return false; // Placement en dehors de la grille
        }
    };
    return true; //Le placement du bateau est possible
};

