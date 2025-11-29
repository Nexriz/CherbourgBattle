import React from 'react';
import '../CSS/rules.css'; 

export default function Rule() {
    return (
        <div className="rules-page">
            <div className="rules-container">
                
                <div className="header-section">
                    <h1 className="main-title">PROTOCOLE D'ENGAGEMENT</h1>
                    <div className="subtitle">DOSSIER CLASSIFIÉ :: #ARD-2024-V1</div>
                </div>

                <div className="grid-layout">
                    
                    {/* COLONNE 1 : MATÉRIEL (ARDUINO) */}
                    <section className="rule-card hardware-card">
                        <h2 className="section-title">
                            <span className="icon">⚙️</span> LOGIQUE MATÉRIELLE
                        </h2>
                        
                        <div className="rule-step">
                            <h3>01. INITIALISATION</h3>
                            <p>
                                <strong>Matériel requis :</strong> Carte Arduino, bouton poussoir, 2 encodeurs rotatifs, câblage.
                                <br/>
                                Connectez le système selon le schéma technique. Le module effectue un <span className="highlight">calibrage automatique</span> en (0,0) au démarrage.
                            </p>
                        </div>

                        <div className="rule-step">
                            <h3>02. NAVIGATION (X/Y)</h3>
                            <p>
                                La visée est contrôlée par les <strong>encodeurs rotatifs</strong>.
                                <br/>
                                • Encodeur 1 : Axe Azimut (X)
                                <br/>
                                • Encodeur 2 : Axe Élévation (Y)
                                <br/>
                                Le retour visuel est transmis en <strong>temps réel</strong> sur le radar.
                            </p>
                        </div>

                        <div className="rule-step">
                            <h3>03. SÉQUENCE DE TIR</h3>
                            <p>
                                Une pression sur le <strong>bouton poussoir</strong> transmet les coordonnées au serveur de tir. La confirmation est immédiate.
                            </p>
                        </div>
                    </section>

                    {/* COLONNE 2 : RÈGLES DU JEU */}
                    <section className="rule-card gameplay-card">
                        <h2 className="section-title">
                            <span className="icon">⚓</span> RÈGLES D'ENGAGEMENT
                        </h2>
                        
                        <ul className="tactical-list">
                            <li>
                                <strong>OBJECTIF :</strong> Couler l'intégralité de la flotte adverse composée de navires de 1 à 5 cases.
                            </li>
                            <li>
                                <strong>GRILLE :</strong> Zone de combat de 10x10 secteurs.
                            </li>
                            <li>
                                <strong>TOUCHÉ 💥 :</strong> Lorsqu'un tir atteint une structure ennemie, une explosion est signalée sur le radar.
                            </li>
                            <li>
                                <strong>COULÉ ☠️ :</strong> Lorsque toutes les cases d'un navire sont touchées, l'unité est détruite.
                            </li>
                            <li>
                                <strong>VICTOIRE 🏆 :</strong> Annihilation totale de la flotte ennemie.
                            </li>
                        </ul>
                        
                        <div className="alert-box">
                            ⚠ STRATÉGIE REQUISE : Analysez les tirs manqués pour trianguler la position ennemie.
                        </div>
                    </section>
                </div>

            </div>
        </div>
    );
};