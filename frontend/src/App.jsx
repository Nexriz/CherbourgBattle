import React, { useEffect, useState, useRef } from "react";
import Header from "./components/header.jsx";
import Rule from "./components/Rule.jsx";
import Game from "./components/Game.jsx";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Statistics from "./components/Statistic.jsx";
import History from "./components/History.jsx";
import Login from "./components/Login.jsx";
import "./CSS/App.css";
import {  BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

function App() {
  const ws = useRef(null);
  const [joueurs, setJoueurs] = useState([]);
  const [selectedCell, setSelectedCell] = useState({ x: 0, y: 0 });
  const [shots, setShots] = useState([]); // cases tirées
  const [user, setUser] = useState(null); // utilisateur courant
  

  // 1. Gestion de la connexion WebSocket
  useEffect(() => {
    // Connexion
    const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:3001';
    ws.current = new WebSocket(wsUrl);
    ws.current.onopen = () => console.log("WebSocket connecté !");

    ws.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        // Le backend envoie : { x: 0, y: 0, fire: 0 }
        //console.log(" APP REÇOIT :", data);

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

  const handleLogin = async (pseudo) => {
    try {
      console.log("Tentative de connexion pour :", pseudo);

      const response = await fetch("http://localhost:3001/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pseudo }),
      });
      
      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Erreur serveur (${response.status}): ${errorData}`);
      }

      const userData = await response.json();
      
      if (userData && userData.id) {
        setUser(userData);
        console.log("Login réussi :", userData);
      } else {
        throw new Error("Données utilisateur invalides reçues");
      }
    } catch (err) {
      console.error("Erreur connexion:", err);
      alert("Erreur : " + err.message); 
    }
  };

  const handleLogout = () => {
    const response = window.confirm("Voulez-vous vraiment vous déconnecter du compte ?");
    if(response){
      console.log("Fermeture de la connexion");

      setShots([]);
      setSelectedCell({x : 0, y: 0});
      setUser(null);

    }
  };

  if(!user){
    return <Login sendUser={handleLogin} />
  };

  return (
    <div className="App">
      <BrowserRouter>
        <div className="app-container">
          <Header onLogout={handleLogout} pseudo={user.pseudo}/>
          
          <Routes>
            <Route path="/" element={<Home />} />
            
            <Route 
              path="/play" 
              element={
                <Game 
                  shots={shots} 
                  cell={selectedCell}
                  userId={user.id}
                />
              } 
            />
            
            <Route path="/regles" element={<Rule />} />
            <Route path="/propos" element={<About />} />
            
            {/* On passe l'ID pour récupérer les stats */}
            <Route path="/history" element={<History userId={user.id}/>} />
            <Route path="/statistique" element={<Statistics userId={user.id}/>} />
            
            {/* Redirection si page inconnue */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
