
import Grid from "./Grid";

export default function Game({ ws, joueurs }) {
    return(
        <div className="game-page">
            <Grid ws={ws} />
            <ul>
                {joueurs.map((j) => (
                    <li key={j.id}>{j.pseudo}</li>
                ))}
            </ul>
        </div>
    );
};