import { useState } from "react";
import '../CSS/Login.css'

export default function Login({ sendUser}) {
    const [username, setUsername] = useState(null);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const name = username.trim();

        if(name.length < 4){
            setError("NOM D'UTILISATEUR TROP COURT(MIN 3 CARACTÈRES)");
            return;
        };
        sendUser(name);

    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-header">
                    <h1>Page d'authentification</h1>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="login-group">
                        <p className="label-auth">IDENTIFIANT/NOM UTILISATEUR</p>
                        <input className="input-auth" type="text" value={username} onChange={(e) => setUsername(e.target.value)} maxLength={16}></input>
                    </div>
                     {error && (
                        <div className="error-message">
                            <span>{error}</span>
                        </div>
                    )}
                    <button className="button-submit" type="submit">CONNEXION</button>

                   
                </form>
            </div>
           
        </div>
    );
}