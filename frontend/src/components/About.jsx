import '../CSS/About.css';

export default function About() {
    return (
        <div className="about-page">
            <div className="about-container">
                <div className="card-container">
                    <div className="profil-card">
                        <div className="profil-header">
                            <h2 className="profil-title">Profil :</h2>
                            <p className="profil-text">
                                Le but de ce projet est de créer un jeu de <strong>bataille navale</strong> utilisant une interface utilisateur graphique tout en intégrant du code Arduino pour la logique de déplacement et de tir. </p>
                            <p className="profil-text"><strong>CherbourgBattle</strong> est un projet pour l'université du Havre, réalisé dans le cadre du Master 2 IWOCS pour la matière "Docker IoT" en 2025. L'encadrant pour ce projet était :</p>
                            <ul className="profil-text">
                                <li>Thomas SERVUC</li>
                            </ul> 
                            
                        </div>
                    </div>
                    <div className="team-card">
                        <div className="team-header">
                            <h2 className="team-title">Équipe :</h2>
                            <ul className="team-text">
                                <li>Corentin DERRIEN</li>
                                <li>Idriss OUBA HASSANE</li>
                            </ul>
                        </div>
                    </div>
                    <div className="tech-card">
                        <div className="tech-header">
                            <h2 className="tech-title">Technologies :</h2>
                            <p className="tech-text">Nous avons utilisés les technologies suivantes :</p>
                            <ul className='tech-text'>
                                <li>React</li>
                                <li>Node.js</li>
                                <li>MariaDB</li>
                                <li>WebSocket</li>
                                <li>Arduino</li>
                                <li>Docker</li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-card">
                        <p>Projet Open Source, vous trouverez le code ici :</p>
                        <a href="https://www-apps.univ-lehavre.fr/forge/dc242374/cherbourgbattle" className="gitlab-link">GitLab Repo</a>
                    </div>
                </div>
            </div>
        </div>
    );
}