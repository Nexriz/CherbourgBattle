import { BrowserRouter as Router, Route, Link } from 'react-router-dom';
import React from 'react';
import "../CSS/header.css";
import logo from '../bateau-navale.png'

export default function Header() {
  return (
    <div className="header-container">
      <div className='marque'>
        <span className='logo'><img src={logo} alt="Logo" /></span>
        <span className='titre'>Cherbourg Battle</span>
      </div>

      <div className='nav-links'>
        <Link to="/">Accueil</Link>
        <Link to="/regles">Règles</Link>
        <Link to="/play">Jouer</Link>
        <Link to="/statistique">Statistique</Link>
        <Link to="/history">Historique</Link>
        <Link to="/propos">À propos</Link>
      </div>

    </div>
  );
}