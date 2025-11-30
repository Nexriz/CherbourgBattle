import { Link } from "react-router-dom";
import '../CSS/home.css'

export default function Home(){
    return (
        <div className="home-container">
            <div className="card">
                <h1 className="title">CHERBOURG BATTLE</h1>
                <div className="divider"></div>
                <p className="slogan"><span className="blink"></span>Localisez. Visez. Coulez.</p>
                
                <Link to="/play" className="button-play">LANCER LA LOCALISATION</Link>
            </div>
        </div>
    );
};