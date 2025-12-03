export default function Statistic() {

    const stats = {
        gamePlayed : 158,
        victory : 75,
        defeat : 83,
        avgTime : "1:54",
        hits : 895,
        totalShots : 1275,
        fastestWin : "00:55",
        longestGame : "10:31"
    }

    const WinRate = Math.round(stats.victory/stats.gamePlayed)*100;
    const Accurate = Math.round(stats.hits/stats.totalShots)*100;

    const elo = 1000 + (stats.victory - stats.defeat) * 15;

    const ranks = [
        {name : "MOUSSE", minElo : 0, maxElo : 200, icon : "🪖"},
        {name : "MATELLOT", minElo : 201, maxElo : 400, icon : "⚓"},
        {name : "QUARTIER-MAITRE", minElo : 401, maxElo : 600, icon : "🛟"},
        {name : "LIEUTENANT DE VAISSEAU", minElo : 601, maxElo : 999, icon : "🚢"},
        {name : "CAPITAINE DE VAISSEAU", minElo : 1000, maxElo : 1199, icon : "🦅"},
        {name : "CONTRE-AMIRAL", minElo : 1200, maxElo : 1499, icon : "🌊"},
        {name : "VICE-AMIRAL", minElo : 1500, maxElo : 1999, icon : "🌟"},
        {name : "AMIRAL", minElo : 2000, maxElo : 8999, icon : "👑"},
        {name : "AMIRAL DE FRANCE", minElo : 9000, maxElo : 9999, icon : "🇫🇷"},
    ]



    return (
        <div className="statistic-page">
            <div className="stats-container">
                <h1 className="stats-profil">Statistiques :</h1>

                <div className="elo-section">
                    
                </div>
            </div>
        </div>
    );
}