import React from 'react';
import '../CSS/Statistic.css';

export default function Statistic() {

    const stats = {
        victory: 500,
        defeat: 20,
        avgTime: "05:54",
        hits: 895,
        totalShots: 1275,
        fastestWin: "00:55",
        longestGame: "10:31"
    };

    const gamePlayed = stats.victory + stats.defeat;
    const winRate = Math.round((stats.victory / gamePlayed) * 100);
    const accuracy = Math.round((stats.hits / stats.totalShots) * 100);

    const elo = Math.min(9999, 1000 + (stats.victory - stats.defeat) * 15);

    const ranks = [
        { name: "MOUSSE", minElo: 0, maxElo: 200, icon: "🪖" },
        { name: "MATELOT", minElo: 201, maxElo: 400, icon: "⚓" },
        { name: "QUARTIER-MAÎTRE", minElo: 401, maxElo: 600, icon: "🛟" },
        { name: "LIEUTENANT", minElo: 601, maxElo: 999, icon: "🚢" },
        { name: "CAPITAINE", minElo: 1000, maxElo: 1199, icon: "🦅" },
        { name: "CONTRE-AMIRAL", minElo: 1200, maxElo: 1499, icon: "🌊" },
        { name: "VICE-AMIRAL", minElo: 1500, maxElo: 2499, icon: "🌟" },
        { name: "AMIRAL", minElo: 2500, maxElo: 8999, icon: "👑" },
        { name: "AMIRAL DE FRANCE", minElo: 9000, maxElo: 9999, icon: "🇫🇷" },
    ];

    const currentRank = ranks.find(rank => elo >= rank.minElo && elo <= rank.maxElo);
    
    const nextRank = ranks.find(rank => rank.minElo >= elo);
    const range = currentRank.maxElo - currentRank.minElo;
    const progress = elo - currentRank.minElo;
    const progressPercent = Math.min(100, Math.max(0, Math.round((progress / range) * 100)));
    let nextRankName = "RANG MAX";
    let nextRankElo = "";

    if(nextRank){
        nextRankName = nextRank.name;
        nextRankElo = nextRank.minElo;
    }
    
    return (
        <div className="statistic-page">
            <div className="stats-container">
                <h1 className="stats-title">STATISTIQUE</h1>

                <div className="elo-section">
                    <div className="rank-container">
                        <div className="rank-icon">{currentRank.icon}</div>
                        <div className="rank-info">
                            <span className="rank-label">GRADE ACTUEL</span>
                            <span className="rank-name">{currentRank.name}</span>
                            <span className="rank-elo">{elo} <small>ELO</small></span>
                        </div>
                    </div>

                    <div className="elo-nextrank-container">
                        <div className="nextrank-label">
                            <span>{nextRank ? "PROGRESSION" : "RANG MAX"}</span>
                            <span>PROCHAIN : {nextRankName}</span>
                        </div>
                        
                        <div className="elo-bar">
                            <div className="elo-progress" style={{ width: `${progressPercent}%` }}></div>
                        </div>
                        
                        <div className="elo-point">
                            <span>{currentRank.minElo} pts</span>
                            <span>OBJECTIF : {nextRank ? `${nextRankElo}pts` : "MAX"}</span>
                        </div>
                    </div>
                </div>

                <div className="stats-grid">
                    
                    <div className="stat-card victory-section">
                        <h2 className="card-label">TAUX DE VICTOIRE :</h2>
                        <div className="donut-chart" style={{ 
                            background: `conic-gradient(#00ff41 0% ${winRate}%, #003300 ${winRate}% 100%)` 
                        }}>
                            <div className="inner-donut">
                                <span className="value">{winRate}%</span>
                            </div>
                        </div>
                        <div className="stats-details">
                            <span className="win">{stats.victory} V</span>
                            <span className="separator">/</span>
                            <span className="lose">{stats.defeat} D</span>
                        </div>
                    </div>

                    <div className="stat-card accuracy-section">
                        <h2 className="card-label">PRÉCISION :</h2>
                        <div className="accuracy-rate">
                            <span className="value">{accuracy}%</span>
                        </div>
                        <div className="progress-bar-container">
                            <div className="progress-bar-fill" style={{width: `${accuracy}%`}}></div>
                        </div>
                        <div className="stats-details">
                            <span>{stats.hits} IMPACTS</span>
                            <span>/</span>
                            <span>{stats.totalShots} TIRS</span>
                        </div>
                    </div>

                    <div className="stat-card time-section">
                        <h2 className="card-label">TEMPS :</h2>
                        <div className="avg-time">
                            <span className="label">MOYENNE</span>
                            <span className="value">{stats.avgTime}</span>
                        </div>
                        <div className="divider-stats"></div>
                        <div className="time-details">
                            <p>PARTIE LA PLUS RAPIDE : <span className="highlight">{stats.fastestWin}</span></p>
                            <p>PARTIE LA PLUS LONGUE : <span className="highlight">{stats.longestGame}</span></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}