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
    
    ShipsDamaged.forEach(element => {
        getBoatNeighbors(element.x, element.y, prevShots, potentialTarget); // Récupération des voisins des bateaux touchés
    });

    //Vérification si on a des cases à tirer en priorité
    if(potentialTarget.length > 0){
        return potentialTarget[Math.floor(Math.random() * potentialTarget.length)]; // On tire sur une case aléatoire dans la liste des priorités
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