import { useEffect, useState, useMemo } from "react";
import Grid from "./Grid";
import "../CSS/Game.css"; 
import { generateBoard } from "../utils";
export default function Game({ shots = [], cell = { x: 0, y: 0 } }) {
    
    const [difficulty, setDifficulty] = useState("Normal");
    const [isPlaying, setIsPlaying] = useState(false);
    const [mode, setMode] = useState("Joueur"); // Par défaut sur "Joueur" (Arduino)
    const [timer, setTimer] = useState("00:00");

    const [victory, setVictory] = useState(false);
    const [defeat, setDefeat] = useState(false);

    // Initialisation des plateaux
    const [board, setBoard] = useState(generateBoard());
    const [ennemyBoard, setEnnemyBoard] = useState(generateBoard());

    // États pour l'IA et la simulation
    const [simulateMyShot, setSimulateMyShot] = useState([]);
    const [IAShots, setIAShots] = useState([]);

    // ---------------------------------------------------------
    // 1. LOGIQUE ARDUINO : Convertir les tirs bruts en touche/raté
    // ---------------------------------------------------------
    const arduinoShotsWithResult = useMemo(() => {
        return shots.map(shot => {
            // Sécurité si l'Arduino envoie des coordonnées hors grille
            if (shot.x >= 10 || shot.y >= 10) return { ...shot, resultat: "rate" };
            
            // On vérifie sur le plateau ennemi si la case est occupée
            const isHit = ennemyBoard[shot.y][shot.x] !== null;
            return { 
                x: shot.x, 
                y: shot.y, 
                resultat: isHit ? "touche" : "rate" 
            };
        });
    }, [shots, ennemyBoard]);

    // Choix des tirs à afficher (Arduino ou IA)
    const currentPlayerShots = mode === "Joueur" ? arduinoShotsWithResult : simulateMyShot;

    // ---------------------------------------------------------
    // 2. Calcul des points de vie (Total cases bateaux)
    // ---------------------------------------------------------
    const totalCaseShipAllies = useMemo(() => {
        // On compte toutes les cases non nulles
        return board.flat().filter(c => c !== null).length;
    }, [board]);

    const totalCaseShipEnnemy = useMemo(() => {
        return ennemyBoard.flat().filter(c => c !== null).length;
    }, [ennemyBoard]);

    // ---------------------------------------------------------
    // 3. Vérification Victoire / Défaite
    // ---------------------------------------------------------
    useEffect(() => {
        if (isPlaying) {
            const myHits = currentPlayerShots.filter(shot => shot.resultat === "touche").length;
            const IAHits = IAShots.filter(shot => shot.resultat === "touche").length;

            if (myHits >= totalCaseShipEnnemy) {
                setVictory(true);
                setIsPlaying(false);
                console.log("Victoire !");
            }

            if (IAHits >= totalCaseShipAllies) {
                setDefeat(true);
                setIsPlaying(false);
                console.log("Défaite !");
            }
        }
    }, [isPlaying, totalCaseShipAllies, totalCaseShipEnnemy, currentPlayerShots, IAShots]);

    // ---------------------------------------------------------
    // 4. Logique de Jeu (IA)
    // ---------------------------------------------------------
    useEffect(() => {
        let interval = null;
        if (isPlaying && !victory && !defeat) {
            interval = setInterval(() => {
                
                // 1. L'IA tire sur NOTRE plateau
                const IAx = Math.floor(Math.random() * 10);
                const IAy = Math.floor(Math.random() * 10);
                setIAShots(prev => {
                    // Évite de tirer deux fois au même endroit
                    if (prev.find(s => s.x === IAx && s.y === IAy)) return prev;
                    
                    const isHit = board[IAy][IAx] !== null;
                    return [...prev, { x: IAx, y: IAy, resultat: isHit ? "touche" : "rate" }];
                });

                // 2. Si on est en mode "IA vs IA" (Spectateur), l'ordi tire aussi pour nous
                if (mode === "IA") {
                    const x = Math.floor(Math.random() * 10);
                    const y = Math.floor(Math.random() * 10);
                    setSimulateMyShot(prev => {
                        if (prev.find(s => s.x === x && s.y === y)) return prev;
                        const isHit = ennemyBoard[y][x] !== null;
                        return [...prev, { x: x, y: y, resultat: isHit ? "touche" : "rate" }];
                    });
                }

            }, difficulty === "Difficile" ? 500 : 1000);
        }
        return () => clearInterval(interval);
    }, [isPlaying, mode, difficulty, ennemyBoard, board, victory, defeat]);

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

    // Gestion Bouton Play
    const handlePlay = () => {
        if (!isPlaying) {
            setIsPlaying(true);
            // On reset tout pour une nouvelle partie
            setSimulateMyShot([]);
            setIAShots([]);
            setVictory(false);
            setDefeat(false);
            setBoard(generateBoard());
            setEnnemyBoard(generateBoard());
        } else {
            const confirmEnd = window.confirm("Voulez-vous vraiment arrêter la partie ?");
            if (!confirmEnd) return;
            setIsPlaying(false);
            setTimer("00:00");
        }
    };
    
    return(
        <div className="game-page">
            <div className="game-zone">
                 <div className="chrono-affichage">
                    <span className="chrono-label">Temps :</span>
                    <span className="chrono-time"> {timer}</span>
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
                        {/* GRILLE ALLIÉE (Celle que l'IA attaque) */}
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

                        {/* GRILLE ENNEMIE (Celle que j'attaque avec l'Arduino) */}
                        <div className="ennemy-grid">
                            <div className="ennemy-header">Grille Adverse</div>
                            <Grid 
                                shots={currentPlayerShots} 
                                // Si je suis joueur, j'utilise 'cell' (Arduino), sinon rien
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
                        <option value="Joueur">Joueur</option>
                        <option value="IA">IA (Démo)</option>
                    </select>
                </div>
                
                {mode === "IA" && (
                    <div className="control-difficulty">
                        <select className="ia-level" disabled={isPlaying} value={difficulty} onChange={e=> setDifficulty(e.target.value)}>
                            <option>Facile</option>
                            <option>Normal</option>
                            <option>Difficile</option>
                        </select>
                    </div>
                )}

                <div className="divider"></div>
                <button title="PLAY" className="play-button" onClick={handlePlay}>{isPlaying ? "STOP" : "PLAY"}</button>

                {/* Affichage des coordonnées Arduino */}
                {mode === "Joueur" && (
                    <div className="log-coord">
                        <p>COORDONNÉE ACTUELLE : X={cell.x}, Y={cell.y}</p>
                    </div>
                )}
            </div>
        </div>
    );
};