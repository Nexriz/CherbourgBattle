import { useState,useEffect } from "react";
import '../CSS/History.css'

export default function History({ userId }){

    const [history, setHistory] = useState([]);

    // Fonctions de formatage

    // Transforme 90 secondes en 1:30
    const formatDuration = (totalSeconds) => {
        if (!totalSeconds) return "00:00";
        const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
        const s = (totalSeconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    // Transforme la date SQL en date française lisible
    const formatDate = (dateString) => {
        if (!dateString) return "-";
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            day: '2-digit', month: '2-digit', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });
    };

    // 2. recupération de l'historique via API
    useEffect(() => {
        // Si pas d'ID bah on ne fait rien
        if (!userId) return;

        console.log("Chargement historique pour joueur ID:", userId);

        fetch(`http://localhost:3001/api/historique/${userId}`)
            .then(res => res.json())
            .then(data => {
                // On transforme les données de la BD pour qu'elles collent au format d'affichage
                const formattedData = data.map(partie => ({
                    id: partie.id,
                    date: formatDate(partie.date_partie),
                    duration: formatDuration(partie.temps_secondes),
                    shots: partie.coups_tires,
                    result: partie.resultat // victoire ou défaite
                }));
                setHistory(formattedData);
            })
            .catch(err => console.error("Erreur chargement historique:", err));
            
    }, [userId]); // On recharge si l'utilisateur change


    const handleResult = (partie => {
        if(partie.result === "VICTOIRE"){
            return "partie-victory";
        } else {
            return "partie-defeat";
        }
    });

    const handleClear = async () => {
        if (!userId) return;

        const confirm = window.confirm("Voulez-vous vraiment supprimer TOUT votre historique en base de données ? Cette action est dangereuse et irréversible !");
        
        if (confirm) {
            try {
                // Appel API vers la route DELETE du backend
                const res = await fetch(`http://localhost:3001/api/historique/${userId}`, {
                    method: "DELETE",
                });

                if (res.ok) {
                    // Si le serveur confirme, on vide l'affichage
                    setHistory([]);
                } else {
                    alert("Erreur lors de la suppression côté serveur.");
                }
            } catch (err) {
                console.error("Erreur réseau lors de la suppression:", err);
                alert("Impossible de contacter le serveur.");
            }
        }
    };

    return (
        <div className="hist-page">
            <div className="hist-container">
                <div className="hist-header">
                    <span>Historique des parties : </span>
                    <button className="clear-button" onClick={handleClear}>CLEAR</button>
                </div>

                <div className="table-header">
                    <span>ID</span>
                    <span>DATE</span>
                    <span>DURÉE</span>
                    <span>SHOTS</span>
                    <span>RESULT</span>
                </div>
                <div className="list-panel">
                    <div className="list-hist">
                        {history.length > 0 ? (
                            history.map(partie => (
                                <div key={partie.id} className="partie-row">
                                    <span className="partie-id">{partie.id}</span>
                                    <span className="partie-date">{partie.date}</span>
                                    <span className="partie-duree">{partie.duration}</span>
                                    <span className="partie-shots">{partie.shots}</span>
                                    <span className={handleResult(partie)}>{partie.result}</span>
                                </div>
                            ))
                        ) : (
                            <div className="empty-list">
                                Aucune partie jouée pour le moment
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}