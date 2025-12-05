
import { useEffect, useState, useMemo } from "react";
import Grid from "./Grid";
import "../CSS/Game.css";
import { generateBoard } from "../utils";

export default function Game({ shots, cell}) {
    const [difficulty, setDifficulty ] = useState("Normal");
    const [isPlaying, setIsPlaying ] = useState(false);
    const [mode, setMode ] = useState("Joueur");
    const [timer, setTimer] = useState("00:00");

    const [victory, setVictory] = useState(false);
    const [defeat, setDefeat] = useState(false);

    const [board, setBoard] =useState(generateBoard());
    const [ennemyBoard, setEnnemyBoard ] = useState(generateBoard());

    const [simulateMyShot, setSimulateMyShot ] = useState([]);
    const [IAShots, setIAShots ] = useState([]);

    

    let totalCaseShipAllies=0;
    totalCaseShipAllies = useMemo(() => {
        let total = 0;
        board.forEach(row => {
            row.forEach(cell => {
                if(cell !==null ){
                    total += 1;
                }
            })
        })
        return total;
    }, [board]);

    let totalCaseShipEnnemy=0;
    totalCaseShipEnnemy = useMemo(() => {
        let total = 0;
        ennemyBoard.forEach(row => {
            row.forEach(cell => {
                if(cell !==null ){
                    total += 1;
                }
            })
        })
        return total;
    }, [ennemyBoard]);

    //Vérification de victoire ou défaite
    useEffect(() => {
        if(isPlaying){
            const myHits = simulateMyShot.filter(shot => shot.resultat === "touche").length;
            const IAHits = IAShots.filter(shot => shot.resultat === "touche").length;

            if(myHits >= totalCaseShipEnnemy){
                setVictory(true);
                setIsPlaying(false);
                console.log("Vous avez gagné !");
            }

            if(IAHits >= totalCaseShipAllies){
                setDefeat(true);
                setIsPlaying(false);
                console.log("Vous avez perdu !");
            }

        }
    }, [isPlaying, totalCaseShipAllies, totalCaseShipEnnemy, simulateMyShot, IAShots]);

    //Simulation de tir automatique
    useEffect(() => {
        let interval = null;
        if(isPlaying && mode === "IA" && !victory && !defeat){
            interval = setInterval(() => {
                const x = Math.floor(Math.random() * 10);
                const y = Math.floor(Math.random() * 10);
                setSimulateMyShot(prev => {
                    if (prev.find(s => s.x === x && s.y === y)) return prev;
                    const isHit = ennemyBoard[y][x] !== null;
                    return [...prev, { x: x, y: y, resultat: isHit ? "touche" : "rate" }];
                });

                const IAx = Math.floor(Math.random() * 10);
                const IAy = Math.floor(Math.random() * 10);
                setIAShots(prev => {
                    if (prev.find(s => s.x === IAx && s.y === IAy)) return prev;
                    const isHit = board[IAy][IAx] !== null;
                    return [...prev, { x: IAx, y: IAy, resultat: isHit ? "touche" : "rate" }];
                });
            }, 300);
        }
        return () => clearInterval(interval);
    }, [isPlaying, mode, ennemyBoard, board, victory, defeat]);

    useEffect(() => {
        if(isPlaying){
            let seconds = 0;
            let minute = 0;
            const interval = setInterval(() => {
                seconds++;
                if(seconds === 60){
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
        if(!isPlaying){
            setIsPlaying(true);
            setSimulateMyShot([]);
            setIAShots([]);
            setVictory(false);
            setDefeat(false);
            setBoard(generateBoard());
            setEnnemyBoard(generateBoard());
            console.log("Lancement de la partie");

        } else {
            const confirmEnd = window.confirm("Voulez-vous vraiment arrêter la partie ?");
            if(!confirmEnd) return;
            console.log("Arrêt de la partie");
            setIsPlaying(false);
            setTimer("00:00");
        };
    }
    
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

                {(isPlaying || victory || defeat) && (
                    <div className="grid-container">
                        <div className="allies-grid">
                            <div className="allies-header">Grille Alliée
                            </div>
                            <Grid  shots={IAShots} selectedCell={{x : -1 , y : -1}} shownShips={true} board={board} className="allies-grid" />
                        </div>
                        <div className="ennemy-grid">
                            <div className="ennemy-header">Grille Adverse
                            </div>
                                <Grid shots = {simulateMyShot} selectedCell={cell} shownShips={victory} board={ennemyBoard} className="ennemy-grid"/>
                        </div>
                    </div>
                    )}
            </div>
            <div className="control-zone">
                <div className="control-header">Options :</div>
                <div className="control-game">
                    <select className="player-select" value={mode} onChange={e=> setMode(e.target.value)} disabled={isPlaying}>
                        <option>Joueur</option>
                        <option>IA</option>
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

                <div className="log-coord">
                    <p>COORDONNEE ACTUELLE : X={cell.x}, Y={cell.y}</p>
                </div>
            </div>
        </div>
    );
};