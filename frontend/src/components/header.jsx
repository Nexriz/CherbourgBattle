import { NavLink } from 'react-router-dom';
import "../CSS/header.css";
import logo from '../../public/bateau-navale.png';

export default function Header({ onLogout}) {
  return (
    <header className="header-container">
      <div className='marque'>
        <span className='logo'><img src={logo} alt="Logo" /></span>
        <span className='titre'>Cherbourg Battle</span>
      </div>

      <nav className='nav-links'>
        <NavLink to="/" className={({ isActive}) => isActive ? "active" : ""}>Accueil</NavLink>
        <NavLink to="/regles" className={({ isActive}) => isActive ? "active" : ""}>Règles</NavLink>
        <NavLink to="/play" className={({ isActive}) => isActive ? "active" : ""}>Jouer</NavLink>
        <NavLink to="/statistique" className={({ isActive}) => isActive ? "active" : ""}>Statistique</NavLink>
        <NavLink to="/history" className={({ isActive}) => isActive ? "active" : ""}>Historique</NavLink>
        <NavLink to="/propos" className={({ isActive}) => isActive ? "active" : ""}>À propos</NavLink>
      </nav>
      <button className="logout-button" onClick={onLogout}><span className="icon-log-button">⏻</span>DÉCONNEXION</button>
    </header>
  );
}