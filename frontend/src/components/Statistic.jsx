export default function Statistic() {

    const stats = {
        gamePlayed : 158,
        victory : 75,
        defeat : 83,
        avgTime : "1:54",
        hits : 895,
        totalShots : 1275
    }

    const WinRate = Math.round(stats.victory/stats.gamePlayed)*100;
    const Accurate = Math.round(stats.hits/stats.totalShots)*100;


    return (
        <div className="statistic-page">
            <div className="stats-container">
                <h1 className="stats-profil">Statistiques :</h1>
            </div>
        </div>
    );
}