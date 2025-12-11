import React from 'react';
import '../CSS/rules.css'; 

export default function Rule() {
    return (
        <div className="rules-page">
            <div className="rules-container">
                
                <div className="header-section">
                    <h1 className="main-title">RÈGLES</h1>
                </div>

                <div className="grid-layout">
                    
                    {/* MATÉRIEL (ARDUINO) */}
                    <section className="rule-card hardware-card">
                        <h2 className="section-title">
                            <span className="icon">⚙️</span> LOGIQUE MATÉRIELLE
                        </h2>
                        
                        <div className="rule-step">
                            <h3>01. INITIALISATION</h3>
                            <p>
                                <strong>Matériel requis :</strong> Carte Arduino, bouton poussoir, 2 encodeurs rotatifs, câblage.
                                <br/>
                                Connectez le système selon le schéma technique dans le README. Le module effectue un <span className="highlight">calibrage automatique</span> en (0,0) au démarrage.
                            </p>
                        </div>

                        <div className="rule-step">
                            <h3>02. NAVIGATION (X/Y)</h3>
                            <p>
                                La visée est contrôlée par les <strong>encodeurs rotatifs</strong>.
                                <br/>
                                • Encodeur 1 : Axe (X)
                                <br/>
                                • Encodeur 2 : Axe (Y)
                                <br/>
                                Le retour visuel est transmis en <strong>temps réel</strong> sur l'interface.
                            </p>
                        </div>

                        <div className="rule-step">
                            <h3>03. SÉQUENCE DE TIR</h3>
                            <p>
                                Lors de l'appuie sur le <strong>bouton poussoir</strong>, on transmet les coordonnées au serveur. La confirmation est immédiate.
                            </p>
                        </div>
                    </section>

                    {/* COLONNE 2 : RÈGLES DU JEU */}
                    <section className="rule-card gameplay-card">
                        <h2 className="section-title">
                            <span className="icon">⚓</span> RÈGLES DU JEU
                        </h2>
                        
                        <ul className="tactical-list">
                            <li>
                                <strong>OBJECTIF :</strong> Couler l'intégralité de la flotte adverse composée de navires de 2 à 5 cases.
                            </li>
                            <li>
                                <strong>GRILLE :</strong> Grille de 10x10.
                            </li>
                            <li>
                                <strong>TOUCHÉ 💥 :</strong> Lorsqu'un tir atteint une structure ennemie, une explosion est affichée sur l'interface.
                            </li>
                            <li>
                                <strong>COULÉ ☠️ :</strong> Lorsque toutes les cases d'un navire sont touchées, le navire est détruit.
                            </li>
                            <li>
                                <strong>VICTOIRE 🏆 :</strong> Annihilation totale de la flotte ennemie.
                            </li>
                        </ul>
                        
                        <div className="alert-box">
                            ⚠ STRATÉGIE REQUISE : Analysez les tirs manqués pour trouver la position des bateaux ennemies.
                        </div>
                    </section>
                </div>

            </div>
        </div>
    );
};