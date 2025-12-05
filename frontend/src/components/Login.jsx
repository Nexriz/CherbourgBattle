import { useState } from "react";
import '../CSS/Login.css'

export default function Login() {
    const [username, setUsername] = useState(null);
    const [error, setError] = useState("");

    const handleSubbmit = async (e) => {
        e.preventDefault();

        const name = username.trim();

        if(name < 4){
            setError("NOM D'UTILISATEUR TROP COURT(MIN 3 CARACTÈRES)");
            return;
        }

        

    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-header">
                    <h1>Page d'authentification</h1>
                </div>

                <form onSubmit={handleSubbmit}>
                    <div className="login-group">
                        <p className="label-auth">IDENTIFIANT/NOM UTILISATEUR</p>
                        <input className="input-auth" type="text" value={username} onChange={(e) => setUsername(e.target.value)} maxLength={16}></input>
                    </div>
                    <button className="button-submit" type="submit">CONNEXION</button>
                </form>
            </div>
            {error && (
                <div className="error-message">
                    <span>{error}</span>
                </div>
            )}
        </div>
    );
}