import { useState } from "react";
import '../CSS/History.css'

export default function History(){

    const [history, setHistory] = useState([
        { id: 5, date: "03/12/2025 - 14:30", duration: "04:12", shots: 34, accuracy: "85%", result: "VICTOIRE" },
        { id: 4, date: "03/12/2025 - 10:15", duration: "06:45", shots: 52, accuracy: "62%", result: "DÉFAITE" },
        { id: 3, date: "02/12/2025 - 18:20", duration: "03:10", shots: 28, accuracy: "92%", result: "VICTOIRE" },
        { id: 2, date: "02/12/2025 - 16:00", duration: "05:00", shots: 44, accuracy: "51%", result: "DÉFAITE" },
        { id: 1, date: "01/12/2025 - 09:30", duration: "02:55", shots: 25, accuracy: "96%", result: "VICTOIRE" }, 
    ]);

    const handleResult = (partie => {
        if(partie.result === "VICTOIRE"){
            return "partie-victory";
        } else {
            return "partie-defeat";
        }
    });

    const handleClear = () => {
        const confirm = window.confirm("Voulez vous vraiment supprimer l'historique ?")
        if(confirm){
            setHistory([]);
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
                    <span>ACCURACY</span>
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
                                    <span className="partie-accuracy">{partie.accuracy}</span>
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