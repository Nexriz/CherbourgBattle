
import Grid from "./Grid";

export default function Game({ ws, joueurs }) {
    return(
        <div className="game-page">
            <Grid ws={ws} className="grid" />
            <ul className="player-list">
                {joueurs.map((j) => (
                    <li key={j.id}>{j.pseudo}</li>
                ))}
            </ul>
            <button title="PLAY" className="play-button">PLAY</button>
            <select className="player-select">
                <option>Joueur</option>
                <option>IA</option>
            </select>

            <select className="ia-level">
                <option>Facile</option>
                <option>Moyen</option>
                <option>Difficile</option>
            </select>
        </div>
    );
};