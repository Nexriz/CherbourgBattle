import React, { useEffect, useState, useRef } from "react";
import Header from "./components/header";
import Rule from "./components/Rule";
import Game from "./components/Game";
import Home from "./components/Home";
import About from "./components/About";
import Statistics from "./components/Statistic";
import History from "./components/History";
import "./CSS/App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  const ws = useRef(null);
  const [joueurs, setJoueurs] = useState([]);
  const [selectedCell, setSelectedCell] = useState({ x: 0, y: 0 });
  const [shots, setShots] = useState([]); // cases tirées
  

  // 1. Gestion de la connexion WebSocket
  useEffect(() => {
    // Connexion
    ws.current = new WebSocket(process.env.REACT_APP_WS_URL || 'ws://localhost:3001');

    ws.current.onopen = () => console.log("WebSocket connecté !");

    ws.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        // Le backend envoie : { x: 0, y: 0, fire: 0 }
        console.log("🔥 APP REÇOIT :", data);

        // A. On met à jour la position du curseur (Arduino tourne)
        setSelectedCell({ x: data.x, y: data.y });

        // B. Si l'utilisateur appuie sur le bouton (Fire = 1)
        if (data.fire === 1) {
          setShots((prev) => {
            // On évite d'ajouter deux fois le même tir au même endroit
            const existeDeja = prev.some(s => s.x === data.x && s.y === data.y);
            if (!existeDeja) {
              // On ajoute le tir. Le composant Game décidera si c'est "Touché" ou "Raté"
              return [...prev, { x: data.x, y: data.y }];
            }
            return prev;
          });
        }
      } catch (err) {
        console.error("Erreur de lecture WS:", err);
      }
    };

    ws.current.onclose = () => console.log("WebSocket déconnecté");

    // Nettoyage lors de la fermeture de l'app
    return () => {
      if (ws.current) ws.current.close();
    };
  }, []);

  // 2. Chargement des joueurs (API)
  useEffect(() => {
    fetch("http://localhost:3001/api/joueurs")
      .then((res) => res.json())
      .then((data) => setJoueurs(data))
      .catch(console.error);
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <div className="app-container">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* on passe les données au jeu */}
            <Route 
              path="/play" 
              element={
                <Game 
                  shots={shots}          // Liste des tirs
                  cell={selectedCell} // Position actuelle de l'Arduino
                />
              } 
            />
            
            <Route path="/regles" element={<Rule />} />
            <Route path="/propos" element={<About />} />
            <Route path="/history" element={<History />} />
            <Route path="/statistique" element={<Statistics />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
