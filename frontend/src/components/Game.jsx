import { useEffect, useState, useMemo, useRef } from "react";
import Grid from "./Grid";
import "../CSS/Game.css"; 
import { generateBoard } from "../utils/boat";
import { aiMove } from "../utils/ai";

export default function Game({ shots = [], cell = { x: 0, y: 0 } }) {
    
    const [difficulty, setDifficulty] = useState("Normal");
    const [difficulty2, setDifficulty2] = useState("Normal");
    const [isPlaying, setIsPlaying] = useState(false);
    const [mode, setMode] = useState("Joueur");
    const [timer, setTimer] = useState("00:00");
    const [turn, setTurn] = useState("P1");

    const [victory, setVictory] = useState(false);
    const [defeat, setDefeat] = useState(false);

    // Initialisation des plateaux
    const [board, setBoard] = useState(generateBoard());
    const [ennemyBoard, setEnnemyBoard] = useState(generateBoard());

    // États pour l'IA et la simulation
    const [simulateMyShot, setSimulateMyShot] = useState([]);
    const [IAShots, setIAShots] = useState([]);
    const [isShotFired, setIsShotFired] = useState(0);

    const saveGame = async (result) => {

        // On convertit le timer "MM:SS" en secondes
        const [m, s] = timer.split(":").map(Number);
        const totalSeconds = m * 60 + s;

        const payload = {
            joueur_id: userId,     
            resultat: result, 
            coups: currentPlayerShots.length,
            isShot: isShotFired,
            temps: totalSeconds
        };

        console.log("ENVOI SAVE GAME:", payload);

        try {
            const res = await fetch("http://localhost:3001/api/parties", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const data = await res.json();
            console.log("SAUVEGARDE OK:", data);
        } catch (err) {
            console.error("ERREUR SAUVEGARDE:", err);
        }
    };


    const prevShotsLength = useRef(0);
    const [ArduinoShot, setArduinoShot] = useState([]);

    const [nbShotIA, setNbShotIA] = useState(0);
    const [nbShotJoueur, setNbShotJoueur] = useState(0);


    // Choix des tirs à afficher (Arduino ou IA)
    const currentPlayerShots = mode === "Joueur" ? ArduinoShot : simulateMyShot;

    // 2. Calcul des points de vie (Total cases bateaux)
    const totalCaseShipAllies = useMemo(() => {
        return board.flat().filter(c => c !== null).length;
    }, [board]);

    const totalCaseShipEnnemy = useMemo(() => {
        return ennemyBoard.flat().filter(c => c !== null).length;
    }, [ennemyBoard]);

    // 3. Vérification Victoire / Défaite
    useEffect(() => {
        if (isPlaying) {
            const myHits = currentPlayerShots.filter(shot => shot.resultat === "touche").length;
            const IAHits = IAShots.filter(shot => shot.resultat === "touche").length;

            if (myHits >= totalCaseShipEnnemy) {
                setVictory(true);
                setIsPlaying(false);
                saveGame("VICTOIRE");
                console.log("Victoire !");
            }

            if (IAHits >= totalCaseShipAllies) {
                setDefeat(true);
                setIsPlaying(false);
                saveGame("DEFAITE");
                console.log("Défaite !");
            }
        }
    }, [isPlaying, totalCaseShipAllies, totalCaseShipEnnemy, currentPlayerShots, IAShots, isShotFired]);

    // Tour du Joueur (Simulation ou tour réel)
    useEffect(() => {
        if(!isPlaying || victory || defeat) return;

        if(mode === "Joueur") {
                if (shots.length > prevShotsLength.current) {
                    const newShot = shots[shots.length - 1];
                    
                    prevShotsLength.current = shots.length; 

                    if (turn === "P1" && nbShotJoueur === nbShotIA) {
                        
                        let result = ennemyBoard[newShot.y][newShot.x] !== null ? "touche" : "rate";

                        setArduinoShot(prev => [...prev, { 
                            x: newShot.x, 
                            y: newShot.y, 
                            resultat: result 
                        }]);
                        setTurn("P2");
                        setNbShotJoueur(prev => prev+1);
                    };
            };
        };

        if(mode === "IA" && turn === "P1"){
            const timer = setTimeout(() => {
                setSimulateMyShot(prev => {
                    const move = aiMove(prev, ennemyBoard, difficulty2);
                    
                    if (!move){
                        setTurn("P2");
                        return prev;
                    }; 
                            
                    const isHit = ennemyBoard[move.y][move.x] !== null;
                    return [...prev, { x: move.x, y: move.y, resultat: isHit ? "touche" : "rate" }];
                });
                setTurn("P2");
            }, 2000);
            return () => clearTimeout(timer);
        };
    }, [ennemyBoard, difficulty2, mode, isPlaying, victory, defeat, turn, shots]);

    // Tour de l'IA
    useEffect(() => {
        if(!isPlaying || victory || defeat){
            return;
        };
        if(turn === "P2"){
            const timer = setTimeout(() => {
                setIAShots(prev => {
                const move = aiMove(prev, board, difficulty);

                if (!move){
                    setTurn("P1");
                    return prev;
                }; 
                    
                const isHit = board[move.y][move.x] !== null;
                return [...prev, { x: move.x, y: move.y, resultat: isHit ? "touche" : "rate" }];
            });
            setTurn("P1");
            setNbShotIA(prev => prev+1);
            }, 2000);
            return () => clearTimeout(timer);
        };
    }, [isPlaying, turn, difficulty, board, victory, defeat]);

    // Chronomètre
    useEffect(() => {
        if (isPlaying) {
            let seconds = 0;
            let minute = 0;
            const interval = setInterval(() => {
                seconds++;
                if (seconds === 60) {
                    minute++;
                    seconds = 0;
                }
                const formattedTime = `${minute.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                setTimer(formattedTime);
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [isPlaying]);

    const handlePlay = () => {
        if (!isPlaying) {
            setIsPlaying(true);
            setSimulateMyShot([]);
            setIAShots([]);
            setVictory(false);
            setDefeat(false);
            setBoard(generateBoard());
            prevShotsLength.current = shots.length;
            setTurn("P1");
            setEnnemyBoard(generateBoard());
            setArduinoShot([]);
            setNbShotIA(0);
            setNbShotJoueur(0);
        } else {
            const confirmEnd = window.confirm("Voulez-vous vraiment arrêter la partie ?");
            if (!confirmEnd) return;
            setIsPlaying(false);
            setTimer("00:00");

            setArduinoShot([]);
            setIAShots([]);
            setNbShotIA(0);
            setNbShotJoueur(0);
        };
    };

    let lastIAshots = 0;
    if(simulateMyShot.length > 0){
        lastIAshots = simulateMyShot.at(-1);
    };

    return(
        <div className="game-page">
            <div className="game-zone">
                 <div className="chrono-affichage">
                    <span className="chrono-label">Temps :</span>
                    <span className="chrono-time"> {timer}</span>
                </div>
                
                <div className={`turn-banner ${turn === "PLAYER" ? "turn-green" : "turn-red"}`}>
                    {isPlaying && !victory && !defeat ? (
                        turn === "P1" ? "À VOTRE TOUR" : "TOUR DE L'ADVERSAIRE"
                    ) : "EN ATTENTE DU LANCEMENT DE LA PARTIE"}
                </div>

                {victory && (
                    <div className="victory-message">
                        <h2>Félicitations ! Vous avez gagné ! 🎉</h2>
                    </div>
                )}
                {defeat && (
                    <div className="defeat-message">
                        <h2>Dommage ! Vous avez perdu ! 😞</h2>
                    </div>
                )}

                {(isPlaying || victory || defeat) && (
                    <div className="grid-container">
                        <div className="allies-grid">
                            <div className="allies-header">Grille Alliée</div>
                            <Grid  
                                shots={IAShots} 
                                selectedCell={{x : -1 , y : -1}} 
                                shownShips={true} 
                                board={board} 
                                className="allies-grid" 
                            />
                        </div>

                        <div className="ennemy-grid">
                            <div className="ennemy-header">Grille Adverse</div>
                            <Grid 
                                shots={currentPlayerShots} 
                                selectedCell={mode === "Joueur" ? cell : { x: -1, y: -1 }} 
                                shownShips={victory || defeat} 
                                board={ennemyBoard} 
                                className="ennemy-grid"
                            />
                        </div>
                    </div>
                )}
            </div>

            <div className="control-zone">
                <div className="control-header">Options :</div>
                <div className="control-game">
                    <select className="player-select" value={mode} onChange={e=> setMode(e.target.value)} disabled={isPlaying}>
                        <option value="Joueur">Joueur VS IA</option>
                        <option value="IA">IA VS IA</option>
                    </select>
                </div>
                
                    <div className="control-difficulty">
                        <select className="ia-level" disabled={isPlaying} value={difficulty} onChange={e=> setDifficulty(e.target.value)}>
                            <option>Facile</option>
                            <option>Normal</option>
                            <option>Difficile</option>
                            <option>Impossible</option>
                        </select>
                    </div>

                {mode === "IA" && (
                    <div className="control-difficulty">
                        <h3>VS</h3>
                        <select className="ia-level" disabled={isPlaying} value={difficulty2} onChange={e=> setDifficulty2(e.target.value)}>
                            <option>Facile</option>
                            <option>Normal</option>
                            <option>Difficile</option>
                            <option>Impossible</option>
                        </select>
                    </div>
                )}

                <div className="divider"></div>
                <button title="PLAY" className="play-button" onClick={handlePlay}>{isPlaying ? "STOP" : "PLAY"}</button>
                {isPlaying && (
                    <div className="log-coord">
                        <p>COORDONNÉE ACTUELLE : X={mode ==="IA" ? lastIAshots.x : cell.x}, Y={mode === "IA" ? lastIAshots.y : cell.y}</p>
                        <p>TOUR : {turn === "P1" ? "JOUEUR" : "IA"}</p>
                    </div>
                )};
            </div>
        </div>
    );
};