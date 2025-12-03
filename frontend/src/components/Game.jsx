
import { useEffect, useState } from "react";
import Grid from "./Grid";
import "../CSS/Game.css";

export default function Game({ shots, cell}) {
    const [difficulty, setDifficulty ] = useState("Normal");
    const [isPlaying, setIsPlaying ] = useState(false);
    const [mode, setMode ] = useState("Joueur");
    const [timer, setTimer] = useState("00:00");
    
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
            console.log("Lancement de la partie")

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
                {isPlaying && (
                    <div className="grid-container">
                        <div className="allies-grid">
                            <div className="allies-header">Grille Alliée
                            </div>
                            <Grid  shots={[]} selectedCell={{x : -1 , y : -1}} shownShips={true} className="allies-grid" />
                        </div>
                        <div className="ennemy-grid">
                            <div className="ennemy-header">Grille Adverse
                            </div>
                                <Grid shots = {shots} selectedCell={cell} shownShips={false} className="ennemy-grid"/>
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