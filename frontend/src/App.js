import React, { useEffect, useState } from "react";
import Header from "./components/header";
import Rule from "./components/Rule";
import Game from "./components/Game";
import Home from "./components/Home";
import About from "./components/About";
import "./CSS/App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  const [ws, setWs] = useState(null);
  const [joueurs, setJoueurs] = useState([]);

  // Connexion WebSocket
  useEffect(() => {
    const socket = new WebSocket(process.env.REACT_APP_WS_URL);
    fetch(`${process.env.REACT_APP_API_URL}/joueurs`)

    socket.onopen = () => console.log("WebSocket connecté");
    setWs(socket);
    return () => socket.close();
  }, []);

  // Charger les joueurs via API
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
            <Route path="/" element={<Home />}>
            </Route>
            <Route path="/play" element={<Game ws={ws} joueurs={joueurs} />}>
            </Route>
            <Route path="/regles" element={<Rule />}>
            </Route>
            <Route path="/propos" element={<About />}>
            </Route>
            <Route path="/history">
            </Route>
            <Route path="/statistique">
            </Route>  
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
